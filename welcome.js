import * as T from 'three'
import {v,sin,cos,smooth,camera} from './world.js'
import {figure} from './figures.js'
import {hiddenId,firstWind} from './wind.js'
import {detailSlot} from './closeup.js'
import {rigCrew} from './joints.js'
import {bindWind} from './wind-rig.js'
import {releaseRig,poseHeld} from './pop-rig.js'
import {disposeModel,setAttachments} from './popmart.js'

// One full resolution reveal at a time. Use a pair of rounded pick volumes for the face and suit.
// This prevents a cursor hover from walking every strand of the fur.
function pickBounds(b){
 const {o,id}=b
 const sphere=new T.Sphere(),p=v(),k=v(),q=v()
 const oldRay=o.raycast
 o.raycast=function(raycaster,hits){
  const scale=o.matrixWorld.getMaxScaleOnAxis()
  let closest=Infinity
  for(const [y,r] of [[.12,id>=16?.236:.218],[-.141,.177]]){
   sphere.center.set(0,y,0).applyMatrix4(o.matrixWorld)
   sphere.radius=r*scale
   if(!raycaster.ray.intersectSphere(sphere,k))continue
   const d=k.distanceTo(raycaster.ray.origin)
   if(d<closest&&d>=raycaster.near&&d<=raycaster.far){closest=d;p.copy(k)}
  }
  if(closest<Infinity)hits.push({distance:closest,point:p.clone(),object:o})
  return false
 }
 return {restore(){o.raycast=oldRay},near(){
  if(o.position.distanceToSquared(camera.position)>2.85**2)return false
  q.copy(o.position).project(camera)
  return Math.abs(q.x)<=1.2&&Math.abs(q.y)<=1.2&&Math.abs(q.z)<=1
 }}
}

// The instant of release is a change of parent, with no network, decode,
// material rebuild or transition to a different mesh in mid-flight.
export function followThrow(b,carry){
 const pick=pickBounds(b),base=b.o.children[0],{cabin,high}=carry
 const model=cabin?.model||high,start=b.age
 base.visible=false
 model.visible=true;model.position.setScalar(0)
 b.o.add(model)
 if(high)setAttachments(high)
 return {b,step(dt){
  const t=b.age-start
  if(t>3.6&&!pick.near())return false
  const sway=Math.sin(t*7)*Math.exp(-t*2.8)
  if(cabin)cabin.pose(carry.time+t,dt,sway,.46*sway,carry.reduce)
  else poseHeld(high,carry.time+t,dt,sway,.46*sway,carry.reduce)
  return true
 },dispose(reuse=false){
  pick.restore()
  model.removeFromParent()
  base.visible=true
  if(cabin)cabin.dispose()
  else if(reuse)return high
  else{releaseRig(high);disposeModel(high)}
 },get fine(){return !!(high||cabin?.detail.ready)}}
}

export function greeting(b){
 const {o,id}=b,doll=o.children[0],pick=pickBounds(b)
 const rig=id<firstWind?rigCrew(doll,id):id<23?bindWind(doll.children[0],id):null
 let detail=null
 const rare=hiddenId(id)
 function step(){
  const t=b.age
  if(!detail&&t>.075)detail=detailSlot(doll,id,rig)
  const k=smooth((t-.23)/.31)*(1-smooth((t-(rare?2.37:1.48))/.55))
  if(rig){
   const beat=t*8.72+id*.48
   rig.pose({
    turn:-.165*k,lean:.1*k*sin(t*4.36),nod:.099*k*sin(beat),
    arms:.13*k,wave:(1.31+.28*sin(beat*1.32))*k,ear:.138*k*sin(beat*1.18),
    tail:.257*k*sin(beat*1.43),wing:(.36+.34*sin(beat*1.68))*k,kick:.51*k*sin(beat),
    hat:id===9?.79*k*Math.abs(cos(t*3.17)):id===11?.31*k*sin(beat):0,
    blink:Math.max(0,1-Math.abs(t-1.28)/.114)
   })
   detail?.pose()
  }else{
   doll.rotation.set(.075*k*sin(t*9),-.18*k*cos(t*6.13),.137*k*sin(t*6.13))
  }
  // Give the visitor time to lean closer after it lands.
  if(t>5.6&&!pick.near())return false
  return true
 }
 function dispose(){
  pick.restore();detail?.dispose();rig?.dispose()
  const i=o.children.indexOf(doll)
  doll.removeFromParent()
  const rest=figure(id)
  o.add(rest)
  if(i===0&&o.children.length>1){o.children.pop();o.children.unshift(rest)}
 }
 return {b,step,dispose,get fine(){return !!detail?.ready}}
}

