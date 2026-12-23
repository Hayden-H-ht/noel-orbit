import {checkAbort} from './unpack.js'
import * as T from 'three'
import {warmDecoder,portraitGLTF} from './decoder-client.js'
import {stagePortrait} from './upload.js'
import {portraitFaces} from './loom.js'
import {surfaceLight} from './portrait-light.js'
import {pictures,inline} from 'noel:assets'
import {unzip,readMesh} from './model-bytes.js'
import {seriesOf,contentsOf} from './pop-catalog.js'
export * from './pop-catalog.js'

export const boxPicture=index=>pictures['packaging/0'+(index+1)+'.jpg']
export const thumbnail=entry=>pictures[entry.preview]
const pics=new Map()
export async function portrait(entry){
 const key=entry.id
 if(!pics.has(key)){
  const img=new Image()
  img.src=thumbnail(entry)
  pics.set(key,img.decode().then(()=>img).catch(e=>{pics.delete(key);throw e}))
 }
 return pics.get(key)
}
export function cardData(entry,photo){
 const group=seriesOf(entry),contents=contentsOf(entry)
 return {key:'pm-'+entry.id,series:entry.series,number:entry.id,name:entry.cn,en:entry.en,
   color:'#'+new T.Color(group.color).getHexString(),accent:'#'+new T.Color(group.accent).getHexString(),
   rare:entry.type===2,photo,category:entry.type===2?'隐藏款':'常规款',
   note:contents.pouch+' · '+(contents.parts||'挂件与角色卡')+(contents.sachet?' · 防护小包':'')}
}

