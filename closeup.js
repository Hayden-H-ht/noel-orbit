import {checkAbort} from './unpack.js'
import {automatic,readMesh,embedded} from './model-bytes.js'
import high from './cabin-detail.json' with { type:'json' }
import {blueCap,blueFlower} from './outfit.js'
import * as T from 'three'
import {portraitGLTF,warmDecoder} from './decoder-client.js'
import {stagePortrait} from './upload.js'
import {portraitFaces} from './loom.js'
import {surfaceLight} from './portrait-light.js'
import {bindWind} from './wind-rig.js'
import {clone} from 'three/addons/utils/SkeletonUtils.js'

// Only decode models actually being examined. A slot retains the small model while loading,
// so fast selection changes, loss of WebGL or an older phone do not make a toy disappear.
const maxResident=matchMedia('(pointer:coarse)').matches?1:3
const store=new Map(),slots=new Set()
let enabled=false,tick=0
export const hasDetail=()=>automatic||!!document.getElementById('sc-0')
export function chooseDetail(q){
 const allow=automatic||(q==='ultra'&&hasDetail())
 if(allow===enabled)return
 enabled=allow
 for(const slot of slots)slot.sync()
 trim()
}
function trim(){
 // Switching figures can leave several full meshes downloading/decoding
 // at once. Keep shared requests and completed LRU entries only.
 for(const b of store.values()){
  if(!b.refs&&!b.model){
   store.delete(b.id)
   b.controller.abort()
  }
 }
 const free=[...store.values()].filter(b=>!b.refs&&b.model).sort((a,b)=>a.recent-b.recent)
 while(free.length&&(!enabled||store.size>maxResident)){
  const b=free.shift()
  store.delete(b.id)
  dispose(b.model)
 }
}
function dispose(model){
  const released=new Set()
  model.traverse(o=>{
   if(!o.isMesh)return
   released.add(o.geometry);released.add(o.material)
   if(o.skeleton)released.add(o.skeleton)
   for(const tex of Object.values(o.material))if(tex?.isTexture)released.add(tex)
  })
  for(const part of released){part.dispose();if(part.image?.close)part.image.close()}
}
function decode(id,flower=blueFlower()){
 if(id===0&&flower)id=24
 if(id===15&&blueCap())id=23
 const src=document.getElementById('sc-'+id)
 const asset=automatic?high[id]:null
 if(!src&&!asset)return
 let entry=store.get(id)
 if(!entry){
  const controller=new AbortController(),{signal}=controller
  entry={id,refs:0,model:null,controller}
  store.set(id,entry)
  entry.ready=Promise.resolve().then(async()=>{
   warmDecoder()
   const bytes=src?embedded(src):await readMesh(asset,'crew-'+String(id).padStart(2,'0'),signal,f=>{entry.progress=f},'force-cache',true)
   checkAbort(signal)
   entry.progress=.986
   const {scene}=await portraitGLTF(bytes,{cabin:id,triangles:high[id].triangles},signal)
   entry.progress=.993
   if(signal.aborted){
    dispose(scene)
    return null
   }
   if(asset){
    let count=0
    scene.traverse(o=>{if(o.isMesh)count+=(o.geometry.index?.count||o.geometry.attributes.position.count)/3})
    if(count!==portraitFaces)throw Error('高清网格面数校验未通过 '+id)
   }
   const swatches=new Map(),pile=new Map()
   scene.traverse(o=>{
    if(!o.isMesh)return
    const m=o.material,tip=o.geometry.userData.cutPile
    const inks=tip?pile:swatches
    // Render opaque fabric before the dense closed tufts, so hidden
    // fragments fail the early depth test on mobile as well as desktop.
    if(tip)o.renderOrder=1
    if(!inks.has(m)){
     const gold=m.metalness>.32,eye=m.name.includes('眼睛'),gloss=m.roughness<.34
     const next=new T.MeshPhongMaterial({name:m.name,map:m.map,side:tip?T.FrontSide:T.DoubleSide,
      color:m.color,specular:gold?0xdbbd91:gloss?0x554249:0x13100f,
      shininess:gold?52:gloss?92:17,emissive:m.color,emissiveMap:m.map,
      emissiveIntensity:m.name.includes('星光')?.84:gold?.08:eye?.21:.16})
     if(m.map)m.map.anisotropy=6
     inks.set(m,surfaceLight(next,m,false,id>=16&&id<=22?"wind":id<=24?"crew":"still"))
    }
    o.material=inks.get(m);o.frustumCulled=false
    if(o.isSkinnedMesh&&o.material.customProgramCacheKey().endsWith('-crew'))o.geometry.orbitSingleBone=true
   })
   try{await stagePortrait(scene,signal);checkAbort(signal)}
   catch(e){dispose(scene);throw e}
   entry.progress=1
   entry.model=scene;trim()
   return scene
  }).catch(e=>{
   if(!signal.aborted)console.warn('无法加载细节模型，保留实时网格',id,e)
   if(store.get(id)===entry)store.delete(id)
   return null
  })
 }
 entry.refs++;entry.recent=++tick
 return entry
}
// Hold the requested portrait while its small pose rig is still
// arriving. There is only one request, shared with the live detail slot.
export function reserveDetail(id){
 let entry=enabled?decode(id):null
 return ()=>{
  if(!entry)return
  entry.refs--;entry=null;trim()
 }
}
export async function prepareDetail(id){
 if(!enabled)return
 const entry=decode(id)
 if(!entry)return
 await entry.ready;entry.refs--;trim()
}
// One independent pose per original skin per actor. Object3D.clone
// copies transforms, geometry and materials and still references the
// source skeleton. Reconnect that skeleton to the actor's cloned bones
// once, even when dozens of fabrics share it.
function clonePortrait(source){
 const result=source.clone(),bones=new Map(),bindings=new Map()
 function collect(a,b){
  if(a.isBone)bones.set(a,b)
  for(let i=0;i<a.children.length;i++)collect(a.children[i],b.children[i])
 }
 collect(source,result)
 let valid=true
 result.traverse(o=>{
  if(!o.isSkinnedMesh||!valid)return
  const skin=o.skeleton
  if(!bindings.has(skin)){
   const joints=skin.bones.map(b=>bones.get(b))
   if(joints.includes(undefined)){valid=false;return}
   bindings.set(skin,new T.Skeleton(joints,skin.boneInverses))
  }
  o.bind(bindings.get(skin),o.bindMatrix)
 })
 return valid?result:clone(source)
}
export function detailSlot(container,id,rig){
 const base=container.children[0]
 let entry=null,copy=null,maps=null,revision=0
 function release(){
  revision++
  if(copy){
   copy.removeFromParent()
   const skeletons=new Set()
   copy.traverse(o=>{if(o.skeleton)skeletons.add(o.skeleton)})
   for(const s of skeletons)s.dispose()
   copy=null;maps=null
  }
  base.visible=true
  if(entry){entry.refs--;entry=null;trim()}
 }
 function pose(){
  if(!maps||!rig)return
  for(const [dst,src] of maps){
   dst.position.copy(src.position);dst.quaternion.copy(src.quaternion);dst.scale.copy(src.scale)
  }
 }
 function sync(){
  if(!enabled){release();return}
  if(entry)return
  const token=++revision
  entry=decode(id,!!container.userData.flower)
  entry?.ready.then(ready=>{
   if(token!==revision||!enabled)return
   if(!ready){release();return}
   const mesh=clonePortrait(ready)
   if(rig&&id>=16&&id<=22)bindWind(mesh,id)
   const pairs=[]
   mesh.traverse(o=>{
    if(o.isSkinnedMesh){
     o.frustumCulled=false
     o.boundingSphere=o.geometry.boundingSphere.clone()
    }
    if(o.userData.windLoop)o.visible=container.userData.loopVisible!==false
    if(o.isMesh)o.raycast=()=>{} // Use the small pick mesh, even on a fresh clone.
    if(!o.isBone||!rig)return
    const idx=/^SC(\d+)/.exec(o.name)?.[1]
    const bone=rig.bones[Number(idx)]
    if(bone)pairs.push([o,bone])
   })
   if(rig&&pairs.length!==rig.bones.length){console.warn('保留标准骨架',id,pairs.length);return}
   mesh.scale.copy(base.scale);mesh.position.copy(base.position)
   mesh.name='Portrait / '+id;mesh.userData.fine=true
   copy=mesh;maps=pairs
   container.add(mesh);base.visible=false;pose()
  })
 }
 const slot={pose,sync,get loading(){return !!entry&&!copy},get progress(){return entry?.progress||0},get ready(){return !!copy},dispose(){slots.delete(slot);release()}}
 slots.add(slot);sync()
 return slot
}

