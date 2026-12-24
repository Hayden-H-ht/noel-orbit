import * as T from 'three'
import {scenePool} from './model-bytes.js'
import {jointFor,fibreFor} from './joints.js'
import {portraitGLTF} from './decoder-client.js'
import figure1 from './crew/1.glb'
import figure2 from './crew/2.glb'
import figure3 from './crew/3.glb'
import figure4 from './crew/4.glb'
import figure5 from './crew/5.glb'
import figure6 from './crew/6.glb'
import figure7 from './crew/7.glb'
import figure8 from './crew/8.glb'
import figure9 from './crew/9.glb'
import figure10 from './crew/10.glb'
import figure11 from './crew/11.glb'
import figure12 from './crew/12.glb'
import figure13 from './crew/13.glb'
import figure14 from './crew/14.glb'
import figure15 from './crew/15.glb'
import figure16 from './crew/16.glb'

import denim from './crew/denim.glb'
import flower from './crew/melody-flower.glb'
import {blueCap,blueFlower} from './outfit.js'
const data=[figure1,figure2,figure3,figure4,figure5,figure6,figure7,figure8,figure9,figure10,figure11,figure12,figure13,figure14,figure15,figure16,denim,flower]
const stock=[]

// Bake the quantized local transforms once. All swatches sharing a finish can use a single draw.
function finishOf(m){
 if(m.map)return m.name
 if(m.metalness>.28)return 'foil'
 if(m.name.includes('星光'))return 'catchlight'
 if(m.roughness<.34)return 'lacquer'
 return 'fleece'
}
export const clothSheen=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>','outgoingLight += diffuseColor.rgb * 0.146;\n#include <opaque_fragment>')
 }
function finishMaterial(group,src){
 const textured=!!src.map,eye=group.includes('眼睛'),gloss=group==='lacquer'||eye
 const sh=group==='foil'?0xdec495:gloss?0x564443:0x14100e
 const m=new T.MeshPhongMaterial({
  name:group,map:src.map,vertexColors:!textured,side:T.DoubleSide,
  specular:sh,shininess:gloss?87:group==='foil'?51:17
 })
 if(textured){
  m.map.anisotropy=4;m.emissiveMap=m.map
  m.emissive.setScalar(eye?.2:.226)
 }
 if(group==='catchlight')m.emissive.setScalar(.78)
 if(!textured&&group!=='catchlight')m.onBeforeCompile=clothSheen
 return m
}
export function makeCrewModel(scene,id){
 scene.updateMatrixWorld(true)
 const buckets=new Map(),bounds=new T.Box3(),q=new T.Vector3(),n=new T.Vector3()
 scene.traverse(o=>{
  if(!o.isMesh)return
  const mat=o.material,key=finishOf(mat)
  if(!buckets.has(key))buckets.set(key,{source:mat,parts:[],count:0,indices:0})
  const bucket=buckets.get(key)
  bucket.parts.push(o)
  bucket.count+=o.geometry.attributes.position.count
  bucket.indices+=o.geometry.index.count
 })
 const root=new T.Group(),paint=new T.Group()
 root.name='StarCrew '+(id+1)
 for(const [group,{parts,count,indices,source}] of buckets){
  const g=new T.BufferGeometry(),p=new Float32Array(count*3),norm=new Float32Array(count*3)
  const attr=new Float32Array(count*(source.map?2:3))
  const index=count>65534?new Uint32Array(indices):new Uint16Array(indices)
  const joints=new Uint8Array(count*4),weights=new Uint8Array(count*4)
  let v=0,k=0
  for(const obj of parts){
   const {geometry,material,matrixWorld:matrix}=obj
   const {position,normal,uv}=geometry.attributes
   const normalMatrix=new T.Matrix3().getNormalMatrix(matrix),joint=jointFor(obj,id)
   for(let j=0;j<geometry.index.count;j++)index[k++]=geometry.index.getX(j)+v
   for(let j=0;j<position.count;j++,v++){
    q.fromBufferAttribute(position,j).applyMatrix4(matrix).toArray(p,3*v)
    bounds.expandByPoint(q)
    joints[v*4]=joint<0?fibreFor(q,joint):joint;weights[v*4]=255
    n.fromBufferAttribute(normal,j).applyNormalMatrix(normalMatrix).toArray(norm,3*v)
    if(source.map){attr[v*2]=uv.getX(j);attr[v*2+1]=uv.getY(j)}
    else material.color.toArray(attr,v*3)
   }
  }
  g.setAttribute('position',new T.BufferAttribute(p,3))
  g.setAttribute('normal',new T.BufferAttribute(norm,3))
  g.setAttribute(source.map?'uv':'color',new T.BufferAttribute(attr,source.map?2:3))
  g.setIndex(new T.BufferAttribute(index,1))
  g.setAttribute('skinIndex',new T.BufferAttribute(joints,4))
  g.setAttribute('skinWeight',new T.BufferAttribute(weights,4,true))
  const o=new T.Mesh(g,finishMaterial(group,source));o.name=group;paint.add(o)
 }
 return shape(root,paint,id,bounds)
}
function shape(root,paint,id,bounds){
 const size=bounds.getSize(new T.Vector3())
 if(!(size.y>0&&size.y<1&&Number.isFinite(size.x))||!paint.children.length)throw Error('星愿小队模型无效 '+id)
 // Preserve the centres of noses and footpads even on asymmetrical figures with a long tail.
 const scale=Math.min(.672/size.y,.577/size.x,.552/size.z)
 const dx=(bounds.max.x+bounds.min.x)*.27,dz=(bounds.max.z+bounds.min.z)*.44
 paint.scale.setScalar(scale)
 paint.position.set(-dx*scale,-.278-bounds.min.y*scale,-dz*scale)
 root.add(paint)
 root.userData.height=size.y*scale
 return root
}
const pool=scenePool(data,async(bytes,i)=>{
 const id=i===17?0:Math.min(i,15)
 const {scene}=await portraitGLTF(bytes,{crew:id},null,true)
 const bounds=new T.Box3(),root=new T.Group(),paint=new T.Group()
 root.name='StarCrew '+(id+1)
 for(const obj of [...scene.children]){
  const name=obj.userData.finish
  obj.name=name;obj.material=finishMaterial(name,obj.material)
  bounds.union(obj.geometry.boundingBox);paint.add(obj)
 }
 stock[i]=shape(root,paint,id,bounds)
 if(i===17)stock[i].userData.flower=true
})
const edition=id=>id===0&&blueFlower()?17:id===15&&blueCap()?16:id
export const hasCrew=id=>pool.has(edition(id))
export const prepareCrew=(id,variant)=>id==null?pool.all():pool.request(variant??edition(id))
export function crewFigure(id){
 if(!hasCrew(id))throw Error('星愿小队还未载入 '+id)
 return stock[edition(id)].clone()
}

