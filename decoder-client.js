import {checkAbort} from './unpack.js'
import {assemble} from './assemble.js'
import {decoderURL} from 'noel:assets'

let worker=null,active=null,unavailable=false,releaseTimer=0
function release(){
 worker?.terminate()
 worker=null
 clearTimeout(releaseTimer)
}
export function warmDecoder(){
 if(unavailable||active||!decoderURL||!globalThis.Worker)return
 try{
  if(!worker){
   worker=new Worker(decoderURL,{name:'星夜号 · 挂件解码'})
   worker.onerror=e=>{e.preventDefault();unavailable=true;release()}
  }
  clearTimeout(releaseTimer)
  releaseTimer=setTimeout(release,20000)
 }catch{unavailable=true;release()}
}
export async function threaded(bytes,entry,signal,preview=false){
 // Let a selected high-resolution file wait for any small preview
 // already being assembled. Do not move its work onto the UI thread.
 if(active&&preview)return null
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
   task.onerror=e=>{e.preventDefault();unavailable=true;fail(Error(e.message||'解码线程不可用'))}
   task.onmessageerror=()=>fail(Error('未能接收网格'))
   task.onmessage=({data})=>{
    if(data.error){fail(Error(data.error));return}
    cleanup();resolve(data)
   }
   signal?.addEventListener('abort',cancel,{once:true})
   const {index,id,cn,nominalMM}=entry
   // Keep one compressed copy here. If worker creation is restricted or
   // memory is reclaimed, the ordinary loader can continue without another GET.
   try{task.postMessage({bytes,preview,entry:{index,id,cn,nominalMM}})}
   catch(error){fail(error)}
  })
  checkAbort(signal)
  return await assemble(data)
 }catch(error){
  checkAbort(signal)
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
