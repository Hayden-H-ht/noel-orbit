import {Texture,Vector2,Box2} from 'three'

// The first 2048 columns facing the cabin include a generous margin for
// anisotropic filtering, both cloud samples, all cabin cameras and rotation.
// No resampling or shader changes. The backing canvas and WebGL texture
// always have the original dimensions and use the original UV coordinates.
const pending=[]
function raster(w,h){
 const c=document.createElement('canvas')
 c.width=w;c.height=h
 const ctx=c.getContext('2d',{alpha:false})
 if(!ctx)throw Error('No 2D texture context')
 return ctx
}
function check(image,width){
 if(image.width!==width||image.height!==2048)throw Error('Unexpected sky tile size')
}
export function firstHemisphere(tex,parts,front,url,decode){
 let ctx
 // At grazing angles the GPU can sample a very wide footprint even
 // though the back of the planet is not in view. Preserve the full
 // map's exact 32×16 mip level for those samples. The facing hemisphere
 // always comes from the original JPEG blocks at native resolution.
 try{
  check(front,parts[0].width)
  ctx=raster(4096,2048)
  const bytes=atob(parts[0].filter),mono=bytes.length===512
  const mip=raster(32,16),pixels=mip.createImageData(32,16)
  for(let i=0;i<512;i++){
   for(let c=0;c<3;c++)pixels.data[4*i+c]=bytes.charCodeAt(mono?i:3*i+c)
   pixels.data[4*i+3]=255
  }
  mip.putImageData(pixels,0,0)
  ctx.imageSmoothingEnabled=false
  ctx.drawImage(mip.canvas,0,0,4096,2048)
  ctx.drawImage(front,parts[0].x,0)
 }finally{front.close?.()}
 pending.push({tex,ctx,parts,url,decode})
 return ctx.canvas
}
const frame=()=>new Promise(requestAnimationFrame)
function delay(ms){return new Promise(resolve=>setTimeout(resolve,ms))}
// Only add columns on the back of the sphere. Keep the CPU copy complete
// too, so a WebGL context loss while the phone sleeps is recoverable.
async function install(renderer,{ctx,tex},image,x,width,slot){
 try{
  check(image,width)
  await slot()
  ctx.drawImage(image,x,0)
  const source=new Texture(ctx.canvas)
  // Limit each transfer to at most 512 KiB. The scene never references a
  // partially updated column. Rebuild mipmaps after the last strip only.
  const at=new Vector2(),region=new Box2()
  const rows=Math.max(16,Math.floor(131072/width/16)*16)
  const mipmaps=tex.generateMipmaps
  for(let y=0;y<2048;y+=rows){
   await slot()
   if(renderer.getContext().isContextLost()){tex.needsUpdate=true;return}
   const end=Math.min(2048,y+rows)
   region.min.set(x,y);region.max.set(x+width,end)
   at.set(x,y)
   tex.generateMipmaps=end===2048&&mipmaps
   try{renderer.copyTextureToTexture(source,tex,region,at)}
   finally{tex.generateMipmaps=mipmaps}
  }
 }finally{image.close?.()}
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
  const response=await fetch(url,{headers,priority:'low',credentials:'same-origin'})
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
    if(done)return new Blob(chunks,{type:'image/jpeg'})
    chunks.push(value);offset+=value.byteLength
    if(offset<end&&defer()){
     await reader.cancel()
     break
    }
   }
  }finally{reader.releaseLock()}
 }
}
async function fetchPart(job,part,slot,defer){
 const data=await backgroundImage(part.url,slot,defer)
 await slot()
 const bitmap=await job.decode(part.url,true,data)
 try{check(bitmap,part.width);return bitmap}
 catch(e){bitmap.close?.();throw e}
}
export function completeSky(renderer,busy,travelling){
 if(!pending.length)return
 const jobs=pending.splice(0)
 const start=performance.now()
 // The front includes more than a minute of cloud motion even at the
 // edge of the viewport. A trip outside always takes precedence.
 const defer=()=>busy()&&!travelling()&&performance.now()-start<60000
 async function slot(){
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
    check(full,4096)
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
  // Give an immediate gift tap priority over the unseen sides. The two
  // smallest parts are first. Network and GPU work overlap by one part.
  await slot()
  let upload=Promise.resolve()
  for(const index of [1,2])for(const job of jobs){
   if(failed.has(job))continue
   await slot()
   const part=job.parts[index]
   try{
    const bitmap=await fetchPart(job,part,slot,defer)
    await upload
    if(!failed.has(job)){
     upload=install(renderer,job,bitmap,part.x,part.width,slot).catch(()=>failed.add(job))
    }else bitmap.close?.()
   }catch{failed.add(job)}
  }
  await upload
  for(const job of failed)restore(job)
 }
 finish()
}
