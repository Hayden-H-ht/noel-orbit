// The replica is a fixed revision of this public repository. Only
// immutable, verified game assets may use it. Private/local copies and
// development servers keep their own origin.
export function replica(){
 if(!globalThis.location?.href?.startsWith('https://hayden-h-ht.github.io/noel-orbit/')||
    !globalThis.crypto?.subtle||globalThis.navigator?.onLine===false)return ''
 return 'https://cdn.jsdelivr.net/gh/Hayden-H-ht/noel-orbit@423013f5df149d053f81c83d1cdc4b19d47cbdd6/'
}

// Time without bytes, not total transfer time. Keep at most one timer
// per request, even if a large response arrives in thousands of chunks.
export function idleLimit(parent,ms){
 const controller=new AbortController()
 let last=performance.now(),closed=false
 function cancel(){controller.abort(parent.reason)}
 function tick(){
  if(closed)return
  const left=ms-(performance.now()-last)
  if(left>0)timer=setTimeout(tick,Math.ceil(left))
  else controller.abort(new DOMException('连接暂停，请重试','TimeoutError'))
 }
 let timer=setTimeout(tick,ms)
 if(parent?.aborted)cancel()
 else parent?.addEventListener('abort',cancel,{once:true})
 return {
  signal:controller.signal,
  pulse(){last=performance.now()},
  close(){
   closed=true
   clearTimeout(timer)
   parent?.removeEventListener('abort',cancel)
  }
 }
}

// Read a small loose map or photo on the recovery path. This function
// and idleLimit are also embedded into the early image worker.
export async function imageBytes(url,backup,hash,preferBackup=false){
 const urls=backup&&hash?(preferBackup?[backup,url]:[url,backup]):[url]
 for(const path of urls){
  const remote=path!==url
  const guard=idleLimit(null,remote?7200:3800)
  try{
   const res=await fetch(path,{signal:guard.signal,priority:'low',credentials:'same-origin',referrerPolicy:'no-referrer'})
   if(!res.ok)continue
   let blob
   if(res.body?.getReader){
    const chunks=[],reader=res.body.getReader()
    try{
     while(true){
      const {done,value}=await reader.read()
      if(done)break
      guard.pulse();chunks.push(value)
     }
    }finally{reader.releaseLock()}
    blob=new Blob(chunks,{type:res.headers.get('Content-Type')||''})
   }else blob=await res.blob()
   if(!blob.size)continue
   if(remote){
    const sum=await crypto.subtle.digest('SHA-256',await blob.arrayBuffer())
    if(Array.from(new Uint8Array(sum),b=>b.toString(16).padStart(2,'0')).join('')!==hash)continue
   }
   return blob
  }catch{}finally{guard.close()}
 }
 return null
}
