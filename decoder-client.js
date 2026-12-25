import {markInvalid} from './model-bytes.js'
import {checkAbort} from './unpack.js'
import {decodePortrait} from './decode-pendant.js'
import {assemble} from './assemble.js'
import {portraitScene,bindPortrait} from './portrait-scene.js'
import {decoderURL,decoderSource} from 'noel:assets'

let worker=null,active=null,unavailable=false,releaseTimer=0
let blobURL,external=false
function release(){
 worker?.terminate()
 worker=null
 if(blobURL){URL.revokeObjectURL(blobURL);blobURL=null}
 clearTimeout(releaseTimer)
}
export function warmDecoder(){
 if(unavailable||active||!decoderURL||!globalThis.Worker)return
 try{
  if(!worker){
   const options={name:'星夜号 · 挂件解码'}
   if(!external&&decoderSource)try{
    blobURL=URL.createObjectURL(new Blob([decoderSource],{type:'text/javascript'}))
    worker=new Worker(blobURL,options)
   }catch{external=true;release()}
   if(!worker)worker=new Worker(decoderURL,options)
   worker.onerror=e=>{
    e.preventDefault()
    if(blobURL)external=true
    else unavailable=true
    release()
   }
  }
  clearTimeout(releaseTimer)
  releaseTimer=setTimeout(release,20000)
 }catch{unavailable=true;release()}
}
export async function threaded(bytes,entry,signal,preview=false){
 // Let a selected high-resolution file wait for any small preview
 // already being assembled. Do not move its work onto the UI thread.
 if(active&&preview&&entry.wind==null&&entry.crew==null)return null
 while(active)await active
 checkAbort(signal)
 warmDecoder()
 if(!worker)return null
 const task=worker
 clearTimeout(releaseTimer)
 let done
 active=new Promise(resolve=>{done=resolve})
 try{
  const data=await new Promise((resolve,reject)=>{
   const timeout=setTimeout(()=>fail(Error('解码超时')),preview?2700:35000)
   const cancel=()=>fail(signal.reason)
   function cleanup(){
    clearTimeout(timeout)
    signal?.removeEventListener('abort',cancel)
    task.onmessage=task.onmessageerror=task.onerror=null
   }
   function fail(error){cleanup();release();reject(error)}
   task.onerror=e=>{
    e.preventDefault()
    if(blobURL)external=true
    else unavailable=true
    fail(Error(e.message||'解码线程不可用'))
   }
   task.onmessageerror=()=>fail(Error('未能接收网格'))
   task.onmessage=({data})=>{
    if(data.error){
     const error=Object.assign(Error(data.error),{badAsset:data.badAsset})
     if(data.badAsset){cleanup();reject(error)}else fail(error)
     return
    }
    cleanup();resolve(data)
   }
   signal?.addEventListener('abort',cancel,{once:true})
   const {index,id,cn,nominalMM,cabin,triangles,crew,wind}=entry
   // Keep a reference to the source here. If worker creation is restricted or
   // memory is reclaimed, the ordinary loader can continue without another GET.
   try{task.postMessage({bytes,preview,entry:{index,id,cn,nominalMM,cabin,triangles,crew,wind}})}
   catch(error){fail(error)}
  })
  try{
   checkAbort(signal)
   const graph=preview?portraitScene(data):await bindPortrait(data,async()=>{
    if(!globalThis.document?.hidden&&globalThis.requestAnimationFrame)await new Promise(requestAnimationFrame)
    else if(globalThis.scheduler?.yield)await globalThis.scheduler.yield()
    else await new Promise(resolve=>setTimeout(resolve,0))
    checkAbort(signal)
   })
   return graph??await assemble(data)
  }catch(error){
   for(const map of data.bitmaps||[])map.close()
   throw error
  }
 }catch(error){
  checkAbort(signal)
  if(error.badAsset)throw error
  console.warn('正在切换到通用模型解码器',error)
  return null
 }finally{
  active=null;done()
  if(worker){
   worker.onerror=e=>{e.preventDefault();release()}
   releaseTimer=setTimeout(release,12000)
  }
 }
}

// Restricted WebViews and file:// use the identical generator. Yield in
// short batches so a missing Worker never triggers a permanent quality cap.
export async function portraitGLTF(bytes,entry,signal,preview=false){
 try{return await parsePortrait(bytes,entry,signal,preview)}
 catch(error){if(!signal?.aborted)markInvalid(bytes);throw error}
}
async function parsePortrait(bytes,entry,signal,preview){
 const threadedResult=await threaded(bytes,entry,signal,preview)
 if(threadedResult)return threadedResult
 let deadline=performance.now()+4
 async function cooperate(){
  checkAbort(signal)
  if(performance.now()<deadline)return
  if(globalThis.scheduler?.yield)await globalThis.scheduler.yield()
  else await new Promise(resolve=>setTimeout(resolve,0))
  checkAbort(signal)
  deadline=performance.now()+4
 }
 const data=await decodePortrait(bytes,entry,preview,cooperate)
 checkAbort(signal)
 return portraitScene(data)??assemble(data)
}
