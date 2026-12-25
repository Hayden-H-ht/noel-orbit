import * as T from 'three'
import {PI,tau,mesh,mat,lit,ball,box,group,glow,brass,shiny,scene,sin,cos,smooth} from './world.js'
import {star} from './cabin.js'
import {sweets,servings} from './pantry.js'
import {pantryThread} from './surface.js'
import {makeConfections} from './confectionery.js'

const light=lit(0xffedb7)
export async function preparePantry(){
 const data=await pantryThread()||makeConfections()
 const wrap=shiny(0xffffff)
 Object.assign(wrap,{vertexColors:true,side:T.DoubleSide,reflectivity:.16,shininess:67})
 const surface=(specular,shininess,side=T.FrontSide)=>mat(0xffffff,{vertexColors:true,specular,shininess,side})
 const materials=[surface(0x22190f,15),surface(0x69402b,47),surface(0xaf8475,89),wrap,surface(0x271e13,14,T.DoubleSide)]
 return data.map(({position,normal,color,index,ranges},i)=>{
  const g=new T.BufferGeometry()
  for(const [key,attr] of Object.entries({position,normal,color}))g.setAttribute(key,new T.BufferAttribute(attr,3))
  g.setIndex(new T.BufferAttribute(index,1))
  g.computeBoundingSphere()
  if(i<sweets.length){
   g.computeBoundingBox()
   g.boundingBox.expandByScalar(.008)
  }
  for(const [start,length,id] of ranges)g.addGroup(start,length,id)
  return {g,m:ranges.length===1?materials[ranges[0][2]]:materials}
 })
}

// A soft contact shadow follows the contents of the tray. Re-colour the
// paper only on inventory changes, including cancelled feeds and refills.
function contactShade(g,items){
 const {position,color}=g.attributes,base=color.array.slice()
 let previous=-1
 return ()=>{
  let mask=0
  for(let i=0;i<items.length;i++)if(items[i].o.visible)mask|=1<<i
  if(mask===previous)return
  previous=mask
  const rgb=color.array
  rgb.set(base)
  for(const {o,wrapped,flavor} of items){
   if(!o.visible)continue
   const {x,z}=o.position,c=cos(o.rotation.y),s=sin(o.rotation.y)
   const wafer=sweets[flavor].shape==='wafer'
   const w=wrapped||wafer?.10:.129,h=wrapped||wafer?.151:.129
   for(let i=0;i<rgb.length;i+=3){
    const dx=position.array[i]-x-.005,dz=position.array[i+2]-z+.004
    const u=(dx*c-dz*s)/w,v=(dx*s+dz*c)/h
    const d=u*u+v*v
    if(d<1){
     const k=1-.86*(1-smooth(d))
     rgb[i]*=k;rgb[i+1]*=k;rgb[i+2]*=k
    }
   }
  }
  color.needsUpdate=true
 }
}

// Hit the whole treat, including the doughnut hole and narrow twists.
// A small margin also avoids tracing thousands of tiny crumb triangles.
const inverse=new T.Matrix4(),pickRay=new T.Ray(),point=new T.Vector3()
function pickTreat(raycaster,hits){
 const bounds=this.servingBounds||this.geometry.boundingBox
 pickRay.copy(raycaster.ray).applyMatrix4(inverse.copy(this.matrixWorld).invert())
 if(!pickRay.intersectBox(bounds,point))return
 point.applyMatrix4(this.matrixWorld)
 const distance=point.distanceTo(raycaster.ray.origin)
 if(distance>=raycaster.near&&distance<=raycaster.far)hits.push({distance,object:this,point:point.clone()})
}

