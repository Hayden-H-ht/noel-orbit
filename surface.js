import {printPanel} from './paper-print.js'
import {surfaceURL} from 'noel:assets'
import {texture,ready} from './world.js'
import {paintSurface} from './textiles.js'

const jobs=new Map()
let worker,stopTimer
function shutdown(){
 worker?.terminate()
 worker=null
 clearTimeout(stopTimer)
}
function finish(key,bitmap){
 const job=jobs.get(key)
 if(!job){bitmap?.close?.();bitmap?.bitmap?.close?.();return}
 jobs.delete(key)
 job(bitmap)
 if(!jobs.size)stopTimer=setTimeout(shutdown,1200)
}
function fallback(){
 shutdown()
 for(const id of jobs.keys())finish(id)
}
function start(){
 clearTimeout(stopTimer)
 if(worker)return
 worker=new Worker(surfaceURL,{name:'星夜号 · 船舱纹理'})
 worker.onmessage=({data})=>finish(data.key,data.pattern||data.food||data.bitmap)
 worker.onerror=e=>{e.preventDefault();fallback()}
 worker.onmessageerror=fallback
}

export function pantryThread(){
 if(!surfaceURL||!globalThis.Worker)return Promise.resolve(null)
 const key='pantry'
 return new Promise(resolve=>{
  const timer=setTimeout(()=>finish(key),7000)
  jobs.set(key,data=>{clearTimeout(timer);resolve(data)})
  try{start();worker.postMessage({key})}catch{fallback()}
 })
}

export function surface(key,w,h,seed,panel){
 const paint=c=>panel?printPanel(c,panel):paintSurface(c,key,seed)
 if(!surfaceURL||!globalThis.Worker||!globalThis.OffscreenCanvas)return texture(w,h,paint)
 const tex=texture(w,h,()=>{})
 ready.push(new Promise((resolve,reject)=>{
  const timer=setTimeout(fallback,25000)
  jobs.set(key,bitmap=>{
   clearTimeout(timer)
   const ctx=tex.image.getContext('2d')
   try{
    if(bitmap){ctx.drawImage(bitmap,0,0);bitmap.close()}
    else paint(ctx)
    tex.needsUpdate=true
    resolve()
   }catch(error){reject(error)}
  })
  try{
   start()
   worker.postMessage({key,w,h,seed,panel})
  }catch{fallback()}
 }))
 return tex
}

// Packaging has an independent queue so an eight megabyte portrait never
// blocks the first frame of the paper and fabric animation.
export function fabricThread(id,recipe){
 if(!surfaceURL||!globalThis.Worker)return Promise.resolve(null)
 const key='pouch-'+id
 return new Promise(resolve=>{
  const timer=setTimeout(()=>finish(key),7000)
  jobs.set(key,data=>{clearTimeout(timer);resolve(data)})
  try{start();worker.postMessage({key,recipe})}catch{fallback()}
 })
}

let faceId=0
// Rasterise both sides of the character card in parallel with the
// animation. Uploaded personal photos are handled locally by readFace.
export async function printCard(descriptor,back){
 if(!surfaceURL||!globalThis.Worker||!globalThis.OffscreenCanvas||!globalThis.createImageBitmap)return
 const key='print-'+faceId++,desc={...descriptor,photo:null}
 if(!back&&descriptor.photo){
  try{desc.photo=await createImageBitmap(descriptor.photo)}catch{return}
 }
 const bitmap=await new Promise(resolve=>{
  const timer=setTimeout(()=>finish(key),5000)
  jobs.set(key,data=>{clearTimeout(timer);resolve(data)})
  try{
   start()
   worker.postMessage({key,card:{desc,back}},desc.photo?[desc.photo]:[])
  }catch{
   desc.photo?.close?.()
   finish(key)
  }
 })
 if(!bitmap)return
 return fromBitmap(bitmap)
}
export function fromBitmap(bitmap){
 const target=document.createElement('canvas')
 target.width=bitmap.width;target.height=bitmap.height
 const handoff=target.getContext('bitmaprenderer')
 if(handoff)handoff.transferFromImageBitmap(bitmap)
 else{target.getContext('2d').drawImage(bitmap,0,0);bitmap.close()}
 return target
}
