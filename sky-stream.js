import {Texture,Vector2,Box2} from 'three'
import {idleLimit,imageBytes,replica} from './delivery-route.js'

// The launch image carries only the original texture blocks visible from
// the cabin, including camera movement, rotation and the filtering margin.
// Each destination is the original full-size native texture. UVs, sampling,
// shading and the interactive scene are independent of the transport.
const pending=[]
function raster(w,h,software=false){
 const c=document.createElement('canvas')
 c.width=w;c.height=h
 const ctx=c.getContext('2d',{alpha:false,willReadFrequently:software})
 if(!ctx)throw Error('No 2D texture context')
 return ctx
}
function check(image,width,height){
 if(image.width!==width||image.height!==height)throw Error('Unexpected sky tile size')
}
function paint(ctx,image,part){
 check(image,part.width,part.height)
 for(const [x,y,w,h]of part.areas)ctx.drawImage(image,x-part.x,y-part.y,w,h,x,y,w,h)
}
export function firstHemisphere(tex,parts,front,url,decode){
 const part=parts[0],size=part.size,w=64,h=w/2
 let ctx
 try{
  ctx=raster(size,size/2)
  // At grazing angles the GPU's filter footprint can cross the horizon.
  // The unobstructed regions come directly from full-resolution blocks.
  // Behind them, seed the exact coarse filter samples of the original.
  const bytes=atob(part.filter),mono=bytes.length===w*h
  const mip=raster(w,h),pixels=mip.createImageData(w,h)
  for(let i=0;i<w*h;i++){
   for(let c=0;c<3;c++)pixels.data[4*i+c]=bytes.charCodeAt(mono?i:3*i+c)
   pixels.data[4*i+3]=255
  }
  mip.putImageData(pixels,0,0)
  ctx.imageSmoothingEnabled=false
  ctx.drawImage(mip.canvas,0,0,size,size/2)
  paint(ctx,front,part)
 }finally{front.close?.()}
 pending.push({tex,ctx,parts,url,decode,size})
 return ctx.canvas
}
const frame=()=>new Promise(requestAnimationFrame)
function delay(ms){return new Promise(resolve=>setTimeout(resolve,ms))}
// Retain the restored map on the CPU. Drivers can copy the entire
// source canvas even for a small WebGL subregion, so also limit the
// actual source of each background upload to 512 KiB.
async function install(renderer,{ctx,tex,size},image,part,slot){
 // An accelerated drawImage of even one crop can upload the entire
 // decoded 4K image. Crop into a small CPU surface first. Both the
 // context-restoration copy and the actual texture then use that tile.
 const tile=raster(1024,128,true),source=new Texture(tile.canvas)
 const at=new Vector2(),region=new Box2(),mipmaps=tex.generateMipmaps
 let cost=0
 try{
  check(image,part.width,part.height)
  for(const area of part.areas){
   const [x,y,width,height]=area
   for(let row=0;row<height;row+=128)for(let col=0;col<width;col+=1024){
    await slot(cost)
    const started=performance.now()
    if(renderer.getContext().isContextLost()){
     paint(ctx,image,part)
     tex.needsUpdate=true
     return
    }
    const w=Math.min(1024,width-col),h=Math.min(128,height-row)
    // WebGL unpacks from the bottom when the destination uses flipY.
    tile.drawImage(image,x+col-part.x,y+row-part.y,w,h,0,128-h,w,h)
    ctx.drawImage(tile.canvas,0,128-h,w,h,x+col,y+row,w,h)
    region.min.set(0,0);region.max.set(w,h)
    at.set(x+col,size/2-y-row-h)
    tex.generateMipmaps=mipmaps&&row+h===height&&col+w===width&&area===part.areas.at(-1)
    try{renderer.copyTextureToTexture(source,tex,region,at)}
    finally{tex.generateMipmaps=mipmaps}
    cost=performance.now()-started
   }
  }
 }finally{image.close?.();source.dispose();tile.canvas.width=1}
}
// Low priority alone does not prevent a large JPEG from competing with
// the first portrait on a slow connection. Yield at a stream boundary,
// keeping the bytes already received. Ordinary static servers that ignore
// a Range request can just send a complete replacement when idle again.
async function backgroundImage(url,slot,defer){
 if(!globalThis.fetch||!globalThis.ReadableStream)return null
 const chunks=[]
 let offset=0
 for(;;){
  await slot()
  const headers=offset?{Range:'bytes='+offset+'-'}:{}
  const guard=idleLimit(null,5400)
  try{
   const response=await fetch(url,{headers,signal:guard.signal,priority:'low',credentials:'same-origin'})
   if(!response.ok)throw Error('Missing sky tile')
   if(response.status===206){
    if(!response.headers.get('Content-Range')?.startsWith('bytes '+offset+'-'))throw Error('Sky range mismatch')
   }else{offset=0;chunks.length=0}
   if(!response.body)return response.blob()
   const reader=response.body.getReader()
   const end=offset+Number(response.headers.get('Content-Length')||Infinity)
   try{
    for(;;){
     const {done,value}=await reader.read()
     if(done)return new Blob(chunks,{type:url.split('?')[0].endsWith('.webp')?'image/webp':'image/jpeg'})
     guard.pulse()
     chunks.push(value);offset+=value.byteLength
     if(offset<end&&defer()){
      await reader.cancel()
      break
     }
    }
   }finally{reader.releaseLock()}
  }finally{guard.close()}
 }
}
async function fetchPart(job,part,slot,defer){
 let data
 try{data=await backgroundImage(part.url,slot,defer)}
 catch(error){
  const mirror=replica()
  if(!mirror)throw error
  await slot()
  data=await imageBytes(part.url,mirror+part.url.split('?')[0],part.sha256,true)
  if(!data)throw error
 }
 await slot()
 const bitmap=await job.decode(part.url,true,data)
 try{check(bitmap,part.width,part.height);return bitmap}
 catch(e){bitmap.close?.();throw e}
}
export function completeSky(renderer,busy,travelling){
 if(!pending.length)return
 const jobs=pending.splice(0)
 const start=performance.now()
 // The front includes more than a minute of cloud motion even at the
 // edge of the viewport. A trip outside always takes precedence.
 const defer=()=>busy()&&!travelling()&&performance.now()-start<60000
 async function slot(cost=0){
  // On slower devices leave free frames between expensive tile copies.
  // Never throttle an excursion, or risk falling behind cloud rotation.
  if(cost>2&&!travelling()&&performance.now()-start<35000){
   await frame()
   if(cost>5&&!travelling())await frame()
  }
  await frame()
  while(defer())await delay(130)
 }
 async function restore(job){
  // Network error or missing tile. Fall back to the original complete
  // file without replacing any visible texels with a proxy.
  for(let attempt=0;attempt<3;attempt++){
   if(navigator.onLine===false)break
   let full
   try{
    const join=job.url.includes('?')?'&':'?'
    full=await job.decode(job.url+(attempt?join+'retry='+attempt:''))
    check(full,job.size,job.size/2)
    await slot()
    job.ctx.drawImage(full,0,0)
    job.tex.needsUpdate=true
    return
   }catch{
    if(attempt<2)await delay(1000*2**attempt)
   }finally{full?.close?.()}
  }
  // A persistent 404 must not trigger continuous network use. Revisit the
  // missing back when the connection or this tab becomes active again.
  function resume(){
   if(document.hidden||navigator.onLine===false)return
   window.removeEventListener('online',resume)
   document.removeEventListener('visibilitychange',resume)
   restore(job)
  }
  window.addEventListener('online',resume)
  document.addEventListener('visibilitychange',resume)
 }
 async function finish(){
  const failed=new Set()
  // Give a gift tap priority over the unseen sides. Overlap one download
  // with the previous transfer without keeping all decoded images live.
  await slot()
  let upload=Promise.resolve()
  for(const job of jobs.sort((a,b)=>a.size-b.size)){
   if(failed.has(job))continue
   await slot()
   const part=job.parts[1]
   try{
    const bitmap=await fetchPart(job,part,slot,defer)
    await upload
    if(!failed.has(job)){
     upload=install(renderer,job,bitmap,part,slot).catch(()=>failed.add(job))
    }else bitmap.close?.()
   }catch{failed.add(job)}
  }
  await upload
  for(const job of failed)restore(job)
 }
 finish()
}
