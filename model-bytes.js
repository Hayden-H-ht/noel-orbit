import {localLibrary,online} from 'noel:assets'
import {unzip,checkAbort} from './unpack.js'
export {unzip,localLibrary,online}
export const automatic=online||localLibrary

function from64(payload){
 if(Uint8Array.fromBase64)return Uint8Array.fromBase64(payload)
 const text=atob(payload),bytes=new Uint8Array(text.length)
 for(let i=0;i<bytes.length;i++)bytes[i]=text.charCodeAt(i)
 return bytes
}
export function embedded(script){return from64(script.textContent).buffer}

// For a complete local copy only. The public build always loads from the site.
function sidecar(key,signal){
 checkAbort(signal)
 if(!/^(0[1-7]-[01][0-9]|crew-[0-9]{2})$/.test(key))throw Error('无效款号')
 return new Promise((resolve,reject)=>{
  const request=document.createElement('script')
  function remove(){
   signal?.removeEventListener('abort',abort)
   request.onload=request.onerror=null
   request.remove()
  }
  function abort(){remove();reject(signal.reason)}
  request.onload=()=>{
   const payload=request.payload;request.payload=null;remove()
   try{resolve(from64(payload).buffer)}catch(error){reject(error)}
  }
  request.onerror=()=>{remove();reject(Error('未找到模型 '+key))}
  signal?.addEventListener('abort',abort,{once:true})
  request.src='viewer/'+key+'.js'
  document.head.appendChild(request)
 })
}
// A failed response (including malformed bytes served with status 200)
// must never stick in the HTTP cache across a retry of the same item.
const refresh=new Set()
export async function readMesh(item,key,signal,progress,cache='default',packed=false){
 try{
  const data=await readChecked(item,key,signal,progress,refresh.has(item.file)?'reload':cache,packed)
  refresh.delete(item.file)
  return data
 }catch(error){
  if(!signal?.aborted)refresh.add(item.file)
  throw error
 }
}
async function readChecked(item,key,signal,progress,cache,packed){
 checkAbort(signal)
 let data
 if(localLibrary)data=await sidecar(key,signal)
 else{
  const res=await fetch(item.file+'?v='+item.sha256.slice(0,12),{signal,cache,priority:packed?'low':'auto'})
  if(!res.ok)throw Error('无法读取 '+item.file+' ('+res.status+')')
  if(progress&&res.body){
   // Stream directly into the final sized array whenever the stored
   // content encoding matches the manifest. No extra Blob and full copy.
   const reader=res.body.getReader()
   let offset=0,bytes=null,expected=item.bytes
   for(;;){
    const {value,done}=await reader.read()
    if(done)break
    if(!bytes){
     if(item.file.endsWith('.gz')&&value[0]!==31)expected=item.rawBytes
     bytes=new Uint8Array(expected||Math.max(65536,value.length))
    }
    if(offset+value.length>bytes.length){
     if(expected){await reader.cancel();throw Error('模型文件大小不符')}
     const larger=new Uint8Array(Math.max(bytes.length*2,offset+value.length))
     larger.set(bytes);bytes=larger
    }
    bytes.set(value,offset)
    offset+=value.length;progress(Math.min(.984,offset/(expected||bytes.length)))
   }
   data=bytes&&offset===bytes.length?bytes.buffer:bytes?.slice(0,offset).buffer
   if(!data?.byteLength)throw Error('空模型')
  }else data=await res.arrayBuffer()
 }
 checkAbort(signal)
 const isGzip=item.file.endsWith('.gz')&&new Uint8Array(data,0,1)[0]===31
 // A host may already have removed the gzip content encoding.
 const hash=(!item.file.endsWith('.gz')||isGzip)?item.sha256:item.rawSHA256
 const size=(!item.file.endsWith('.gz')||isGzip)?item.bytes:item.rawBytes
 if(size&&data.byteLength!==size)throw Error('模型文件大小不符')
 if(hash&&globalThis.crypto?.subtle){
  const sum=await crypto.subtle.digest('SHA-256',data)
  if(Array.from(new Uint8Array(sum),n=>n.toString(16).padStart(2,'0')).join('')!==hash)throw Error('模型文件校验未通过')
 }
 if(!packed)data=await unzip(data)
 checkAbort(signal)
 return data
}

// One request per source. Never keep a failed promise in the pool. Later
// clicks can retry without inventing a replacement or consuming a ticket.
export function scenePool(files,make){
 const jobs=new Map(),done=new Set()
 function request(i){
  if(done.has(i))return Promise.resolve()
  if(!jobs.has(i)){
   const p=sceneBytes(files[i]).then(bytes=>make(bytes,i)).then(()=>{done.add(i)})
    .finally(()=>jobs.delete(i))
   jobs.set(i,p)
  }
  return jobs.get(i)
 }
 return {request,has:i=>done.has(i),all:()=>Promise.all(files.map((_,i)=>request(i)))}
}

export async function sceneBytes(item){
 if(ArrayBuffer.isView(item))return item.buffer.slice(item.byteOffset,item.byteOffset+item.byteLength)
 for(let attempt=0;attempt<3;attempt++){
  const timeout=new AbortController()
  let timer
  const reset=()=>{
   clearTimeout(timer)
   timer=setTimeout(()=>timeout.abort(),45000)
  }
  reset()
  try{
   return await readMesh(item,'',timeout.signal,reset,attempt?'reload':'force-cache')
  }catch(err){
   clearTimeout(timer)
   if(attempt===2)throw Object.assign(Error('无法下载船舱模型 '+item.file,{cause:err}),{boarding:true})
   await new Promise(resolve=>setTimeout(resolve,550*(attempt+1)))
  }finally{clearTimeout(timer)}
 }
}
