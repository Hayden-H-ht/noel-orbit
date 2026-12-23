import {gunzipSync} from 'three/addons/libs/fflate.module.js'

export function checkAbort(signal){
 if(signal?.aborted)throw signal.reason??new DOMException('已取消','AbortError')
}
export async function checkDigest(bytes,hash){
 if(!hash||!globalThis.crypto?.subtle)return
 const sum=await crypto.subtle.digest('SHA-256',bytes)
 if(Array.from(new Uint8Array(sum),n=>n.toString(16).padStart(2,'0')).join('')!==hash)
  throw Object.assign(Error('模型文件校验未通过'),{badAsset:true})
}
export async function unzip(data,blob){
 const bytes=new Uint8Array(data,0,Math.min(4,data.byteLength))
 if(bytes[0]===31&&bytes[1]===139){
  // Keep the same gzip payload on WebViews without native streams.
  if(typeof DecompressionStream==='function'&&Blob.prototype.stream){
   const stream=(blob||new Blob([data])).stream().pipeThrough(new DecompressionStream('gzip'))
   data=await new Response(stream).arrayBuffer()
  }else data=gunzipSync(new Uint8Array(data)).buffer
 }
 if(data.byteLength<20||new DataView(data).getUint32(0,true)!==0x46546c67||new DataView(data).getUint32(8,true)!==data.byteLength)
  throw Error('网格数据不完整')
 return data
}
