import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
export function assemble({json,views}){
 // Override the Meshopt extension only on this loader, since its results
 // have already been decompressed in the worker.
 return new GLTFLoader().register(()=>({
   name:'EXT_meshopt_compression',
   loadBufferView(index){return Promise.resolve(views[index])}
  })).parseAsync(json,'')
}
