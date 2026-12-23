import {decodePendant} from './decode-pendant.js'

self.onmessage=async({data:{bytes,entry,preview}})=>{
 try{
  const result=await decodePendant(bytes,entry,preview)
  self.postMessage(result,result.views)
 }catch(error){self.postMessage({error:String(error?.message||error)})}
}
