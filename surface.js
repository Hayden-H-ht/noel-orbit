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
 if(!job){bitmap?.close();return}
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
 worker.onmessage=({data})=>finish(data.key,data.bitmap)
 worker.onerror=e=>{e.preventDefault();fallback()}
 worker.onmessageerror=fallback
}

export function surface(key,w,h,seed){
 const paint=c=>paintSurface(c,key,seed)
 if(!surfaceURL||!globalThis.Worker||!globalThis.OffscreenCanvas)return texture(w,h,paint)
 const tex=texture(w,h,()=>{})
 ready.push(new Promise((resolve,reject)=>{
  const timer=setTimeout(fallback,10000)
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
   worker.postMessage({key,w,h,seed})
  }catch{fallback()}
 }))
 return tex
}
