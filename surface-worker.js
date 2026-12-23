import {paintSurface} from './textiles.js'
self.onmessage=({data:{key,w,h,seed}})=>{
 try{
  const canvas=new OffscreenCanvas(w,h)
  const ctx=canvas.getContext('2d',{willReadFrequently:true})
  paintSurface(ctx,key,seed)
  const bitmap=canvas.transferToImageBitmap()
  self.postMessage({key,bitmap},[bitmap])
 }catch{self.postMessage({key})}
}
