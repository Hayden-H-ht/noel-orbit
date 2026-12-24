import * as T from 'three'
import {crew,figure,shortLabels,prepareFigure} from './figures.js'
import {firstWind,hiddenId} from './wind.js'
import {bindWind} from './wind-rig.js'
import {rigCrew} from './joints.js'
import {clothSheen} from './crew-models.js'
import {blueCap,blueFlower} from './outfit.js'
import {prepareShaders,stagePortrait} from './upload.js'
import {detailSlot,reserveDetail} from './closeup.js'
import {hingedGift,parcelMotion,resetParcel} from './parcel.js'
import sheet from './crew.webp'

export function cabinEntry(id){
 const wind=id>=firstWind
 return {legacyId:id,wind,star:!wind,series:wind?'风止之处':'星愿小队',
  id:(wind?'08-':'09-')+String(id+1-(wind?firstWind:0)).padStart(2,'0'),
  cn:wind?crew[id][0]:shortLabels[id]||'胖宝 · JJ',en:wind?crew[id][1]:crew[id][0],
  type:hiddenId(id)?2:1}
}
let atlas
async function decodeSheet(){
 // Fetch bytes once. HTMLImageElement.decode() can still trigger a full
 // image readback on the next canvas draw during a tear.
 if(globalThis.fetch&&globalThis.createImageBitmap){
  try{
   const response=await fetch(sheet)
   if(response.ok)return await createImageBitmap(await response.blob())
  }catch{}
 }
 const image=new Image()
 image.src=sheet
 await image.decode()
 return image
}
export async function starPhoto(id){
 const src=await (atlas??=decodeSheet().catch(e=>{atlas=null;throw e}))
 const w=src.width/4,h=src.height/6,x=id%4*w,y=Math.floor(id/4)*h
 if(globalThis.createImageBitmap){
  try{return await createImageBitmap(src,x,y,w,h)}catch{}
 }
 const img=document.createElement('canvas')
 img.width=w;img.height=h
 img.getContext('2d').drawImage(src,x,y,w,h,0,0,w,h)
 return img
}
export function cabinCard(entry,photo){
 const {id,legacyId,wind,series,cn,en,type}=entry
 return {key:'crew-'+legacyId,legacyId,series,number:id.slice(-2),name:cn,en,wind,photo,
  rare:type===2,category:type===2?'隐藏款':'常规款',note:wind?'风止之处 · 异形角色卡':'星愿小队 · 节日收藏卡'}
}
// Link the rigged paper-box preview variants while boarding. This
// requests no figure files. The cloth meshes and UVs come from the box.
export function primeCabinPaint(){
 const sample=new T.Group(),geometry=new T.BufferGeometry(),map=new T.Texture()
 map.colorSpace=T.SRGBColorSpace
 for(const [skin,vertexColors,print,sheen]of [[1,1,0,1],[1,1,0,0],[1,0,1,0],[0,0,1,0],[0,0,0,0]]){
  const material=new T.MeshPhongMaterial({vertexColors:!!vertexColors,side:T.DoubleSide,
   map:print?map:null,emissiveMap:print?map:null})
  if(sheen)material.onBeforeCompile=clothSheen
  sample.add(skin?new T.SkinnedMesh(geometry,material):new T.Mesh(geometry,material))
 }
 prepareShaders(sample)
 geometry.dispose();map.dispose()
 for(const item of sample.children)item.material.dispose()
}
let staged
function buildRig(id){
 const model=figure(id)
 return {model,rig:id<firstWind?rigCrew(model,id):bindWind(model.children[0],id)}
}
const edition=id=>id===0?blueFlower():id===15?blueCap():false
export function discardRig(){
 if(!staged)return
 staged.job.abort()
 staged.rig?.dispose()
 staged=null
}
export function warmRig(id){
 if(staged?.id===id&&staged.edition===edition(id))return
 discardRig()
 const entry=staged={id,edition:edition(id),job:new AbortController()}
 prepareFigure(id).then(()=>{
  if(staged!==entry||edition(id)!==entry.edition)return
  Object.assign(entry,buildRig(id))
  return stagePortrait(entry.model,entry.job.signal)
 }).catch(()=>{if(entry===staged)discardRig()})
}
export async function cabinModel(a,current){
 const id=a.entry.legacyId
 const preview=prepareFigure(id)
 const unpin=a.unpin=reserveDetail(id)
 let model,rig,detail
 try{
  await preview
  if(!current())return
  if(staged?.id===id&&staged.model&&staged.edition===edition(id)){
   model=staged.model;rig=staged.rig
   a.preview=staged.job
   staged=null
  }else{
   discardRig()
   // The original portrait is already downloading. Leave the first frame
   // for the lid and fingers if the visitor skipped the guided approach.
   await new Promise(resolve=>requestAnimationFrame(()=>setTimeout(resolve,0)))
   if(!current())return
   const built=buildRig(id)
   model=built.model;rig=built.rig
  }
  detail=detailSlot(model,id,rig)
 }finally{unpin();a.unpin=null}
 const height=model.userData.height||.663
 // The root above the authored rig is also the mounting point in the pouch.
 model.userData.height=height
 model.userData.width=.577
 model.userData.middle=height*.5-.278
 const rare=a.entry.type===2
 a.cabin={detail,model,rig,pose(time,dt,turn,nod,reduce){
  if(!rig)return
  const pulse=time%(8.1+.362*(id%6))
  const hi=Math.min(1,Math.max(0,(pulse-.09)*3.1))*Math.min(1,Math.max(0,((rare?2.57:1.95)-pulse)*2))*(time>pulse?.47:1)
  const beat=time*8.72+id*.48
  const blink=Math.max(0,1-Math.abs((time+id*.18)%3.7-.14)/.118)
  rig.pose(reduce?{}:{lean:.039*Math.cos(time*2.14)-turn*.079+.093*hi*Math.sin(beat*.55),nod:.043*Math.sin(time*2.47)+nod*.087+.115*hi*Math.sin(beat*.85),
   turn:.092*Math.sin(time*1.27)+turn*.12+.14*hi*Math.cos(beat*.318),lift:.091+.03*Math.sin(time*3)+.18*hi,arms:.055+.083*hi,
   ear:.047*Math.cos(time*3.61)+hi*.134*Math.sin(beat),blink,tail:.16*Math.sin(time*3.8),wing:.073*Math.cos(time*3.1)+hi*.364,
   wave:(1.31+.28*Math.sin(beat*1.32))*hi,kick:.416*hi*Math.sin(beat),hat:id===9?.79*hi*Math.abs(Math.cos(time*3.17)):0})
  detail.pose()
 },dispose(){detail.dispose();rig?.dispose();model.removeFromParent()}}
 return model
}
// Keep one reusable hinged copy per colour. The cabin continues to draw
// the batched version until the player actually touches the ribbon.
const parcels=[]
export function setGift(p){
 let gift=parcels[p.ink]
 if(!gift){
  const wrap=new T.Group()
  gift=parcels[p.ink]={wrap,s:1,...hingedGift(p.ink)}
  wrap.add(gift.carton)
 }
 resetParcel(gift)
 gift.wrap.visible=gift.carton.visible=true
 gift.carton.position.setScalar(0);gift.carton.scale.setScalar(1);gift.carton.rotation.set(0,0,0)
 p.gift=gift;p.wrap=gift.wrap;p.carton=gift.carton
}
export function giftRibbon(p,progress,side){
 const {bow}=p.gift
 bow.position.set(side*.292*progress,.021+.171*Math.sin(progress*1.7),.13*progress)
 bow.rotation.set(-.21*progress,.53*side*progress,-.46*side*progress)
 bow.scale.set(1+.34*progress,1-.32*progress,1-.31*progress)
}
export function liftGift(p,time,side){
 const gift=p.gift
 parcelMotion(gift,Math.min(.69,time))
 const loose=Math.max(0,1-time/.38)
 giftRibbon(p,1,side)
 gift.bow.scale.multiplyScalar(loose*loose)
 gift.bow.rotation.z+=side*time
 gift.bow.position.x+=side*time
 // A folded star box remains beside its contents after the bow comes off.
 if(time>.68){
  const settle=Math.min(1,(time-.68)/.39)
  gift.inner.material.opacity*=1-settle
  gift.lid.visible=settle<.4
  gift.body.rotation.z=0
  for(const wall of gift.walls)wall.rotation.x=1.38-.95*settle
 }
}
export function restoreGift(p){
 p.wrap.removeFromParent()
 p.gift.lid.visible=true
 resetParcel(p.gift)
 p.gift=p.carton=p.wrap=null
 p.popOpening=null
}
