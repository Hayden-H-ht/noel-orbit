import {Matrix4,Quaternion,Vector3,Euler,Object3D} from 'three'
import {windPattern} from './wind-weights.js'
import {windParents,windPose,windNames} from './wind-rig.js'
import {acts,perform,duration} from './duet-score.js'

// Only used for the standalone artist files. The web renderer retains
// original quantization. Bake transforms for tools that ignore a skinned
// node's transform, and expand packed normals to unit-length float vectors.
export function exportMesh({json,views},windId){
 const acc=json.accessors,defs=json.bufferViews
 function write(data,target=34962){
  const id=views.push(data.buffer)-1
  defs.push({buffer:0,byteLength:data.byteLength,...(target?{target}:{})})
  return id
 }
 function stream(data,type,extra={}){
  const count=data.length/({VEC3:3,VEC4:4,SCALAR:1,MAT4:16}[type])
  const bufferView=write(new Float32Array(data),null)
  return acc.push({bufferView,type,count,componentType:5126,...extra})-1
 }
 function get(a){
  const T=({5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array})[a.componentType]
  return new T(views[a.bufferView],a.byteOffset||0)
 }
 function normalize(a,position,node){
  const array=get(a),stride=(defs[a.bufferView].byteStride||3*array.BYTES_PER_ELEMENT)/array.BYTES_PER_ELEMENT
  const dest=new Float32Array(3*a.count)
  const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity]
  const unit=a.normalized?1/(a.componentType===5122?32767:1):1
  for(let i=0,k=0,h=0;i<a.count;i++,k+=stride,h+=3){
   let x=array[k],y=array[k+1],z=array[k+2]
   if(position){
    dest[h]=x*unit*node.scale[0]+node.translation[0]
    dest[h+1]=y*unit*node.scale[1]+node.translation[1]
    dest[h+2]=z*unit*node.scale[2]+node.translation[2]
    for(let j=0;j<3;j++){
     const v=dest[h+j]
     if(v<lo[j])lo[j]=v
     if(v>hi[j])hi[j]=v
    }
   }else{
    const q=Math.sqrt(x*x+y*y+z*z)
    if(q){dest[h]=x/q;dest[h+1]=y/q;dest[h+2]=z/q}
    else dest[h+1]=1
   }
  }
  if(position){a.min=lo;a.max=hi}
  a.componentType=5126;a.bufferView=write(dest)
  delete a.normalized;delete a.byteOffset
 }
 const done=new Set(),bind=new Map()
 for(const node of json.nodes)if(node.mesh!=null){
  for(const p of json.meshes[node.mesh].primitives){
   const a=p.attributes
   if(!done.has(a.NORMAL)){normalize(acc[a.NORMAL],false,node);done.add(a.NORMAL)}
   if(node.scale&&!done.has(a.POSITION)){normalize(acc[a.POSITION],true,node);done.add(a.POSITION)}
   if(a.JOINTS_0!=null){
    const weights=acc[a.WEIGHTS_0],joints=get(acc[a.JOINTS_0]),w=get(weights)
    for(let j=0;j<weights.count*4;j++)if(w[j]===0)joints[j]=0
    if(node.skin==null&&windId==null){
     // Static, unrigged source GLBs may also carry the game's hand weights.
     delete a.JOINTS_0;delete a.WEIGHTS_0
    }
   }
  }
  if(node.skin!=null&&node.scale&&!bind.has(node.skin)){
   const m=new Matrix4().compose(new Vector3().fromArray(node.translation),new Quaternion(),new Vector3().fromArray(node.scale)).invert()
   bind.set(node.skin,m)
  }
  if(node.scale){delete node.scale;delete node.translation}
 }
 for(const [id,transform] of bind){
  const a=acc[json.skins[id].inverseBindMatrices],matrices=get(a)
  for(let j=0;j<a.count;j++){
   const m=new Matrix4().fromArray(matrices,j*16).multiply(transform)
   m.toArray(matrices,j*16)
  }
 }
 if(windId!=null)addWindClips(json,windId,stream)
 // Promote authoring wrappers without changing joint or animation indices.
 if(json.skins?.length){
  for(const s of json.scenes){
   s.nodes=s.nodes.map(i=>{
    const p=json.nodes[i]
    if(!p.children||p.children.length!==1||p.scale||p.rotation||p.translation||p.matrix)return i
    const child=json.nodes[p.children[0]]
    if(child.skin==null)return i
    const result=p.children[0]
    child.name=p.name||child.name
    delete p.children
    return result
   })
  }
 }
 const active=new Set()
 for(const a of acc)if(a.bufferView!=null)active.add(a.bufferView)
 for(const a of json.images||[])active.add(a.bufferView)
 const ids=new Map([...active].sort((a,b)=>a-b).map((k,i)=>[k,i]))
 for(const a of [...acc,...json.images||[]])if(a.bufferView!=null)a.bufferView=ids.get(a.bufferView)
 json.bufferViews=defs.filter((_,i)=>active.has(i))
 const keep=views.filter((_,i)=>active.has(i))
 views.length=0;views.push(...keep)
 for(const key of ['extensionsRequired','extensionsUsed']){
  const list=(json[key]||[]).filter(x=>x!=='EXT_meshopt_compression'&&x!=='KHR_mesh_quantization')
  if(list.length)json[key]=list
  else delete json[key]
 }
}
function addWindClips(json,id,stream){
 const {roots}=windPattern(id),joints=[],inverse=new Float32Array(roots.length*16)
 const pivot=json.nodes.push({name:'Hirono '+id,children:[]})-1
 const bones=roots.map((p,i)=>{
  const position=new Vector3().fromArray(p)
  new Matrix4().makeTranslation(position.clone().negate()).toArray(inverse,16*i)
  const parent=windParents[i]
  if(parent>=0)position.sub(new Vector3().fromArray(roots[parent]))
  const entry={name:'SC'+String(i).padStart(2,'0')+' '+windNames[i],translation:position.toArray()}
  joints.push(json.nodes.push(entry)-1)
  const node=json.nodes[parent>=0?joints[parent]:pivot]
  ;(node.children??=[]).push(joints[i])
  return new Object3D()
 })
 json.skins=[{joints,skeleton:joints[0],inverseBindMatrices:stream(inverse,'MAT4'),name:'Between Places'}]
 for(const node of json.nodes)if(node.mesh!=null)node.skin=0
 json.scenes[0].nodes.push(pivot)
 json.animations=[]
 const clips=['idle · 等你来玩','pet · 摸摸头','eat · 尝一口','act · '+acts[id][0],'encore · 返场','duet · 击掌合演']
 for(let mode=0;mode<clips.length;mode++){
  const samplers=[],channels=[],time=[],rot=bones.map(()=>[]),scale=[[],[]],yaw=[],shift=[]
  const frames=120
  for(let f=0;f<=frames;f++){
   const u=f/frames,t=u*duration,phase=u*2*Math.PI,g=Math.sin(phase*.5)**2
   const k=Math.sin(phase*2),blink=Math.max(0,1-Math.abs(u-.364)*33)
   time.push(t)
   const idle={turn:.076*Math.sin(phase),nod:.038*k,lean:.035*k,blink,arms:.07+.031*k}
   let p=idle
   if(mode===1)p={...idle,turn:.18*g,nod:-.161*g,lean:.21*g,ear:.13*g*Math.sin(t*18),blink:Math.max(blink,g),wave:1.1*g}
   if(mode===2)p={...idle,nod:g*(.148+.089*Math.sin(t*17)),lift:.92*g,blink:Math.pow(g,4)}
   if(mode===3||mode===4)p={...idle,...perform(id,t,mode===4),lift:g*.74,wave:.4+.4*k}
   if(mode===5)p={...idle,meet:1.3*g,wave:g,arms:.44*g,kick:.5*k,turn:-.26*g,lean:-.17*g,wing:.84*g}
   windPose(id,bones,p)
   bones.forEach((b,j)=>rot[j].push(...b.quaternion.toArray()))
   for(let j=0;j<2;j++)scale[j].push(...bones[6+j].scale.toArray())
   const tilt=new Euler(p.pitch||0,p.yaw||0,p.roll||0,'YXZ')
   yaw.push(...new Quaternion().setFromEuler(tilt).toArray())
   shift.push((p.x||0)*.196,(p.y||.007*k)*.196,(p.z||0)*.196)
  }
  const input=stream(time,'SCALAR',{min:[0],max:[Math.fround(duration)]})
  function channel(node,path,array){
   const output=stream(array,path==='rotation'?'VEC4':'VEC3')
   const sampler=samplers.push({input,output,interpolation:'LINEAR'})-1
   channels.push({target:{node,path},sampler})
  }
  channel(pivot,'translation',shift);channel(pivot,'rotation',yaw)
  for(let j=0;j<joints.length;j++)channel(joints[j],'rotation',rot[j])
  for(let j=0;j<2;j++)channel(joints[6+j],'scale',scale[j])
  json.animations.push({name:clips[mode],samplers,channels})
 }
}
