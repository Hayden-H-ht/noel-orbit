import {checkAbort} from './unpack.js'
import {automatic,readMesh,embedded} from './model-bytes.js'
import high from './cabin-detail.json' with { type:'json' }
import {blueCap,blueFlower} from './outfit.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {clone} from 'three/addons/utils/SkeletonUtils.js'

// Only decode models actually being examined. A slot retains the small model while loading,
// so fast selection changes, loss of WebGL or an older phone do not make a toy disappear.
const maxResident=matchMedia('(pointer:coarse)').matches?1:3
const store=new Map(),slots=new Set(),loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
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
   const bytes=src?embedded(src):await readMesh(asset,'crew-'+String(id).padStart(2,'0'),signal,null,'force-cache')
   checkAbort(signal)
   const {scene}=await loader.parseAsync(bytes,'')
   if(signal.aborted){
    dispose(scene)
    return null
   }
   if(asset){
    let count=0
    scene.traverse(o=>{if(o.isMesh)count+=(o.geometry.index?.count||o.geometry.attributes.position.count)/3})
    if(count!==asset.triangles)throw Error('高清网格面数校验未通过 '+id)
   }
   const swatches=new Map()
   scene.traverse(o=>{
    if(!o.isMesh)return
    const m=o.material
    if(!swatches.has(m)){
     const gold=m.metalness>.32,eye=m.name.includes('眼睛'),gloss=m.roughness<.34
     const next=new T.MeshPhongMaterial({name:m.name,map:m.map,side:T.DoubleSide,
      color:m.color,specular:gold?0xdbbd91:gloss?0x554249:0x13100f,
      shininess:gold?52:gloss?92:17,emissive:m.color,emissiveMap:m.map,
      emissiveIntensity:m.name.includes('星光')?.84:gold?.08:eye?.21:.16})
     if(m.map)m.map.anisotropy=6
     swatches.set(m,next)
    }
    o.material=swatches.get(m);o.frustumCulled=false
   })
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
export async function prepareDetail(id){
 if(!enabled)return
 const entry=decode(id)
 if(!entry)return
 await entry.ready;entry.refs--;trim()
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
   const mesh=clone(ready)
   const pairs=[]
   mesh.traverse(o=>{
    if(id>=25&&o.isMesh)o.raycast=()=>{} // Use the small pick mesh, even on a fresh clone.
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
 const slot={pose,sync,get ready(){return !!copy},dispose(){slots.delete(slot);release()}}
 slots.add(slot);sync()
 return slot
}

