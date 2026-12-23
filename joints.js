import {anchors} from './rig-data.js'
import * as T from 'three'

// Rigid joints for the sewn pieces. The packed mesh keeps the original Blender part names.
// The passive scene still uses shared ordinary meshes. Only the players on the hand stage need bones.
const S=.000196
const torso=new Set(['Buckle webbing','Buckle','Bracket','Canister','Chest','Cloisonné','Collar','Crossbar','Edge','Flap','Flight jacket','Frame','Harness','Harness seam','Topstitch','Inset','Label rim','Label star','Latch pin','Latch','Medallion','Nameplate','Pack handle','Pocket','Satchel','Serial','Star scout','Stud','Underedge','Display','Piano strap','Piano trim','Piano','Rivet','Synth star','Ebony'])
const legs=new Set(['Sole','Boot','Foot','Midsole','Pad','Rand','Toe','Tread'])
const eyes=new Set(['Catchlight','Caustic','Eye shadow','Iris','Lash','Lid','Socket','Star catchlight'])
const ear=new Set(['Ear','Ear welt','Ear fold','Pink velvet','Prick ear','Cup','Inner ear','Gill','Gill tip','Filament','Bubbles','Fin','Fin edge','Flipper','Flipper edge','Tassel','Tassel lining'])
const misc=new Set(['Tail','Tail fin','Tail spur','Tail quill','Fluke','Fluke lining'])
const crown=new Set(['Citrus','Sprig','Vein','Star planet','Satellite','Saturn'])
const wings=new Set(['Wing','Primary','Covert','Lesser covert'])
export function jointFor(obj,id){
 for(const o of [obj,obj.parent]){
  const m=/^J(\d\d)/.exec(o?.userData?.name||o?.name||'')
  if(m)return Number(m[1])
 }
 const tag=obj.parent.userData.name||obj.parent.name||obj.userData.name||obj.name
 const name=tag.split('|')[0].replaceAll('_',' ').trim()
 if(!obj.geometry.boundingBox)obj.geometry.computeBoundingBox()
 const p=obj.geometry.boundingBox.getCenter(new T.Vector3()).applyMatrix4(obj.matrixWorld).divideScalar(S)
 const side=p.x>0?1:0
 if(eyes.has(name))return 7+side
 if(legs.has(name))return 9+side
 if(torso.has(name))return name==='Stud'&&p.y>310?4+side:0
 if(name.startsWith('Fibre')){
  const kind=name.split('·')[1]?.trim().split(' ')[0]
  if(kind==='Ear'||kind==='Coral'||kind==='Cocoa'&&p.y>480)return -2
  if(kind==='Cotton'||kind==='Piping'&&id===6)return 6
  if(kind==='Mint'||kind==='Bark')return -3
  if(kind==='Satin')return -1
  return 1
 }
 if((id===3||id===6)&&['Bell','Rim','Hoop','Ear hoop','Slit','Notch'].includes(name))return 4+side
 if(name==='Mitten'||name==='Fingers'||name==='Thumb'||name==='Sleeve'||(name==='Rib'&&p.z>=0))return 2+side
 if(wings.has(name)||name==='Rib'&&p.z<0)return 11+side
 if(misc.has(name)||(name==='Pom'||name==='Tuft')&&p.y<200)return 6
 if(id===15&&name==='Ivory')return 14+Math.max(0,Math.min(7,Math.round(p.x/32+3.5)))
 if(crown.has(name)||name==='Leaf'&&id===9)return 13
 if(ear.has(name)||id===0&&['Berry','Seed','Leaves'].includes(name)||id===8&&name==='Pearl'||(id===1||id===6)&&name==='Tuft'&&p.y>520)return 4+side
 if(name==='Star'&&p.y<250)return 0
 return 1
}
export function fibreFor(p,kind){
 if(kind===-2)return p.x>0?5:4
 if(kind===-3)return p.y>S*176?p.x>0?12:11:6
 if(Math.abs(p.x)>S*141&&p.z>S*-49)return p.x>0?3:2
 if(p.y<116*S)return p.x>0?10:9
 return 0
}

