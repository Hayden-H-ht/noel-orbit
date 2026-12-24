import * as T from 'three'
import {PI,tau,smooth,clamp,group,box,mesh,plane,tube,ball,mat,v,texture} from './world.js'
import {printBag,makePattern} from './pouch-pattern.js'
import {fabricThread,fromBitmap} from './surface.js'
import {windShape} from './wind-print.js'
import {peelStrip} from './tear-strip.js'
import {packaging,boxPhoto} from './carton.js'
import {seriesOf,contentsOf} from './pop-catalog.js'

// The open sack, lining and gathered hem share the same cross-sections.
// A second shape key flattens only the empty cloth after the pendant rises.
const woven=new Map()
function print(index,cord,bitmap){
 const key=index+'-'+cord
 if(woven.has(key))return woven.get(key)
 const map=bitmap?new T.CanvasTexture(fromBitmap(bitmap)):
  texture(1536,748,(c,w,h)=>printBag(c,w,h,{index,cord,colours:packaging[index]}))
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=12
 const m=mat(0xffffff,{map,side:T.DoubleSide,specular:cord?0x141210:0x464548,shininess:cord?10:28,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.065})
 woven.set(key,m)
 return m
}
const clothCache=new Map()
const jobs=new Map()
function makeCloth(index,cord,patch=false){
 const k=patch?'woody':cord?'cotton':'sealed',job=k+index
 if(jobs.has(job))return jobs.get(job)
 const options={index,cord,patch,pins:packaging[0].pins,colours:packaging[index],build:!clothCache.has(k)}
 const pending=fabricThread(job,options).then(result=>{
  const {views,bitmap}=result||makePattern(options)
  if(!clothCache.has(k)){
   const g=new T.BufferGeometry()
   const attr=(i,size=3)=>new T.BufferAttribute(new Float32Array(views[i]),size)
   g.setIndex(new T.BufferAttribute(new Uint16Array(views[0]),1))
   g.setAttribute('uv',attr(1,2));g.setAttribute('position',attr(2));g.setAttribute('normal',attr(3))
   const half=(views.length-4)/2
   for(const [j,key] of ['position','normal'].entries())
    g.morphAttributes[key]=Array.from({length:half},(_,i)=>attr(4+j*half+i))
   g.boundingSphere=new T.Sphere(new T.Vector3(),.97)
   clothCache.set(k,g)
  }
  const finish=patch?boxPhoto(0):print(index,cord,bitmap)
  return [clothCache.get(k),finish]
 }).catch(e=>{jobs.delete(job);throw e})
 jobs.set(job,pending)
 return pending
}
export async function preparePouch(entry){
 const {cord}=contentsOf(entry),{index}=seriesOf(entry)
 return Promise.all([makeCloth(index,cord),...(cord&&index===0?[makeCloth(index,cord,true)]:[])])
}
const cordColors=[0x935832,0xf3d694,0xfbf0d9,0xe9e8ca,0xa9442a,0x7c4637,0xfffefa,0xe4d3ad,0xd7b068].map(x=>mat(x))
const neutral=mat(0xf3e8ce,{side:T.DoubleSide})
const littlePacket=mat(0xffffff,{map:texture(192,279,c=>{
 c.fillStyle='#faf8ec';c.fillRect(0,0,192,279)
 c.fillStyle='#91a49e'
 for(let i=0;i<=192;i+=5)for(const y of [0,260])c.fillRect(i,y,2,18)
 c.fillStyle='#185556';c.font='bold 23px Arial';c.textAlign='center'
 c.fillText('DO NOT EAT',96,92)
 c.font='23px "Microsoft YaHei"';c.fillText('请勿食用',96,138)
 c.font='15px "Microsoft YaHei"';c.fillText('防护小包',96,180)
})})
function straps(bag,index){
 const knots=[],m=cordColors[index],belt=group(bag,0,.387,0)
 for(const k of [-1,1]){
  const l=group(bag,k*.159,.391,0)
  const pts=[v(0,.009,0),v(k*.099,.045,.022),v(k*.209,.044,.078),v(k*.26,-.059,.086),v(k*.237,-.084,.076),v(k*.155,-.024,.061),v(0,-.011,.009)]
  tube(l,m,pts,.0082,false,36)
  tube(l,m,[v(k*.235,-.08,.08),v(k*.23,-.15,.095),v(k*.257,-.214,.131)],.009)
  ball(l,m,.018,k*.242,-.086,.085)
  knots.push(l)
 }
 const path=Array.from({length:65},(_,i)=>v(.176*Math.sin(tau*i/65),.006*Math.cos(tau*i/13),.106*Math.cos(tau*i/65)))
 tube(belt,m,path,.009,true,136)
 return {belt,knots}
}
// Every HIRONO card uses the same die. Keep the bevel and both sets
// of UVs, while each collected face (or personal photo) stays independent.
let die
function windDie(){
 if(die)return die
 const form=new T.Shape(Array.from({length:108},(_,i)=>{
  const [x,y]=windShape(tau*i/108)
  return new T.Vector2((x/720-.5)*.545,(.5-y/1000)*.721)
 }))
 const core=new T.ExtrudeGeometry(form,{depth:.013,bevelThickness:.0017,bevelSize:.0018,bevelSegments:2})
 const faces=[0,1].map(i=>{
  const geo=new T.ShapeGeometry(form),pos=geo.attributes.position,uv=geo.attributes.uv
  for(let j=0;j<pos.count;j++)uv.setXY(j,.5+(i?-1:1)*pos.getX(j)/.545,.5+pos.getY(j)/.721)
  return geo
 })
 return die={core,faces,edge:mat(0xbe8c54)}
}
export function packContents(entry,cloth){
 const {cord,sachet}=contentsOf(entry),{index}=seriesOf(entry)
 const bag=new T.Group(),card=new T.Group(),packet=new T.Group()
 bag.name=cord?'Drawstring pouch':'Sealed sleeve'
 packet.name='Protective packet'
 const fabric=group(bag),skins=cloth.map(([geo,ink])=>mesh(fabric,geo,ink))
 const hem=cord?straps(fabric,index):null
 const lip=group(fabric,0,.539,.018)
 const strip=cord?null:peelStrip(lip,{width:.854,height:.082,foil:true,
  ink:index===7?'#fff3d4':packaging[index].ink,paper:index===7?'#ae814b':packaging[index].paper})
 // The pendant is a real child of the pouch, behind its opaque inner wall.
 const cradle=group(bag,0,-.053,0)
 cradle.name='Pendant in bag'
 cradle.scale.setScalar(.872);cradle.visible=false
 let model
 function insert(figure){
  model=figure
  cradle.add(model)
  model.position.set(0,-model.userData.middle,0)
 }
 const cut=entry.wind?windDie():null
 if(cut)mesh(card,cut.core,cut.edge,0,0,-.0065)
 else box(card,neutral,.502,.696,.012,0,0,0,.005)
 const inks=[],faces=[]
 function printSide(canvas,i){
  if(faces[i]){
   const map=faces[i].material.map
   map.image=canvas;map.needsUpdate=true
   return faces[i]
  }
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const ink=mat(0xffffff,{map,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.15,specular:0x171512})
  if(cut){
   const geo=cut.faces[i]
   ink.side=i?T.BackSide:T.FrontSide
   mesh(card,geo,ink,0,0,i?-.0086:.0086)
  }else{
   const print=plane(card,ink,.498,.692,0,0,i?-.0069:.0069)
   if(i)print.rotation.y=PI
  }
  inks.push(ink)
  return faces[i]=card.children.at(-1)
 }
 function back(id,art){
  card.name='Collector card '+id
  return printSide(art,1)
 }
 if(sachet){
  box(packet,neutral,.17,.251,.034,0,0,0,.015)
  plane(packet,littlePacket,.162,.24,0,0,.018)
 }
 packet.visible=sachet
 function animate(open,flat,sign=1,separate=open,fall=0){
  const eased=smooth(open),used=smooth(flat)
  for(const skin of skins){
   const m=skin.morphTargetInfluences
   if(hem){
    m[0]=eased*(1-used);m[1]=used
   }else{
    for(let j=0;j<5;j++)m[sign>0?j:4-j]=smooth((open*1.53-.19*j)/.77)*(1-used)
    m[5]=used
   }
  }
  if(hem){
   hem.belt.scale.set(1+1.335*eased,1,1+1.94*eased)
   hem.belt.scale.z*=1-.82*used
   for(const l of hem.knots){
    const sign=Math.sign(l.position.x)
    l.position.x=sign*(.159+.242*eased+.056*Math.sin(PI*eased))
    l.position.y=.391-.042*eased-.086*used
    l.position.z=.039*Math.sin(PI*eased)-.021*used
    l.rotation.z=-sign*(.92*eased+.47*used)
    l.scale.setScalar(1-.29*eased)
   }
  }else{
   strip.set(separate,sign,fall)
   lip.position.y=.539+.006*separate
  }
  cradle.visible=!!model&&open>.135
  fabric.rotation.z=-sign*.039*Math.sin(eased*PI)
  fabric.scale.set(1+.025*Math.sin(eased*PI),1+.017*Math.sin(eased*PI),1)
 }
 function dispose(){
  if(model?.parent===cradle)model.removeFromParent()
  strip?.dispose()
  for(const m of inks){m.map.dispose();m.dispose()}
  for(const o of [bag,card,packet])o.removeFromParent()
  // Card core, packet bevels and cord tubes are per-opening allocations.
  for(const g of [bag,card,packet])g.traverse(o=>{
   if(o.isMesh&&(o.geometry.type==='RoundedBoxGeometry'||o.geometry.isTubeGeometry||o.geometry.type==='TubeGeometry'))o.geometry.dispose()
  })
 }
 animate(0,0)
 return {bag,card,packet,cradle,back,insert,get model(){return model},front:art=>printSide(art,0),animate,dispose}
}
