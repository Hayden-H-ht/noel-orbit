import {decodePortrait} from './decode-pendant.js'

// Decode the embedded cabin fabric maps before transfer. The checked
// files use one repeat / linear mipmapped sampler and base colour maps.
// Unknown formats, custom models and limited WebViews retain GLTFLoader's
// native image path. Keep the compressed views until transfer succeeds.
async function fabricMaps({json,views}){
 const images=json.images
 if(!images?.length||!self.createImageBitmap||!self.ImageBitmap||
    images.some(i=>i.bufferView==null||!/^image\/(jpeg|png)$/.test(i.mimeType))||
    json.textures?.some(t=>t.source==null||t.extensions)||
    json.samplers?.some(s=>s.magFilter!==9729||s.minFilter!==9987||
      (s.wrapS??10497)!==10497||(s.wrapT??10497)!==10497))return
 const maps=[]
 try{
  // Limit concurrent PNG scratch allocations on handsets.
  for(let first=0;first<images.length;first+=2){
   const output=await Promise.allSettled(images.slice(first,first+2).map(image=>
    createImageBitmap(new Blob([views[image.bufferView]],{type:image.mimeType}),
     {premultiplyAlpha:'none',colorSpaceConversion:'none'})))
   for(const item of output)if(item.status==='fulfilled')maps.push(item.value)
   if(output.some(r=>r.status==='rejected'))throw Error('未解码的贴图')
  }
  return maps
 }catch{for(const map of maps)map.close()}
}
self.onmessage=async({data:{bytes,entry,preview}})=>{
 try{
  const result=await decodePortrait(bytes,entry,preview)
  const bitmaps=await fabricMaps(result)
  if(bitmaps){
   try{self.postMessage({...result,bitmaps},[...result.views,...bitmaps]);return}
   catch{for(const map of bitmaps)map.close()}
  }
  self.postMessage(result,result.views)
 }catch(error){self.postMessage({error:String(error?.message||error),badAsset:!!error?.badAsset})}
}
