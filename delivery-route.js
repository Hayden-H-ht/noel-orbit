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
export async function imageBytes(url,backup,hash,preferBackup=false,partial){
 // HTTP ranges on the gzip-compressed packs address the encoded stream.
 // Resume at a byte offset in the original JPEG/WebP instead. Never mix
 // bytes from different revisions without verifying the combined image.
 const resume=partial?.head?.size&&hash&&globalThis.crypto?.subtle
 const urls=backup&&hash?(preferBackup&&!resume?[backup,url]:[url,backup]):[url]
 if(resume){if(urls.length>1)urls.reverse();urls.unshift(url)}
 for(let i=0;i<urls.length;i++){
  const path=urls[i],remote=path!==url
  const from=resume&&i===0?partial.head.size:0
  const guard=idleLimit(null,from?1900:remote&&i===0?2350:remote?7200:3800)
  try{
   const headers=from?{Range:'bytes='+from+'-'}:{}
   const res=await fetch(path,{headers,signal:guard.signal,priority:'low',credentials:'same-origin',referrerPolicy:'no-referrer'})
   if(!res.ok)continue
   const join=from&&res.status===206
   if(join&&res.headers.get('Content-Range')!=='bytes '+from+'-'+(partial.size-1)+'/'+partial.size){
    await res.body?.cancel()
    continue
   }
   if(!join&&res.status!==200)continue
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
   if(join)blob=new Blob([partial.head,blob],{type:partial.type})
   if(!blob.size||partial&&blob.size!==partial.size)continue
   if(remote||resume){
    const sum=await crypto.subtle.digest('SHA-256',await blob.arrayBuffer())
    if(Array.from(new Uint8Array(sum),b=>b.toString(16).padStart(2,'0')).join('')!==hash)continue
   }
   return blob
  }catch{}finally{guard.close()}
 }
 return null
}
