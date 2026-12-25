import * as T from 'three'

// The decoder has already expanded the Meshopt views, checked joint weights
// and decoded embedded images. Bind those transferred views directly. Keep
// GLTFLoader for other layouts, external images and restricted WebViews.
const components={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array}
const widths={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16}
const channels={POSITION:'position',NORMAL:'normal',COLOR_0:'color',TEXCOORD_0:'uv',JOINTS_0:'skinIndex',WEIGHTS_0:'skinWeight'}
const allowed=new Set(['EXT_meshopt_compression','KHR_mesh_quantization','KHR_materials_specular','KHR_materials_clearcoat','KHR_materials_sheen','KHR_texture_transform'])
// Keep the small preview path synchronous. A second detailed character
// can have dozens of skinned parts, all of which otherwise land in the
// same worker message task. Build the identical graph in short slices.
export function portraitScene(data){
 const job=buildPortrait(data)
 let result
 do result=job.next();while(!result.done)
 return result.value
}
export async function bindPortrait(data,pause){
 const job=buildPortrait(data)
 let deadline=performance.now()+2.5
 for(;;){
  const result=job.next()
  if(result.done)return result.value
  if(performance.now()>=deadline){
   await pause()
   deadline=performance.now()+2.5
  }
 }
}
function* buildPortrait({json,views,prebound,bitmaps}){
 const {nodes,accessors,bufferViews,meshes,skins=[],materials,scenes}=json
 // Gameplay drives the original bones through rigCrew, bindWind and
 // rigPendant. Standalone GLB animation clips stay in the files for export.
 if(scenes?.length!==1||!materials||json.cameras?.length||
  json.extensionsUsed?.some(k=>!allowed.has(k))||skins.length&&!prebound||
  json.images?.some((_,i)=>!bitmaps?.[i])||
  nodes.some(n=>n.matrix||n.rotation||n.camera!=null||n.extensions)||
  accessors.some(a=>a.sparse||a.bufferView==null||!components[a.componentType]||!widths[a.type])||
  materials.some(m=>!m.pbrMetallicRoughness||m.normalTexture||m.occlusionTexture||m.emissiveTexture||m.pbrMetallicRoughness.metallicRoughnessTexture)||
  meshes.some(m=>m.primitives.some(p=>(p.mode??4)!==4||p.targets||p.extensions||p.indices==null||
   p.material==null||!accessors[p.attributes.POSITION]?.min||!accessors[p.attributes.POSITION].max||
   Object.keys(p.attributes).some(k=>!channels[k]))))return null
 const definitions=[],swatches=[],textures=[],names=new Set()
 const name=n=>{
  const base=T.PropertyBinding.sanitizeNodeName(n)
  let unique=base,i=1
  while(names.has(unique))unique=base+'_'+i++
  names.add(unique)
  return unique
 }
 function attribute(i){
  if(definitions[i])return definitions[i]
  const a=accessors[i],size=widths[a.type],array=components[a.componentType],bytes=array.BYTES_PER_ELEMENT
  const buffer=views[a.bufferView],offset=a.byteOffset||0,stride=bufferViews[a.bufferView].byteStride
  if(stride&&stride!==size*bytes){
   const start=offset-offset%stride
   const block=new T.InterleavedBuffer(new array(buffer,start,a.count*stride/bytes),stride/bytes)
   return definitions[i]=new T.InterleavedBufferAttribute(block,size,(offset%stride)/bytes,!!a.normalized)
  }
  return definitions[i]=new T.BufferAttribute(new array(buffer,offset,a.count*size),size,!!a.normalized)
 }
 function colorMap(spec){
  const i=spec.index,source=json.textures[i].source
  let t=textures[i]
  if(!t){
   t=textures[i]=new T.Texture(bitmaps[source])
   t.name=json.textures[i].name||json.images[source].name||''
   t.colorSpace=T.SRGBColorSpace
   t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping
   t.needsUpdate=true
  }
  const x=spec.extensions?.KHR_texture_transform
  if(x||spec.texCoord){
   t=t.clone()
   if(x?.offset)t.offset.fromArray(x.offset)
   if(x?.scale)t.repeat.fromArray(x.scale)
   t.rotation=x?.rotation||0
   t.channel=x?.texCoord??spec.texCoord??0
  }
  return t
 }
 function paint(i,vertex){
  const key=2*i+Number(vertex)
  if(swatches[key])return swatches[key]
  const src=materials[i],p=src.pbrMetallicRoughness,rgba=p.baseColorFactor
  const ex=src.extensions,shine=ex?.KHR_materials_specular,coat=ex?.KHR_materials_clearcoat,fabric=ex?.KHR_materials_sheen
  const Material=shine||coat||fabric?T.MeshPhysicalMaterial:T.MeshStandardMaterial
  const m=new Material({name:src.name||'',color:rgba?new T.Color().fromArray(rgba):0xffffff,
   opacity:rgba?.[3]??1,transparent:src.alphaMode==='BLEND',depthWrite:src.alphaMode!=='BLEND',
   alphaTest:src.alphaMode==='MASK'?src.alphaCutoff??.5:0,
   metalness:p.metallicFactor??1,roughness:p.roughnessFactor??1,vertexColors:vertex,
   map:p.baseColorTexture?colorMap(p.baseColorTexture):null,side:src.doubleSided?T.DoubleSide:T.FrontSide})
  if(shine)m.specularIntensity=shine.specularFactor??1
  if(coat){m.clearcoat=coat.clearcoatFactor??0;m.clearcoatRoughness=coat.clearcoatRoughnessFactor??0}
  if(fabric){
   m.sheen=1;m.sheenRoughness=fabric.sheenRoughnessFactor??0
   if(fabric.sheenColorFactor)m.sheenColor.fromArray(fabric.sheenColorFactor)
  }
  if(src.emissiveFactor)m.emissive.fromArray(src.emissiveFactor)
  return swatches[key]=m
 }
 function part(index,primitive,skin){
  const def=meshes[index],g=new T.BufferGeometry()
  g.setIndex(attribute(primitive.indices))
  for(const [semantic,i] of Object.entries(primitive.attributes))g.setAttribute(channels[semantic],attribute(i))
  const pos=accessors[primitive.attributes.POSITION]
  const box=g.boundingBox=new T.Box3()
  box.min.fromArray(pos.min);box.max.fromArray(pos.max)
  if(pos.normalized){
   const scale=1/({5120:127,5121:255,5122:32767,5123:65535})[pos.componentType]
   box.min.multiplyScalar(scale);box.max.multiplyScalar(scale)
  }
  g.boundingSphere=box.getBoundingSphere(new T.Sphere())
  if(primitive.extras)Object.assign(g.userData,primitive.extras)
  const m=paint(primitive.material,!!g.attributes.color)
  const mesh=skin==null?new T.Mesh(g,m):new T.SkinnedMesh(g,m)
  mesh.name=name(def.name||'mesh_'+index)
  if(def.extras)Object.assign(mesh.userData,def.extras)
  if(skin!=null){
   mesh.userData.jointSet=skin
   mesh.frustumCulled=false
   mesh.boundingSphere=g.boundingSphere.clone()
  }
  return mesh
 }
 const scene=new T.Group(),root=scenes[0],joints=new Set(skins.flatMap(s=>s.joints))
 if(root.name)scene.name=name(root.name)
 if(root.extras)Object.assign(scene.userData,root.extras)
 const group=[]
 for(let i=0;i<nodes.length;i++){
  const n=nodes[i]
  let o
  if(n.mesh!=null){
   const parts=meshes[n.mesh].primitives
   if(parts.length===1)o=part(n.mesh,parts[0],n.skin)
   else{
    o=new T.Group()
    for(const p of parts){o.add(part(n.mesh,p,n.skin));yield}
   }
  }else o=joints.has(i)?new T.Bone():new T.Object3D()
  if(n.name){o.name=name(n.name);o.userData.name=n.name}
  if(n.extras)Object.assign(o.userData,n.extras)
  if(n.translation)o.position.fromArray(n.translation)
  if(n.scale)o.scale.fromArray(n.scale)
  group.push(o)
  if(n.mesh!=null)yield
 }
 for(let i=0;i<nodes.length;i++)if(nodes[i].children)for(const child of nodes[i].children)group[i].add(group[child])
 for(const index of root.nodes)scene.add(group[index])
 if(skins.length){
  const bindings=skins.map(s=>{
   const inverse=s.inverseBindMatrices==null?null:attribute(s.inverseBindMatrices).array
   return new T.Skeleton(s.joints.map(i=>group[i]),s.joints.map((_,i)=>inverse?new T.Matrix4().fromArray(inverse,16*i):new T.Matrix4()))
  })
  const identity=new T.Matrix4()
  scene.traverse(o=>{if(o.isSkinnedMesh)o.bind(bindings[o.userData.jointSet],identity)})
 }
 return {scene}
}