export function drawerContents(drawer,j,parts){
 const tray=drawer.tray=group(drawer)
 tray.userData.keep=true
 tray.tilt=[.095,.175,.29][j]
 tray.raycast=()=>tray.visible
 box(tray,mat(0xb97c43),.53,.018,.974,-.334,-.112,0,.006)
 box(tray,brass,.53,.006,.977,-.334,-.119,0,.002)
 const liner=parts[sweets.length+j]
 const paper=mesh(tray,liner.g,liner.m)
 paper.raycast=()=>{}
 const items=servings[j].map(([flavor,x,z,yaw,pitch])=>{
  const {name,taste,shape}=sweets[flavor],{g,m}=parts[flavor]
  const o=group(tray,x*.001,-.055,z*.001)
  o.rotation.set(pitch,yaw,-pitch*.43,'YXZ')
  o.userData.keep=true
  o.raycast=()=>o.visible
  const snack=mesh(o,g,m)
  snack.castShadow=snack.receiveShadow=true
  snack.servingBounds=g.boundingBox
  snack.raycast=pickTreat
  return {o,name,taste,flavor,wrapped:shape==='twist'}
 })
 tray.updateShade=contactShade(liner.g,items)
 return items
}
export function dreamBear(o,hit,play,notify){
 const glints=group(scene,-2.48,.94,-1.26)
 const dots=[]
 for(let i=0;i<13;i++){
 const t=group(glints),size=.016+.006*(i%4)
 if(i%3===0)star(t,light,size,0,0,0)
 else ball(t,light,size*.31,0,0,0)
 glow(t,i%2?0xa8faff:0xffc768,size*6,0,0,0,.62)
 dots.push(t)
 }
 let awake=false,w=0,phase=0
 // A sleeping breath changes only scale.y. Each vertex height is
 // affine over the breath. A point above a known foot at both ends
 // cannot touch the mattress at any intermediate scale. Keep every
 // possible contact and project those exact vertices on each breath.
 // A moving bear still needs its entire support surface.
 const parts=[]
 o.traverse(child=>{if(child.isMesh)parts.push(child)})
 let soles
 function contacts(){
  const scale=o.scale.y
  function ends(y){
   o.scale.y=y
   o.updateWorldMatrix(false,true)
   return parts.map(m=>m.matrixWorld.elements.slice())
  }
  const a=ends(.825),b=ends(.855)
  o.scale.y=scale
  const near=[]
  let goal=Infinity
  for(let pass=0;pass<2;pass++)for(let k=0;k<parts.length;k++){
   const p=parts[k].geometry.attributes.position
   const l=a[k],h=b[k]
   for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    const A=l[1]*x+l[5]*y+l[9]*z+l[13],B=h[1]*x+h[5]*y+h[9]*z+h[13]
    if(!pass)goal=Math.min(goal,Math.max(A,B))
    else if(Math.min(A,B)<=goal+1e-7)near.push({m:parts[k],x,y,z})
   }
  }
  return near
 }
 function bottom(){
  if(w===0&&!soles)soles=contacts()
  o.updateWorldMatrix(false,true)
  let low=Infinity
  if(w===0&&soles.length){
   for(const {m,x,y,z} of soles){
    const e=m.matrixWorld.elements
    low=Math.min(low,e[1]*x+e[5]*y+e[9]*z+e[13])
   }
   return low
  }
  for(const m of parts){
   const e=m.matrixWorld.elements,p=m.geometry.attributes.position
   const a=e[1],b=e[5],c=e[9],d=e[13]
   for(let i=0;i<p.count;i++){
    const y=a*p.getX(i)+b*p.getY(i)+c*p.getZ(i)+d
    if(y<low)low=y
   }
  }
  return low
 }
 hit(o,()=>awake?'哄小熊入睡':'唤醒梦游熊',()=>{
 if(!o.userData.uncovered)return
 awake=!awake;play(awake?'dream':'bed')
 notify(awake?'梦游熊醒了 · 再点一下哄它睡觉':'晚安，梦游熊')
 })
 return (dt,k,reset=false)=>{
 o.userData.uncovered=k>.87
 if(!o.userData.uncovered||reset)awake=false
 phase+=dt
 w=reset?0:Math.max(0,Math.min(1,w+dt*(awake?1.15:-2.9)))
 const a=smooth(w)
 o.rotation.set(-1.48+1.39*a+.047*sin(phase*4)*a,.51*a,.16*a*sin(phase*4.4),'YXZ')
 o.scale.y=.84+.014*sin(phase*3)
 o.position.y=0
 o.position.y=.661-bottom()+.036*a*(1+sin(phase*4.4))
 glints.visible=w>0
 if(w>0)dots.forEach((t,j)=>{
 const phi=j*2.4+phase*1.8,y=(phase*.47+j/13)%1
 t.position.set(.28*cos(phi),.06+.61*y,.245*sin(phi))
 t.rotation.set(.3,1,phase+j);t.scale.setScalar(a*sin(y*PI))
 })
 }
}
