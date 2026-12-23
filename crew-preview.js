// Each existing scene file has one rigid joint name per sewn component.
// Collapse matching finishes and bake that joint off the render thread.
function finish(src){
 const m=src.pbrMetallicRoughness
 if(m.baseColorTexture)return src.name
 if(m.metallicFactor>.28)return 'foil'
 if(src.name.includes('星光'))return 'catchlight'
 if(m.roughnessFactor<.34)return 'lacquer'
 return 'fleece'
}
export async function crewPreview({json,views},pause){
 const buckets=new Map(),nodes=json.nodes,access=json.accessors
 for(const k of json.scenes[json.scene||0].nodes){
  const parent=nodes[k],match=/^J(\d\d)/.exec(parent.name)
  if(!match||parent.children?.length!==1||parent.matrix||parent.scale||parent.translation||parent.rotation)throw Error('未知的缝线骨架')
  const node=nodes[parent.children[0]],joint=Number(match[1])
  if(!node.scale||!node.translation||node.rotation||node.matrix)throw Error('未知的缝线变换')
  for(const p of json.meshes[node.mesh].primitives){
   const source=json.materials[p.material],group=finish(source)
   if(!buckets.has(group))buckets.set(group,{material:p.material,list:[],n:0,m:0})
   const b=buckets.get(group),n=access[p.attributes.POSITION].count,m=access[p.indices].count
   b.list.push({node,joint,p,n,m,tint:source.pbrMetallicRoughness.baseColorFactor||[1,1,1]})
   b.n+=n;b.m+=m
  }
 }
 const meshes=[],roots=[],children=[]
 const oldViews=json.bufferViews,packed=[],defs=[],acc=[]
 for(const image of json.images||[]){
  const old=image.bufferView
  image.bufferView=packed.push(views[old])-1
  defs.push({buffer:0,byteLength:views[old].byteLength})
 }
 function get(k,type){
  const a=access[k],T=type===5122?Int16Array:type===5123?Uint16Array:Uint32Array
  if(a.componentType!==type||(a.type==='VEC3'&&oldViews[a.bufferView].byteStride!==8))throw Error('未知的布料格式')
  return new T(views[a.bufferView],a.byteOffset||0)
 }
 function add(data,componentType,size,normalized=false){
  const bufferView=packed.push(data.buffer)-1
  defs.push({buffer:0,byteLength:data.byteLength,target:size===1?34963:34962})
  return acc.push({bufferView,componentType,count:data.length/size,type:size===1?'SCALAR':'VEC'+size,normalized})-1
 }
 for(const [name,b] of buckets){
  const {material,n,m}=b,map=!!json.materials[material].pbrMetallicRoughness.baseColorTexture
  const pos=new Float32Array(3*n),norm=new Float32Array(3*n)
  const dye=new Float32Array((map?2:3)*n)
  const joints=new Uint8Array(4*n),weights=new Uint8Array(4*n)
  const indices=n>65534?new Uint32Array(m):new Uint16Array(m)
  const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity]
  let v=0,k=0
  for(const r of b.list){
   const {node,p,joint,tint}=r,a=p.attributes
   const P=get(a.POSITION,5123),N=get(a.NORMAL,5122),UV=map&&get(a.TEXCOORD_0,5123),I=get(p.indices,access[p.indices].componentType)
   for(let j=0;j<r.m;j++)indices[k++]=I[j]+v
   for(let i=0;i<r.n;i++,v++){
    const x=Math.max(-1,N[4*i]/32767),y=Math.max(-1,N[4*i+1]/32767),z=Math.max(-1,N[4*i+2]/32767)
    const len=Math.sqrt(x*x+y*y+z*z)||1
    for(let h=0;h<3;h++){
     const value=node.translation[h]+P[4*i+h]*node.scale[h]
     pos[v*3+h]=value
     lo[h]=Math.min(lo[h],value);hi[h]=Math.max(hi[h],value)
     if(!map)dye[v*3+h]=tint[h]
    }
    norm[v*3]=x/len;norm[v*3+1]=y/len;norm[v*3+2]=z/len
    if(map){dye[2*v]=UV[2*i]/65535;dye[2*v+1]=UV[2*i+1]/65535}
    joints[4*v]=joint;weights[4*v]=255
   }
  }
  const attributes={POSITION:add(pos,5126,3),NORMAL:add(norm,5126,3),JOINTS_0:add(joints,5121,4),WEIGHTS_0:add(weights,5121,4,true)}
  Object.assign(acc[attributes.POSITION],{min:lo,max:hi})
  attributes[map?'TEXCOORD_0':'COLOR_0']=add(dye,5126,map?2:3)
  const primitive={attributes,material,indices:add(indices,n>65534?5125:5123,1)}
  const mesh=meshes.push({primitives:[primitive]})-1
  children.push(roots.push({mesh,extras:{finish:name}})-1)
  if(pause)await pause()
 }
 Object.assign(json,{nodes:roots,scenes:[{nodes:children}],scene:0,meshes,accessors:acc,bufferViews:defs})
 return {json,views:packed}
}
