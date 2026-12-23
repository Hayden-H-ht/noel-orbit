import {makeConfections} from './confectionery.js'
import {redraw} from './card-paint.js'
import {printPanel} from './paper-print.js'
import {makePattern} from './pouch-pattern.js'
import {paintSurface} from './textiles.js'
self.onmessage=({data:{key,w,h,seed,recipe,panel,card}})=>{
 try{
  if(key==='pantry'){
   const food=makeConfections()
   self.postMessage({key,food},food.flatMap(g=>[g.position.buffer,g.color.buffer,g.normal.buffer,g.index.buffer]))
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
  const canvas=new OffscreenCanvas(w,h)
  const ctx=canvas.getContext('2d',{willReadFrequently:true})
  if(panel)printPanel(ctx,panel)
  else paintSurface(ctx,key,seed)
  const bitmap=canvas.transferToImageBitmap()
  self.postMessage({key,bitmap},[bitmap])
 }catch{self.postMessage({key})}finally{card?.desc?.photo?.close?.()}
}
