import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {guideOf,attachmentFrame,weightsFor,regionFor} from './pop-weights.js'
import {unzip} from './unpack.js'

// Only site-supplied, integrity-checked GLBs use this path. Leave
// hierarchy, materials, original quantized attributes and indices untouched.
// Meshopt views are transferred to GLTFLoader; it still handles all glTF nodes.
export async function decodePendant(bytes,entry,preview=false){
 const [raw]=await Promise.all([unzip(bytes),MeshoptDecoder.ready])
 const header=new DataView(raw)
 const n=header.getUint32(12,true),bin=28+n
 const json=JSON.parse(new TextDecoder().decode(new Uint8Array(raw,20,n)))
 const root=json.nodes[0]
 if(root.extras.catalogIndex!==entry.index||root.extras.variant!==entry.cn||
    root.extras.nominalBodyMM!==entry.nominalMM||json.nodes.length!==json.meshes.length+1)
  throw Error('款号或尺寸与清单不符')
 const views=json.bufferViews.map(v=>{
  const e=v.extensions.EXT_meshopt_compression
  if(e.buffer!==0||e.count*e.byteStride!==v.byteLength)throw Error('网格数据不完整')
  const compressed=new Uint8Array(raw,bin+e.byteOffset,e.byteLength)
  const dest=new Uint8Array(v.byteLength)
  MeshoptDecoder.decodeGltfBuffer(dest,e.count,e.byteStride,compressed,e.mode,e.filter)
  return dest.buffer
 })
 // A cabin model is reused in several roles with different poses.
 // Let the normal rigging step add weights only when it is picked up.
 if(preview)return {json,views}
 function add(array,normalized){
  const view=views.push(array.buffer)-1
  json.bufferViews.push({buffer:1,byteOffset:0,byteLength:array.byteLength,target:34962})
  return json.accessors.push({bufferView:view,componentType:5121,normalized,type:'VEC4',count:array.length/4})-1
 }
 const id=entry.index,guide=guideOf(entry),ear=attachmentFrame(id,guide[1],guide[2])
 const convert=1/(entry.nominalMM*.001)
 let count=0
 for(const i of root.children){
  const part=json.nodes[i]
  if(part.rotation||part.matrix||part.children)throw Error('需通用骨架解码')
  const kind=regionFor(id,part.name)
  const m=new Float64Array(16)
  for(let j=0;j<3;j++){
   m[j*5]=part.scale[j]*convert
   m[12+j]=part.translation[j]*convert
  }
  for(const p of json.meshes[part.mesh].primitives){
   const a=json.accessors[p.attributes.POSITION],v=json.bufferViews[a.bufferView]
   if(a.componentType!==5122||!a.normalized||a.byteOffset||v.byteStride!==8||a.type!=='VEC3')
    throw Error('需通用位置解码')
   const xyzw=new Int16Array(views[a.bufferView])
   const {index,weight}=weightsFor({
    count:a.count,
    getX:j=>Math.max(-1,xyzw[4*j]/32767),
    getY:j=>Math.max(-1,xyzw[4*j+1]/32767),
    getZ:j=>Math.max(-1,xyzw[4*j+2]/32767)
   },m,kind,id,guide,ear)
   p.attributes.JOINTS_0=add(index,false)
   p.attributes.WEIGHTS_0=add(weight,true)
   count+=json.accessors[p.indices].count
  }
 }
 if(count!==6000000)throw Error('精细模型面数不符')
 return {json,views}
}
