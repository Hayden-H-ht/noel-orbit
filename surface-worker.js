import {makeConfections} from './confectionery.js'
import {redraw} from './card-paint.js'
import {printPanel} from './paper-print.js'
import {makePattern} from './pouch-pattern.js'
import {paintSurface} from './textiles.js'
// Start deterministic fabric jobs while the main bundle is arriving.
// A recipe change (including a different RNG state) repaints normally.
// Nothing is transferred to the UI or uploaded until a map is requested.
const spool=new Map()
async function paint(key,w,h,seed,panel){
 const canvas=new OffscreenCanvas(w,h)
 const ctx=canvas.getContext('2d',key==='spruce'?{}:{willReadFrequently:true})
 if(panel)printPanel(ctx,panel)
 else paintSurface(ctx,key,seed)
 if(key!=='spruce'&&self.createImageBitmap&&self.ImageDecoder){
  const flip=await createImageBitmap(canvas,{imageOrientation:'flipY',premultiplyAlpha:'none'})
  return {flip}
 }
 return canvas.transferToImageBitmap()
}
function prepare(){
 function queue(key,w,h,seed){
  spool.set(key,{w,h,seed,ready:paint(key,w,h,seed).catch(()=>null)})
 }
 queue('long',1024,512,81031)
 queue('cross',512,1024,355850783)
 queue('ribbon',512,512,947473835)
 queue('spruce',1024,1024,3854105676)
 for(let i=0;i<5;i++)queue('wrapping-'+i,1024,1024,i)
 queue('rug',2048,2048,3206101429)
}
self.onmessage=async({data:{key,w,h,seed,recipe,panel,card,prime}})=>{
 try{
  if(key==='pantry'){
   const food=makeConfections()
   self.postMessage({key,food},food.flatMap(g=>[g.position.buffer,g.color.buffer,g.normal.buffer,g.index.buffer]))
   if(prime)prepare()
   return
  }
  if(card){
   const face=redraw(card.desc,card.back)
   const bitmap=face.transferToImageBitmap()
   self.postMessage({key,bitmap},[bitmap])
   return
  }
  if(recipe){
   const pattern=makePattern(recipe),buffers=[...pattern.views]
   if(pattern.bitmap)buffers.push(pattern.bitmap)
   self.postMessage({key,pattern},buffers)
   return
  }
  const prior=spool.get(key)
  let bitmap
  if(prior){
   spool.delete(key)
   const saved=await prior.ready
   if(prior.w===w&&prior.h===h&&prior.seed===seed&&!panel)bitmap=saved
   else (saved?.flip||saved)?.close?.()
  }
  if(!bitmap)bitmap=await paint(key,w,h,seed,panel)
  self.postMessage({key,bitmap},[bitmap.flip||bitmap])
 }catch{self.postMessage({key})}finally{card?.desc?.photo?.close?.()}
}
