import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {guideOf,attachmentFrame,weightsFor,regionFor} from './pop-weights.js'
import {dressWind} from './wind-weights.js'
import {crewPreview} from './crew-preview.js'
import {unzip,checkDigest} from './unpack.js'
import {faceCount,groom,portraitFaces} from './loom.js'

// Separate stream decoding from assembly so textures, bind poses, raw GLBs
// and Meshopt geometry can use the same background decoder.
export async function unpackViews(bytes,pause){
 const [raw]=await Promise.all([unzip(bytes),MeshoptDecoder.ready])
 const header=new DataView(raw)
 const n=header.getUint32(12,true),bin=28+n
 const json=JSON.parse(new TextDecoder().decode(new Uint8Array(raw,20,n)))
 const views=[]
 for(const v of json.bufferViews){
  const e=v.extensions?.EXT_meshopt_compression
  if(e){
   if(e.buffer!==0||e.count*e.byteStride!==v.byteLength)throw Error('网格数据不完整')
   const compressed=new Uint8Array(raw,bin+(e.byteOffset||0),e.byteLength)
   const dest=new Uint8Array(v.byteLength)
   MeshoptDecoder.decodeGltfBuffer(dest,e.count,e.byteStride,compressed,e.mode,e.filter)
   views.push(dest.buffer)
  }else{
   const first=bin+(v.byteOffset||0)
   if(v.buffer!==0||first+v.byteLength>raw.byteLength)throw Error('模型数据不完整')
   views.push(raw.slice(first,first+v.byteLength))
  }
  if(pause)await pause()
 }
 return {json,views}
}

export async function decodePendant(bytes,entry,preview=false,pause,bindPreview=false){
 const {json,views}=await unpackViews(bytes,pause)
 const root=json.nodes[0]
 if(root.extras?.catalogIndex!==entry.index||root.extras.variant!==entry.cn||
    root.extras.nominalBodyMM!==entry.nominalMM||json.nodes.length!==json.meshes.length+1)
  throw Error('款号或尺寸与清单不符')
 // Preview meshes receive their weights only if they become actors.
 if(preview&&!bindPreview)return {json,views}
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
   m[j*5]=(part.scale?.[j]??1)*convert
   m[12+j]=(part.translation?.[j]??0)*convert
  }
  for(const p of json.meshes[part.mesh].primitives){
   const a=json.accessors[p.attributes.POSITION],v=json.bufferViews[a.bufferView]
   const floating=a.componentType===5126
   if(!floating&&(a.componentType!==5122||!a.normalized||v.byteStride!==8||a.type!=='VEC3'))
    throw Error('需通用位置解码')
   const xyzw=floating?new Float32Array(views[a.bufferView],a.byteOffset||0):new Int16Array(views[a.bufferView],a.byteOffset||0)
   const {index,weight}=weightsFor(floating?{
    count:a.count,getX:j=>xyzw[3*j],getY:j=>xyzw[3*j+1],getZ:j=>xyzw[3*j+2]
   }:{
    count:a.count,
    getX:j=>Math.max(-1,xyzw[4*j]/32767),
    getY:j=>Math.max(-1,xyzw[4*j+1]/32767),
    getZ:j=>Math.max(-1,xyzw[4*j+2]/32767)
   },m,kind,id,guide,ear)
   p.attributes.JOINTS_0=add(index,false)
   p.attributes.WEIGHTS_0=add(weight,true)
   count+=json.accessors[p.indices].count
   if(pause)await pause()
  }
 }
 if(!preview&&count!==6000000&&count!==portraitFaces*3)throw Error('精细模型面数不符')
 return {json,views}
}

function checkSkin({json,views}){
 for(const node of json.nodes)if(node.skin!=null){
  const length=json.skins[node.skin].joints.length
  for(const p of json.meshes[node.mesh].primitives){
   const data=id=>{
    const a=json.accessors[id]
    if(a.type!=='VEC4'||a.componentType!==5121||json.bufferViews[a.bufferView].byteStride!==4)throw Error('无法识别骨骼权重')
    return new Uint8Array(views[a.bufferView],a.byteOffset||0,a.count*4)
   }
   const weight=data(p.attributes.WEIGHTS_0),key=data(p.attributes.JOINTS_0)
   if(weight.length!==key.length)throw Error('关节没有权重')
   for(let i=0;i<weight.length;i+=4){
    const sum=weight[i]+weight[i+1]+weight[i+2]+weight[i+3]
    if(!sum)throw Error('骨骼权重为空')
    if(sum!==255){
     let left=255,strongest=i
     for(let j=i;j<i+4;j++){
      weight[j]=Math.round(255*weight[j]/sum)
      if(weight[j]>weight[strongest])strongest=j
      left-=weight[j]
     }
     weight[strongest]+=left
    }
    for(let j=i;j<i+4;j++){
     if(!weight[j])key[j]=0
     else if(key[j]>=length)throw Error('骨骼索引不匹配')
    }
   }
  }
 }
}
export async function decodePortrait(bytes,entry,preview=false,pause){
 if(bytes?.blob){
  const {blob,hash}=bytes
  const stored=await blob.arrayBuffer()
  await checkDigest(stored,hash)
  if(pause)await pause()
  bytes=await unzip(stored,blob)
 }
 if(entry.crew!=null)return crewPreview(await unpackViews(bytes,pause),pause)
 if(entry.wind!=null)return dressWind(await unpackViews(bytes,pause),entry.wind+16,pause)
 if(entry.cabin!=null){
  const out=await unpackViews(bytes,pause)
  if(faceCount(out.json)!==entry.triangles)throw Error('高清网格面数校验未通过')
  if(entry.cabin>=16&&entry.cabin<=22)await dressWind(out,entry.cabin,pause)
  if(out.json.skins?.length){checkSkin(out);out.prebound=true}
  return groom(out,1009+entry.cabin,pause)
 }
 const out=await decodePendant(bytes,entry,preview,pause,true)
 return preview?out:groom(out,13001+entry.index,pause)
}
