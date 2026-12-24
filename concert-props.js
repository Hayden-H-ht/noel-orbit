import * as T from 'three'
import {v,mat,shiny} from './world.js'
import {checkDigest,unzip} from './unpack.js'
import specs from './stage/props.json'
import micURL from './stage/amethyst-mic.glb.gz'
import pianoURL from './stage/amethyst-piano.glb.gz'

const buffers=[micURL,pianoURL],promises=[]
function finish(spec){
 const {baseColorFactor:rgba=[1,1,1,1],metallicFactor:metal=1,roughnessFactor:rough=1}=spec.pbrMetallicRoughness
 const material=metal>.3?shiny(0xffffff):mat(0xffffff)
 material.name=spec.name
 material.color.fromArray(rgba)
 material.specular.setRGB(.14+.72*metal,.102+.53*metal,.156+.72*metal)
 material.shininess=Math.round(9+120*(1-rough)**3)
 material.reflectivity=spec.name==='Satin'?.116:metal*.254
 if(spec.name==='Iris')material.vertexColors=true
 if(spec.doubleSided)material.side=T.DoubleSide
 if(spec.alphaMode==='BLEND'){
  material.transparent=true;material.opacity=rgba[3];material.depthWrite=false;material.forceSinglePass=true
 }
 return material
}
// A small reader for our indexed, untextured GLBs. Map the immutable typed
// arrays directly from the downloaded buffer, including the instanced wires.
function unpack(data){
 const bytes=new DataView(data),size=bytes.getUint32(12,true)
 const doc=JSON.parse(new TextDecoder().decode(new Uint8Array(data,20,size)))
 const bin=28+size
 function array(index){
  const a=doc.accessors[index],v=doc.bufferViews[a.bufferView]
  const width={SCALAR:1,VEC3:3,VEC4:4}[a.type],C={5123:Uint16Array,5125:Uint32Array,5126:Float32Array}[a.componentType]
  if(!C||!width||v.byteStride&&v.byteStride!==width*C.BYTES_PER_ELEMENT)throw Error('Unsupported concert buffer')
  return new T.BufferAttribute(new C(data,bin+(v.byteOffset||0)+(a.byteOffset||0),width*a.count),width)
 }
 const materials=doc.materials.map(finish)
 let count=0
 function construct(index){
  const n=doc.nodes[index]
  let obj
  if(n.mesh==null)obj=new T.Group()
  else{
   const p=doc.meshes[n.mesh].primitives[0]
   const attr=p.attributes,g=new T.BufferGeometry(),m=materials[p.material]
   if(p.indices!=null)g.setIndex(array(p.indices))
   g.setAttribute('position',array(attr.POSITION))
   g.setAttribute('normal',array(attr.NORMAL))
   if(attr.COLOR_0!=null)g.setAttribute('color',array(attr.COLOR_0))
   const a=doc.accessors[attr.POSITION]
   g.boundingBox=new T.Box3(v(...a.min),v(...a.max));g.boundingSphere=g.boundingBox.getBoundingSphere(new T.Sphere())
   const inst=n.extensions?.EXT_mesh_gpu_instancing?.attributes
   if(inst){
    const t=array(inst.TRANSLATION),r=inst.ROTATION==null?null:array(inst.ROTATION),s=inst.SCALE==null?null:array(inst.SCALE)
    obj=new T.InstancedMesh(g,m,t.count)
    const x=v(),q=new T.Quaternion(),y=v(1,1,1),matrix=new T.Matrix4()
    for(let i=0;i<t.count;i++){
     x.fromBufferAttribute(t,i)
     if(r)q.fromBufferAttribute(r,i)
     if(s)y.fromBufferAttribute(s,i)
     obj.setMatrixAt(i,matrix.compose(x,q,y))
    }
    if(n.name==='Naturals'||n.name==='Accidentals'){
     obj.instanceMatrix.setUsage(T.DynamicDrawUsage)
     obj.atRest=obj.instanceMatrix.array.slice()
    }
   }else obj=new T.Mesh(g,m)
   obj.raycast=()=>{}
   count+=(g.index?.count??g.attributes.position.count)/3*(inst?obj.count:1)
  }
  obj.name=n.name||''
  if(n.rotation)obj.quaternion.fromArray(n.rotation)
  if(n.translation)obj.position.fromArray(n.translation)
  if(n.scale)obj.scale.fromArray(n.scale)
  for(const i of n.children||[])obj.add(construct(i))
  return obj
 }
 const group=construct(doc.scenes[doc.scene||0].nodes[0])
 if(count!==2500000)throw Error('Instrument geometry incomplete')
 group.userData.triangles=count
 return group
}
async function load(index){
 const src=buffers[index],meta=specs[index]
 let buf
 if(typeof src==='string'){
  const response=await fetch(src,{priority:'low'})
  if(!response.ok)throw Error('Instrument unavailable')
  buf=await response.arrayBuffer()
 }else buf=src.buffer.slice(src.byteOffset,src.byteOffset+src.byteLength)
 buf=await unzip(buf)
 await checkDigest(buf,meta.sha256)
 return unpack(buf)
}
export function getProp(which){
 const key=which==='mic'?0:1
 if(!promises[key])promises[key]=load(key).catch(e=>{promises[key]=null;throw e})
 return promises[key]
}
export function keyboardPose(piano,key,force,beat){
 const whites=piano.getObjectByName('Naturals'),blacks=piano.getObjectByName('Accidentals')
 for(const row of [whites,blacks]){
  const a=row.instanceMatrix.array
  a.set(row.atRest)
  for(const i of (row===whites?[22+key,17+beat%5]:[14+beat%6])){
   const amount=row===whites?force:.58*force
   a[16*i+13]-=.011*amount
   a[16*i+9]-=.068*amount
   a[16*i+6]+=.068*amount
  }
  row.instanceMatrix.needsUpdate=true
 }
 const pedal=piano.getObjectByName('Pedal 2')
 if(pedal)pedal.rotation.x=.086+force*.068
}