const cache=new Map()
async function source(entry,high,local,signal,progress){
 const item=entry[high?'detail':'scene']
 const raw=!high&&inline[entry.id]
 if(raw)return raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength)
 if(local)return unzip(await local.arrayBuffer())
 if(high)warmDecoder()
 return readMesh(item,entry.id,signal,progress,'force-cache',high)
}
function clothOf(src,high){
 const metal=src.metalness>.35,eye=src.roughness<.29
 const gloss=metal?0x999085:eye?0x6d645d:0x161210
 const m=new T.MeshPhongMaterial({name:src.name,vertexColors:true,shininess:metal?58:eye?94:12,
  specular:gloss,transparent:src.transparent,opacity:src.opacity,depthWrite:!src.transparent})
 // A small amount of diffuse fill in the cabin's shadow. Keep vertex paint intact.
 m.onBeforeCompile=shader=>{
  // These rigs have exactly one or two non-zero weights, verified by
  // check-collection. Avoid fetching two unused bone matrices per vertex.
  // Zero-weight lanes keep their original buffer layout for the CPU rig.
  shader.vertexShader=shader.vertexShader
   .replace('#include <skinbase_vertex>', `
    #ifdef USE_SKINNING
     mat4 pendantBone=getBoneMatrix(skinIndex.x);
     if(skinWeight.y>0.0){
      pendantBone=skinWeight.x*pendantBone+skinWeight.y*getBoneMatrix(skinIndex.y);
     }
    #endif
   `)
   .replace('#include <skinnormal_vertex>', `
    #ifdef USE_SKINNING
     objectNormal=mat3(bindMatrixInverse)*(mat3(pendantBone)*(mat3(bindMatrix)*objectNormal));
    #endif
   `)
   .replace('#include <skinning_vertex>', `
    #ifdef USE_SKINNING
     transformed=(bindMatrixInverse*(pendantBone*(bindMatrix*vec4(transformed,1.0)))).xyz;
    #endif
   `)
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',
   'outgoingLight += 0.105 * diffuseColor.rgb;\n#include <opaque_fragment>')
 }
 return surfaceLight(m,src,true,high?'pendant':'still')
}
function prepare(scene,entry,high){
 let triangles=0,found=false
 const mats=new Map()
 scene.traverse(o=>{
  const a=o.userData
  if(a.catalogIndex===entry.index&&a.variant===entry.cn)found=true
  if(!o.isMesh)return
  triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3
  if(!mats.has(o.material))mats.set(o.material,clothOf(o.material,high))
  o.material=mats.get(o.material)
  if(o.geometry.userData.cutPile)o.renderOrder=1
  o.castShadow=!high;o.receiveShadow=!high
 })
 if(!found||triangles!==(high?portraitFaces:entry.scene.triangles)){
  disposeModel(scene);throw Error('款号或面数不匹配 '+entry.id)
 }
 const model=new T.Group()
 model.add(scene)
 model.userData={popEntry:entry,triangles,high}
 model.name=entry.id+' '+entry.cn
 fitModel(model)
 return model
}
function markFastHit(model){
 // Detailed strips of nap and individual fibre tips must not run millions of
 // CPU ray tests per mouse move. The small body proxy still follows rotation.
 model.traverse(o=>{if(o.isMesh)o.raycast=()=>{}})
 const hit=new T.Mesh(proxy,clear)
 hit.position.y=.048
 hit.scale.set(.94,.98,.94)
 hit.name='Pick volume';hit.userData.proxy=true
 hit.visible=true
 model.add(hit)
 return model
}
const proxy=new T.SphereGeometry(.327,12,10)
const clear=new T.MeshBasicMaterial({visible:false})
export function fitModel(model){
 const scene=model.children[0]
 scene.position.setScalar(0);scene.scale.setScalar(1);scene.updateWorldMatrix(true,true)
 const bound=new T.Box3(),box=new T.Box3(),inv=new T.Matrix4().copy(model.matrixWorld).invert()
 // Frame the performer by the actual body once its loop is folded
 // behind the head. Long wrist straps no longer shrink one half of a pair.
 scene.traverseVisible(o=>{
  if(!o.isMesh||model.userData.playPose&&o.userData.motionRegion==='charm')return
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox()
  const mat=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld)
  bound.union(box.copy(o.geometry.boundingBox).applyMatrix4(mat))
 })
 if(bound.isEmpty())throw Error('模型尺寸不可用')
 const size=bound.getSize(new T.Vector3()),center=bound.getCenter(new T.Vector3())
 const scale=Math.min(.704/size.y,.602/size.x,.565/size.z)
 scene.scale.setScalar(scale)
 scene.position.copy(center).multiplyScalar(-scale)
 scene.position.y+=size.y*scale/2-.277
 model.userData.height=size.y*scale
 model.userData.width=size.x*scale
 model.userData.middle=size.y*scale/2-.277
}
async function decode(entry,high,local,signal,progress,preview=false){
 const bytes=await source(entry,high,local,signal,progress)
 const {scene}=await portraitGLTF(bytes,entry,signal,!high)
 if(signal?.aborted){disposeModel(scene);checkAbort(signal)}
 const model=prepare(scene,entry,high)
 if(high){
  progress?.(.993)
  try{await stagePortrait(model,signal);checkAbort(signal)}
  catch(e){disposeModel(model);throw e}
 }
 return model
}
export function prepareScene(entry,preview=false){
 let job=cache.get(entry.id)
 if(!job){
  job=decode(entry,false,null,null,null,preview).catch(error=>{if(cache.get(entry.id)===job)cache.delete(entry.id);throw error})
  cache.set(entry.id,job)
 }
 return job
}
// Only warm the small scene and card of the one box the visitor has
// navigated to. The full mesh always waits for an actual pickup.
export function warmScene(entry){
 warmDecoder()
 Promise.all([prepareScene(entry,true),portrait(entry)]).catch(()=>{})
}
export async function loadPopModel(entry){
 const clone=(await prepareScene(entry)).clone()
 clone.userData.popEntry=entry
 return markFastHit(clone)
}
export function clearModelCache(){
 for(const x of cache.values())x.then(disposeModel,()=>{})
 cache.clear()
}
export async function loadDetail(entry,local,signal,progress){
 return markFastHit(await decode(entry,true,local,signal,progress))
}
export function disposeModel(model){
 const geometries=new Set(),materials=new Set()
 model.traverse(o=>{
  if(!o.isMesh||o.userData.proxy)return
  geometries.add(o.geometry);materials.add(o.material)
 })
 for(const g of geometries)g.dispose()
 for(const m of materials)m.dispose()
}
// The rear prop is a separate sculpted object. Keep a transform above its
// quantized geometry, so storing it also works on the uncompressed master.
function preparePocket(root){
 const by=n=>root.children.find(x=>(x.userData.name||x.name).startsWith(n))
 if(root.children.some(o=>o.name==='Wreath hinge'))return
 const door=by('81'),tiny=by('82'),frame=by('80')
 if(!door||!tiny||!frame)return
 const inverse=new T.Matrix4()
 function localBounds(node){
  node.updateWorldMatrix(true,true);inverse.copy(root.matrixWorld).invert()
  const b=new T.Box3()
  node.traverse(o=>{
   if(!o.isMesh)return
   if(!o.geometry.boundingBox)o.geometry.computeBoundingBox()
   b.union(o.geometry.boundingBox.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld)))
  })
  return b
 }
 const d=localBounds(door),m=localBounds(tiny),f=localBounds(frame)
 const centre=d.getCenter(new T.Vector3()),old=m.getCenter(new T.Vector3())
 const pivot=new T.Group()
 pivot.name='Wreath hinge';pivot.position.set(d.max.x,centre.y,d.max.z)
 root.add(pivot);pivot.attach(door)
 const home=new T.Group()
 home.name='Santa pocket';home.position.copy(old)
 home.userData.from=old.toArray()
 const target=f.getCenter(new T.Vector3())
 // The felt is compressed in depth when tucked behind the flap.
 target.z+=.010;home.userData.to=target.toArray()
 root.add(home);home.attach(tiny)
}
function pocket(root,open,inside){
 preparePocket(root)
 const pivot=root.children.find(o=>o.name==='Wreath hinge')
 const home=root.children.find(o=>o.name==='Santa pocket')
 if(!pivot||!home)return
 const cord=root.children.find(o=>(o.userData.name||o.name).startsWith('83'))
 pivot.rotation.y=-1.99*open
 home.position.fromArray(home.userData.from).lerp(new T.Vector3().fromArray(home.userData.to),inside)
 home.position.z-=Math.sin(Math.PI*inside)*.064
 home.position.x+=Math.sin(2*Math.PI*inside)*.011
 home.rotation.y=Math.PI*inside
 home.scale.set(1-.21*inside,1-.19*inside,1-.51*inside)
 if(cord)cord.visible=inside<.01
}
export function setAttachments(model,{hardware=true,accessory=true,door=0,inside=0}={}){
 const id=model.userData.popEntry.id
 const scene=model.children[0],root=scene.children[0]
 for(const o of root.children){
  const name=o.userData.name||o.name
  if(name.startsWith('90'))o.visible=hardware&&(!['02-11','01-05'].includes(id)||accessory)
  if(id==='02-11'&&name.startsWith('91'))o.visible=accessory
  if(id==='01-05'&&name.startsWith('8'))o.visible=accessory
  if(id==='01-07'&&(name.startsWith('81')||name.startsWith('82')))o.visible=accessory
 }
 if(id==='02-10')pocket(root,door,inside)
 fitModel(model)
}
