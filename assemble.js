import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {SkinnedMesh,Matrix4,Object3D,Texture,RepeatWrapping} from 'three'

export async function assemble({json,views,prebound,bitmaps}){
 // All skin weights in the checked cabin files have already been validated
 // and normalized in the worker. Defer binding so the main thread never
 // visits every vertex a second time in SkinnedMesh.normalizeSkinWeights.
 if(prebound)for(const node of json.nodes)if(node.skin!=null){
  const mesh=json.meshes[node.mesh]
  mesh.extras={...mesh.extras,jointSet:node.skin}
  delete node.skin
 }
 const result=await new GLTFLoader().register(()=>( {
   name:'EXT_meshopt_compression',
   loadBufferView(index){return Promise.resolve(views[index])},
   loadTexture(index){
    const info=json.textures[index],bitmap=bitmaps?.[info.source]
    if(!bitmap)return null
    const texture=new Texture(bitmap)
    texture.flipY=false
    texture.wrapS=texture.wrapT=RepeatWrapping
    texture.name=info.name||json.images[info.source].name||''
    texture.needsUpdate=true
    return Promise.resolve(texture)
   }
  })).parseAsync(json,'')
 if(prebound){
  const rigs=await Promise.all(json.skins.map((_,i)=>result.parser.getDependency('skin',i)))
  const objects=[]
  result.scene.traverse(o=>{if(o.isMesh&&o.userData.jointSet!=null)objects.push(o)})
  if(!objects.length)throw Error('无法匹配服装和骨架')
  for(const original of objects){
   const mesh=new SkinnedMesh(original.geometry,original.material)
   Object3D.prototype.copy.call(mesh,original,false)
   mesh.bind(rigs[mesh.userData.jointSet],new Matrix4())
   // Used only for draw ordering. The moving pieces are not frustum culled.
   mesh.frustumCulled=false
   mesh.boundingSphere=original.geometry.boundingSphere.clone()
   const parent=original.parent
   parent.children[parent.children.indexOf(original)]=mesh
   mesh.parent=parent;original.parent=null
  }
 }
 return result
}
