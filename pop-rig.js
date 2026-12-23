// One real skin per held pendant. The same anatomical anchors are shared by
// both resolutions. Keep raw glTF child transforms and independent accessories.
import * as T from 'three'
import marks from './pop-joints.json' with {type:'json'}
const {max,min,abs,sin,cos}=Math
const clamp=(x,lo=0,hi=1)=>min(hi,max(lo,x))
const ramp=(lo,hi,v)=>{const x=clamp((v-lo)/(hi-lo));return x*x*(3-2*x)}
const registry=new WeakMap()
const rigid='torso',skull='head',arms='arm',legs='leg'
export function regionFor(i,tag){
 const name=tag.slice(2).trim(),n=parseInt(tag,10)
 if(n===90)return 'charm'
 if(n===91)return skull
 if(i===7&&n>=80)return n===81||n===82?'wing':rigid
 if(i===17&&n>=80)return rigid
 if(i===5&&n>=80)return n===83?'cape':skull
 if(/Eyes and expression|Glazed eyes|Inlaid eyes|Amber stars|Snow eyes|Eyelights|Star gaze|Sideways glance/.test(name))return 'eyes'
 if(/tail|Tail fins/.test(name))return 'tail'
 if(i===53&&n===32)return 'tail'
 if(/\b[Ee]ars\b|Pigtails|dog bone/.test(name))return 'ear'
 if(i===8&&n===16)return 'ear'
 if(i===9&&n===17)return 'antler'
 if(i===11&&n===3)return 'wand'
 if((i===1&&n===41)||(i===2&&n===45)||(i===24&&n===39)||(i===43&&n===23)||(i===46&&n===20))return 'hat'
 if(i===3&&n===41)return rigid
 if(i===15&&(n===20||n===21))return rigid
 if(i===17)return n>=10&&n!==15?skull:rigid
 if(i===14&&n===18)return rigid
 if((i===20&&n===27)||i===22&&n===27||i===23&&n>=25||i===24&&n===32||i===19&&[22,23].includes(n)||i===21&&[21,26].includes(n))return rigid
 if(i>=40&&i<=46&&n>=23&&n<30)return rigid
 if(i>=47&&[25,26,27,29,36].includes(n))return rigid
 if(i>=47&&n===28)return legs
 if(i>=26&&i<=32&&n===3)return arms
 if(n>=10)return skull
 if(i===15&&n===2)return legs
 if(i===8&&n===4)return arms
 if(i===13&&n===2||i===21&&n===2)return 'mixed'
 if(i===25&&n===2)return arms
 if(i===18&&n===4)return arms
 if(i>=33&&i<=39&&[4,5].includes(n))return arms
 if(/Sleeves|sleeve|sleeves|Paws|paws|Mittens|Hug|White cuffs/.test(name))return i===3&&n===3?legs:arms
 if(/Shoes|Footwear|Slippers|Boots|boots|hem[s]$|feet|Feet|socks|Shoe embroidery|Trouser cuffs|hooves/.test(name))return legs
 if(i===2&&n===6)return legs
 if(i===12&&n===2)return 'mixed'
 if(n===1)return [2,4,5,9,11,19,24].includes(i)?'mixed':'pants'
 if(i===1&&n===4)return 'pants'
 return rigid
}
const nop=()=>{}
const roots=['hips','body','neck','arm.L','arm.R','foot.L','foot.R','ear.L','ear.R','tail','wing.L','wing.R','loop','eyes','hat']
const seatedModels=new Set([1,3,15,17,18,25,44])
function attachmentFrame(i,wide,y){
 if(i===1)return [.198,.727,0]
 if(i===3)return [.196,.762,0]
 if(i===8)return [.094,.773,0]
 if(i===9)return [.218,.667,0]
 if(i===15)return [.235,.748,.03]
 if(i===19)return [.18,.626,0]
 if(i===21)return [.239,.716,0]
 if(i===41)return [.158,.714,0]
 if(i>=47)return [.264,i===52?.709:.705,-.012]
 return [wide+.047,y+.355,0]
}
function fillWeights(geo,bind,kind,id,guide,ear){
 if(geo.getAttribute('skinWeight'))return
 const a=geo.attributes.position,count=a.count
 const index=new Uint8Array(4*count),weight=new Uint8Array(4*count)
 const [neck,wide,shoulder,hip]=guide
 const pinned={torso:1,head:2,eyes:13,charm:12,hat:14}
 const bone=pinned[kind]
 // Firm ornaments keep their silhouettes. Flexible joints cross-fade into the
 // adjoining surface over a short band, so pile follows its own cloth panel.
 if(bone!=null){
  for(let j=0;j<index.length;j+=4){index[j]=bone;weight[j]=255}
 }else{
  const m=bind.elements
  for(let j=0,l=0;j<count;j++,l+=4){
   const x=a.getX(j)*m[0]+m[12],y=a.getY(j)*m[5]+m[13],z=a.getZ(j)*m[10]+m[14]
   const side=x<0?0:1,span=abs(x)
   let k=1,another=1,t=1
   if(kind==='arm'||kind==='wand'){
    k=3+side
    t=kind==='wand'?1:ramp(wide-.087,wide+.038,span+max(0,shoulder-y)*.54)
   }else if(kind==='wing'){
    k=10+side;t=ramp(.067,.136,span)
   }else if(kind==='mixed'&&span>wide-.012&&y>hip*.63&&z>-.22){
    k=3+side
    t=ramp(wide-.012,wide+.084,span)*ramp(hip*.63,hip*1.1,y)
    if(id===9)t*=ramp(.125,.252,span)
   }else if(kind==='pants'||kind==='mixed'||kind==='leg'){
    k=5+side
    // Upper thighs share the pelvis while the boot and its embroidery stay rigid.
    another=0
    const near=ramp(hip-.042,hip+.067,y)
    if(kind==='leg')t=1
    else if(y>hip+.011){k=1;t=near}
    else t=(1-near)*ramp(.004,.05,span)
   }else if(kind==='ear'||kind==='antler'){
    k=7+side;another=2
    t=kind==='antler'?.3:ramp(.009,.115,Math.hypot(abs(x)-ear[0],y-ear[1],z*.5))
    if(id===15&&span>.287)t=1
    if(id>=47)t*=ramp(.194,.297,span)
   }else if(kind==='tail'){
    k=9;another=0
    t=id===53?ramp(.26,.11,y):ramp(.085,.193,max(abs(z),span))
   }else if(kind==='cape'){
    k=2;t=ramp(.398,.557,y)
   }
   const v=Math.round(t*255)
   index[l]=k;index[l+1]=another
   weight[l]=v;weight[l+1]=255-v
  }
 }
 geo.setAttribute('skinIndex',new T.Uint8BufferAttribute(index,4))
 geo.setAttribute('skinWeight',new T.Uint8BufferAttribute(weight,4,true))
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
 const i=entry.index,guide=marks[entry.id].map(x=>x*.01)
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
 const parts=[]
 for(const child of root.children){
  const name=child.userData.name||child.name
  const region=regionFor(i,name)
  child.traverse(node=>{if(node.isMesh)parts.push([node,region])})
 }
 for(const [obj,region] of parts){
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
  obj.parent.add(skin);obj.removeFromParent()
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
  bones[12].rotation.set(clamp(-.34*nod,-.115,.115),.034*turn,clamp(hang,-.189,.189))
  bones[13].scale.y=1-.954*clamp(blink)
  bones[14].rotation.set(.24*hat,0,.066*drift)
  bones[14].position.y=absolutes[14].y-neck+.035*hat
  bones[0].updateMatrixWorld(true)
 }
 const active={pose,bones,skeleton,parts:parts.length,mouth(){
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
 const phase=t+model.userData.popEntry.index*.193
 const eye=max(0,1-abs((phase+1.2)%3.55-.111)/.105)
 rig.pose({nod:.031*sin(phase*2.61)+drift*.12,turn:.066*sin(phase*1.45)+dx*.136,
  lean:.019*sin(phase*2.1)-dx*.062,lift:.047+.035*sin(phase*3),arms:.026+.022*sin(phase*3.2),
  tail:.134*sin(phase*3.7),ear:.026*sin(phase*4.13)-drift*.056,blink:eye,wing:.089+.084*sin(phase*2.56)},dt)
}
