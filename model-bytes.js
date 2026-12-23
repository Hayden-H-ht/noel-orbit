import {localLibrary,online} from 'noel:assets'
export {localLibrary,online}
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
 signal?.throwIfAborted()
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
export async function unzip(data){
 const bytes=new Uint8Array(data,0,Math.min(4,data.byteLength))
 if(bytes[0]===31&&bytes[1]===139){
  const stream=new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))
  data=await new Response(stream).arrayBuffer()
 }
 if(data.byteLength<20||new DataView(data).getUint32(0,true)!==0x46546c67||new DataView(data).getUint32(8,true)!==data.byteLength)
  throw Error('网格数据不完整')
 return data
}
export async function readMesh(item,key,signal,progress,cache='default'){
 signal?.throwIfAborted()
 let data
 if(localLibrary)data=await sidecar(key,signal)
 else{
  const res=await fetch(item.file+'?v='+item.sha256.slice(0,12),{signal,cache})
  if(!res.ok)throw Error('无法读取 '+item.file+' ('+res.status+')')
  if(progress&&res.body){
   const reader=res.body.getReader(),packets=[]
   let n=0
   for(;;){
    const part=await reader.read()
    if(part.done)break
    packets.push(part.value)
    n+=part.value.length;progress(Math.min(.984,n/item.bytes))
   }
   data=await new Blob(packets).arrayBuffer()
  }else data=await res.arrayBuffer()
 }
 signal?.throwIfAborted()
 const isGzip=item.file.endsWith('.gz')&&new Uint8Array(data,0,1)[0]===31
 // A host may already have removed the gzip content encoding.
 const hash=(!item.file.endsWith('.gz')||isGzip)?item.sha256:item.rawSHA256
 const size=(!item.file.endsWith('.gz')||isGzip)?item.bytes:item.rawBytes
 if(size&&data.byteLength!==size)throw Error('模型文件大小不符')
 if(hash&&globalThis.crypto?.subtle){
  const sum=await crypto.subtle.digest('SHA-256',data)
  if(Array.from(new Uint8Array(sum),n=>n.toString(16).padStart(2,'0')).join('')!==hash)throw Error('模型文件校验未通过')
 }
 data=await unzip(data)
 signal?.throwIfAborted()
 return data
}

// Aggregate bytes so progress does not jump forward as small files finish.
const scenes=new Map()
function boarding(){
 const root=document.getElementById('boot'),meter=document.getElementById('boarding')
 if(!root||!meter||root.hidden||root.dataset.error)return
 let full=0,loaded=0
 for(const [item,k] of scenes){full+=item.bytes;loaded+=item.bytes*k}
 const percent=Math.min(100,Math.floor(100*loaded/full))
 meter.hidden=false
 if(!meter.hidden&&meter.value===percent&&percent>0)return
 meter.value=percent
 root.querySelector('span').textContent=percent===100?'正在点亮圣诞树':'正在准备船舱'
 root.querySelector('small').textContent=percent===100?'星夜号　·　完整版':'完整版　·　'+percent+'%'
}
export async function sceneBytes(item){
 if(ArrayBuffer.isView(item))return item.buffer.slice(item.byteOffset,item.byteOffset+item.byteLength)
 scenes.set(item,0)
 for(let attempt=0;attempt<3;attempt++){
  const timeout=new AbortController()
  let timer
  const reset=()=>{
   clearTimeout(timer)
   timer=setTimeout(()=>timeout.abort(),45000)
  }
  reset()
  try{
   const bytes=await readMesh(item,'',timeout.signal,n=>{
    reset()
    scenes.set(item,Math.max(scenes.get(item),n))
    boarding()
   },attempt?'reload':'force-cache')
   scenes.set(item,1);boarding();return bytes
  }catch(err){
   clearTimeout(timer)
   if(attempt===2)throw Object.assign(Error('无法下载船舱模型 '+item.file,{cause:err}),{boarding:true})
   await new Promise(resolve=>setTimeout(resolve,550*(attempt+1)))
  }finally{clearTimeout(timer)}
 }
}
