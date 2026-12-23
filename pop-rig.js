// One real skin per held pendant. The same anatomical anchors are shared by
// both resolutions. Keep raw glTF child transforms and independent accessories.
import * as T from 'three'
import {regionFor,attachmentFrame,weightsFor,guideOf} from './pop-weights.js'
export {regionFor}
const {max,min,abs,sin,cos}=Math
const clamp=(x,lo=0,hi=1)=>min(hi,max(lo,x))
const registry=new WeakMap()
const nop=()=>{}
const roots=['hips','body','neck','arm.L','arm.R','foot.L','foot.R','ear.L','ear.R','tail','wing.L','wing.R','loop','eyes','hat']
const seatedModels=new Set([1,3,15,17,18,25,44])
function fillWeights(geo,bind,kind,id,guide,ear){
 if(geo.getAttribute('skinWeight'))return
 const {index,weight}=weightsFor(geo.attributes.position,bind.elements,kind,id,guide,ear)
 geo.setAttribute('skinIndex',new T.BufferAttribute(index,4))
 geo.setAttribute('skinWeight',new T.BufferAttribute(weight,4,true))
}
function spring(){
 let x=0,v=0
 return (value,dt,omega=17,zeta=.64)=>{
  const h=clamp(dt,0,.066),steps=max(1,Math.ceil(h*90))
  for(let i=0;i<steps;i++){
   v+=((value-x)*omega*omega-2*zeta*omega*v)*(h/steps)
   x+=v*(h/steps)
  }
  return x
 }
}
function bindRig(model){
 const {popEntry:entry}=model.userData
 const i=entry.index,guide=guideOf(entry)
 const [neck,wide,y,hip,lip,depth,eyes]=guide
 const ear=attachmentFrame(i,wide,y)
 const bones=[],absolutes=[]
 function joint(parent,x,y,z=0){
  const k=bones.length,b=new T.Bone()
  b.name='Pendant.'+roots[k]
  absolutes[k]=new T.Vector3(x,y,z)
  b.position.copy(absolutes[k])
  if(parent>=0){b.position.sub(absolutes[parent]);bones[parent].add(b)}
  bones.push(b)
 }
 joint(-1,0,hip);joint(0,0,hip+.052);joint(1,0,neck,.005)
 joint(1,-wide,y);joint(1,wide,y)
 joint(0,-.086,hip);joint(0,.086,hip)
 joint(2,-ear[0],ear[1],ear[2]);joint(2,...ear)
 joint(0,0,hip+(i===53?.052:0),i===53?0:-.105)
 joint(1,-.07,.437,-.133);joint(1,.07,.437,-.133)
 joint(2,0,.91);joint(2,0,eyes,depth)
 joint(2,0,.754)
 bones[0].updateMatrixWorld(true)
 const skeleton=new T.Skeleton(bones)
 const root=model.children[0].children[0]
 const mscale=.001*entry.nominalMM
 root.updateWorldMatrix(true,true)
 const inv=new T.Matrix4().makeScale(1/mscale,1/mscale,1/mscale).multiply(root.matrixWorld.clone().invert())
 const parts=[],hook=new T.Box3(),strap=new T.Box3(),loops=[]
 for(const child of root.children){
  const name=child.userData.name||child.name
  const region=regionFor(i,name)
  child.traverse(node=>{if(node.isMesh)parts.push([node,region,/Wrist/i.test(name)])})
 }
 for(const [obj,region,wrist] of parts){
  const skin=new T.SkinnedMesh(obj.geometry,obj.material)
  T.Object3D.prototype.copy.call(skin,obj,false)
  const bind=inv.clone().multiply(obj.matrixWorld)
  fillWeights(obj.geometry,bind,region,i,guide,ear)
  skin.bindMode=T.DetachedBindMode
  skin.bind(skeleton,bind)
  if(!obj.geometry.boundingSphere)obj.geometry.computeBoundingSphere()
  skin.boundingSphere=obj.geometry.boundingSphere.clone()
  skin.raycast=nop;skin.frustumCulled=false
  skin.userData.motionRegion=region
  if(region==='charm'){
   if(!skin.geometry.boundingBox)skin.geometry.computeBoundingBox()
   const extent=skin.geometry.boundingBox.clone().applyMatrix4(bind)
   if(wrist){
    strap.union(extent)
    // A loop is hinged at its clasp, not the centre of the head.
    // Re-express the local mesh frame and its bind in the same space,
    // preserving every vertex and influence on either side of the joint.
    const space=skin.matrix.clone().multiply(bind.clone().invert())
    loops.push({skin,bind,space,local:skin.matrix.clone(),auto:skin.matrixAutoUpdate})
   }else hook.union(extent)
  }
  obj.parent.add(skin);obj.removeFromParent()
 }
 if(!hook.isEmpty()){
  const pivot=hook.getCenter(absolutes[12])
  pivot.y=hook.min.y+.013
  bones[12].position.copy(pivot).sub(absolutes[2])
  bones[0].updateMatrixWorld(true)
  skeleton.calculateInverses()
 }
 const hinge=strap.getCenter(new T.Vector3())
 if(!strap.isEmpty())hinge.y=strap.min.y+.021
 let playing=false
 function stage(flag){
  if(flag===playing)return
  playing=model.userData.playPose=flag
  if(!loops.length)return
  const {x,y,z}=hinge
  const fold=new T.Matrix4().makeTranslation(x,y,z)
   .multiply(new T.Matrix4().makeRotationX(i>=32?-1.345:-1.199))
   .multiply(new T.Matrix4().makeTranslation(-x,-y,-z))
  for(const {skin,bind,space,local,auto} of loops){
   if(flag){
    skin.matrixAutoUpdate=false
    skin.bindMatrix.multiplyMatrices(fold,bind)
    skin.matrix.multiplyMatrices(space,skin.bindMatrix)
   }else{
    skin.bindMatrix.copy(bind)
    skin.matrix.copy(local);skin.matrixAutoUpdate=auto
   }
   skin.bindMatrixInverse.copy(skin.bindMatrix).invert()
   skin.matrixWorldNeedsUpdate=true
  }
 }
 const bounce=spring(),lag=spring(),dangling=spring(),brush=spring()
 let elapsed=0,prevTurn=0
 const limited=i===15||i===16||i===17
 const cape=i===5,fly=i===7,seated=seatedModels.has(i)
 function pose(p={},dt=1/60){
  elapsed+=dt
  const {nod=0,turn=0,lean=0,wing=0,kick=0,lift=0,arms=0,wave=0,tail=0,meet=0,
    ear:swing=0,blink=0,hat=0,sway=0,reach=0,y:height=0,roll=0}=p
  const headRoom=i===17?.33:i===18?.54:i===5?.72:1
  const rotation=clamp((turn-prevTurn)/max(.009,dt),-3,3);prevTurn=turn
  const liftLag=bounce(.65*swing-.31*nod+height*.54,dt,21,.61)
  const drift=lag(-.42*lean-.19*turn-.031*rotation,dt,14,.67)
  const hang=dangling(-.36*roll-.26*lean-.1*turn-.019*rotation,dt,10.3,.53)
  const wag=brush(tail*.67+.23*lean,dt,17,.64)
  bones[0].rotation.set(0,.04*turn,-.16*lean)
  bones[1].rotation.set(.31*nod,-.045*sway,.71*lean)
  bones[2].rotation.set(clamp(nod,-.29,.31)*headRoom,clamp(turn,-.38,.38)*headRoom,.51*lean*headRoom,'YXZ')
  for(let j=0;j<2;j++){
   const dir=j?1:-1
   const hi=dir>0?wave:0
   const meetArm=dir*meet>0?abs(meet):0
   const lim=limited?.15:cape?.62:1
   const swingArm=clamp((.76*lift-.42*kick*dir+sway*dir*.62+.59*meetArm)*lim,-.74,1.36)
   const outward=clamp((arms*.76+hi*.81+.52*meetArm)*lim,-.18,1.56)
   bones[3+j].rotation.set(-swingArm,dir*(.18*lift-.59*reach)*lim,dir*outward,'ZXY')
   bones[5+j].rotation.set(-dir*kick*(seated?.27:.61)-.104*lift,dir*(seated?.04:.06)*abs(kick),dir*.05*abs(kick))
   bones[7+j].rotation.set(.35*liftLag,dir*drift*.36,dir*clamp(liftLag+.35*swing,-.228,.228)+drift*.76)
   bones[10+j].rotation.set(0,dir*wing*.235,dir*(fly?.14*wing:0))
  }
  bones[9].rotation.set(.07*sin(elapsed*4)*abs(tail),i===53?.38*wag:wag,i===53?.78*wag:.14*wag)
  const rest=playing?(loops.length?-.827:-.98):0
  bones[12].rotation.set(rest+clamp(-.34*nod,-.115,.115),.034*turn,clamp(hang,-.189,.189))
  bones[13].scale.y=1-.954*clamp(blink)
  bones[14].rotation.set(.24*hat,0,.066*drift)
  bones[14].position.y=absolutes[14].y-neck+.035*hat
  bones[0].updateMatrixWorld(true)
 }
 const active={pose,stage,bones,skeleton,parts:parts.length,mouth(){
  // Transform the lip anchor through the actual neck joint, keeping treats
  // attached to the moving face even when a hood changes the overall fit.
  const q=new T.Vector3(0,lip,depth+.012)
  q.applyMatrix4(skeleton.boneInverses[2]).applyMatrix4(bones[2].matrixWorld)
  return q.multiplyScalar(mscale*model.children[0].scale.x).add(model.children[0].position)
 },dispose(){skeleton.dispose()}}
 pose({},0)
 return active
}
export function rigPendant(model){
 let rig=registry.get(model)
 if(!rig){rig=bindRig(model);registry.set(model,rig)}
 return rig
}
export function releaseRig(model){
 registry.get(model)?.dispose()
 registry.delete(model)
}
export function poseHeld(model,t,dt,dx=0,drift=0,reduce=false){
 const rig=rigPendant(model)
 if(reduce){rig.pose({},dt);return}
 const index=model.userData.popEntry.index
 const phase=t+index*.193
 const style=index%5,speed=.95+.059*(index%6),time=t*speed
 const greeting=clamp(time*4)*clamp((2.48-time)*1.68)
 const period=(time+.43*style)%(7.72+style*.61)
 const curious=clamp((period-4.5)*2.46)*clamp((6.23-period)*1.87)
 const wave=greeting+.52*curious,bob=sin(time*7.05)
 const eye=max(0,1-abs((phase+1.2)%3.55-.111)/.105)
 const kick=(style===0?.52:.216)*wave*bob
 rig.pose({
  nod:.048*sin(phase*2.61)+drift*.12+.128*wave*bob+.087*curious,
  turn:.08*sin(phase*1.45)+dx*.136+.148*wave*sin(time*3.14)+.14*curious,
  lean:.031*sin(phase*2.1)-dx*.062+.128*wave*sin(time*3.77),
  lift:.047+.035*sin(phase*3)+wave*(style===2?.621:.269),
  arms:.038+.036*sin(phase*3.2)+wave*(style===1?.397:.118),
  wave:wave*(.629+.28*sin(time*11.7)),kick,
  reach:.267*curious,hat:.197*wave*abs(bob),
  tail:(.202+wave*.49)*sin(phase*4.23),
  ear:.04*sin(phase*4.13)-drift*.056+.118*wave*bob,
  blink:max(eye,style===4?clamp(1-abs(time-.39)/.128):0),
  wing:.089+.084*sin(phase*2.56)+wave*(.33+.282*sin(time*9))
 },dt)

}