function xyz(x,y,z){return new T.Vector3(x*S,y*S,z*S)}
export function rigCrew(model,id){
 const paint=model.children[0]
 const bones=[]
 const bone=(label,x=0,y=0,z=0,parent=-1)=>{
  const b=new T.Bone()
  b.name=label;b.position.copy(xyz(x,y,z))
  if(parent>=0){b.position.sub(bones[parent].position);bones[parent].add(b)}
  bones.push(b)
 }
 // The head pivots above the neck seal, the ears and eyes are children of the head.
 const a=anchors[id]
 bone('Suit')
 const pair=(label,[x,y,z],parent=0)=>{for(const s of [-1,1])bone(label+' '+s,x*s,y,z,parent)}
 bone('Head',...a.head,0)
 pair('Arm',a.arm)
 const earPivots=id===0&&model.userData.flower?a.flowerEar:a.asymEar
 if(earPivots)earPivots.forEach((q,i)=>bone('Ear '+(i?1:-1),...q,1));else pair('Ear',a.ear,1)
 bone('Tail',...a.tail,0)
 if(a.asymEye)a.asymEye.forEach((q,i)=>bone('Eye '+(i?1:-1),...q,1));else pair('Eye',a.eye,1)
 pair('Foot',a.foot)
 pair('Wing',a.wing||[75,180,-79])
 bone('Hat',...a.hat,1)
 if(id<15){
  if(a.asymEye)a.asymEye.forEach((q,i)=>bone('Lid '+(i?1:-1),...q,1))
  else pair('Lid',a.eye,1)
 }
 for(let j=(id<15?2:0);j<8;j++)bone('Key '+(j+1),(j-3.5)*32,174,179,0)
 bones[0].updateMatrixWorld(true)
 const skeleton=new T.Skeleton(bones)
 paint.add(bones[0])
 for(const o of [...paint.children]){
  if(!o.isMesh)continue
  const sk=new T.SkinnedMesh(o.geometry,o.material);sk.name=o.name
  sk.frustumCulled=false;sk.bind(skeleton,new T.Matrix4())
  if(o.geometry.boundingSphere)sk.boundingSphere=o.geometry.boundingSphere.clone()
  else sk.boundingSphere=new T.Sphere(new T.Vector3(0,.074,0),.194)
  paint.add(sk);o.removeFromParent()
 }
 const def=bones.map(b=>b.position.clone())
 const pose=({nod=0,lean=0,turn=0,arms=0,wave=0,lift=0,meet=0,kick=0,ear=0,blink=0,tail=0,wing=0,hat=0,key=-1,press=0}={})=>{
  // One-piece bodies keep the face and bonnet fixed together. Limit movement
  // against the carousel pole, monocle, high scarf and the sprouting wings.
  const swivel=[.66,.88,.88,.34,.71,.71,.9,.86,.9,0,.45,.16,.5,0,.59,1][id]??1
  bones[1].rotation.set(nod*swivel,turn*swivel,lean*swivel,'YXZ')
  if(id===3||id===4||id===12){arms*=.48;wave*=.48;lift*=.42;kick*=.6;meet*=.55}
  if(id===10){wing*=.61;lift*=.74;meet*=.72}
  if(id===11){ear*=.43;hat=0}
  if(id===12)wing*=.21
  if(id===13){ear=0;hat=0}
  if(id===14){lift*=.5;arms*=.84;wave*=.78;meet*=.81}
  if(id===0){
   // The seated bonnet hangs closer to the shoulders than the standing toys.
   // Keep each paw below the rim and damp the shorter, folded ear.
   ear*=model.userData.flower?.56:.87
   lift*=.55;arms*=.80;meet*=.62;wave*=.61;kick*=.68
  }
  for(let i=0;i<2;i++){
   const s=i?1:-1
   bones[2+i].rotation.set(-lift+(i?0:.17*wave),s*lift*.2,s*(arms+(i?wave:0)+(i===Number(meet>0)?Math.abs(meet):0)),'ZXY')
   const flap=id===0&&!i?.87*ear:ear
   bones[4+i].rotation.set(flap*.44,flap*.11*s,-s*flap)
   // Compress the depth of the glazed eye too. Keep the closed eyelid flush with the curved face.
   const lid=bones[7+i],flat=blink*blink
   if(id===15){
    lid.scale.set(1-.076*flat,1-.935*blink,1-.818*flat)
    lid.rotation.set(-.35*flat,.225*s*flat,-.015*s*blink,'YXZ')
   }else{
    // Retract the glossy eyeball and let a curved, fitted lid appear as it closes.
    const u=Math.min(1,Math.max(0,(blink-.4)/.46)),shut=u*u*(3-2*u)
    lid.position.copy(def[7+i])
    lid.position.z-=S*(id===5?58:35)*shut
    lid.scale.set(1-.44*flat,1-.971*blink,1-.8*flat)
    lid.rotation.set(-.019*flat,.12*s*flat,-.016*s*blink,'YXZ')
    const wink=bones[14+i],open=1-shut
    wink.position.copy(def[14+i]);wink.position.z+=S*11.1*(1-open*open)
   }
   bones[9+i].rotation.set(kick*s*.41,0,s*kick*.18)
   bones[11+i].rotation.set(-wing*.35,s*wing*.66,s*wing)
  }
  bones[6].rotation.set(.06*tail,tail,.28*tail)
  bones[13].position.copy(def[13]);bones[13].position.y+=hat*S*(id===9?70:21)
  bones[13].rotation.set(0,hat*.26,hat*.16)
  if(id===15)for(let j=0;j<8;j++){
   bones[14+j].position.z=def[14+j].z-(j===key?6.1*press*S:0)
   bones[14+j].rotation.x=j===key?.085*press:0
  }
 }
 return {pose,bones,dispose(){skeleton.dispose()}}
}

