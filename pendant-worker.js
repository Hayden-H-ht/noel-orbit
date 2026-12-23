import {decodePendant} from './decode-pendant.js'

self.onmessage=async({data:{bytes,entry}})=>{
 try{
  const result=await decodePendant(bytes,entry)
  self.postMessage(result,result.views)
 }catch(error){self.postMessage({error:String(error?.message||error)})}
}
