import * as T from 'three'
import {checkAbort} from './unpack.js'

// WebGLRenderer owns the VAOs, buffers and context restoration. A zero-count
// pass uploads real geometry to those same caches. Never submit a whole
// portrait's buffers or every texture on the frame of the reveal.
let renderer,queue=Promise.resolve()
const camera=new T.OrthographicCamera(-1,1,1,-1,.1,2)
const stage=new T.Scene(),target=new T.WebGLRenderTarget(1,1,{depthBuffer:false})
const material=new T.MeshBasicMaterial({colorWrite:false,depthTest:false,depthWrite:false})
const phone=globalThis.matchMedia?.('(pointer:coarse)')?.matches
const slow=phone||navigator.hardwareConcurrency<=4||navigator.deviceMemory<=4
const warmed=new WeakSet()
// Read program metadata before the first real draw. Asking the driver for
// uniforms halfway through a scene can force it to finish the previously
// submitted meshes. Reflect already linked programs together at frame start.
// The references below are always checked against Three's live program list,
// including after a rapid close or a lost graphics context.
const reflected=new WeakSet(),pending=new Set()
let version=0
export function queuePrograms(){
 if(!renderer)return
 for(const p of renderer.info.programs||[])if(!reflected.has(p))pending.add(p)
}
export function primePrograms(boot=false){
 if(!renderer||!pending.size||renderer.getContext().isContextLost())return
 const start=performance.now(),live=renderer.info.programs
 for(const p of pending){
  if(!p.program||!live?.includes(p)||!p.usedTimes){
   pending.delete(p);continue
  }
  if(p.isReady&&!p.isReady())continue
  pending.delete(p)
  p.getUniforms()
  reflected.add(p)
  if(!boot&&performance.now()-start>(slow?2.5:1.8))break
 }
}
export function useUploads(host){
 renderer=host
 host.domElement.addEventListener('webglcontextlost',()=>{
  version++
  if(swatch){swatch.rig.dispose();swatch.buffer.dispose();swatch=null}
  pending.clear()
  for(const m of prepared.values())if(!m.isShaderMaterial)m.dispose()
  prepared.clear();target.dispose();material.dispose()
 })
}
// Link the buffer transfer pass before a first portrait arrives. All
// geometry will still use the original material on the visible pass.
export function primeTransfer(){
 if(!renderer||renderer.getContext().isContextLost())return
 const g=new T.PlaneGeometry(1,1)
 // The first hand / duet frame uses Three's internal textured backdrop.
 // Compile it while the cabin is boarding and the transfer pass is 1×1.
 stage.background=neutral
 try{transfer([{geo:g,first:0,count:6}])}
 finally{stage.background=null;g.dispose()}
}
const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve))
// Some mobile drivers finish a pipeline on the first indexed draw, even
// after link completion. Exercise each real portrait buffer with its own
// program during staging. These single triangles never reach the screen.
let swatch
function swatchPass(){
 if(!swatch){
  // One neutral palette covers both the nine-joint wind suit and
  // the twenty-two-joint crew rig. No live actor is reparented.
  const rig=new T.Skeleton(Array.from({length:22},()=>new T.Bone()))
  const lights=new T.Group()
  for(const l of handStage.scene.children)if(l.isLight)lights.add(l.clone())
  const hdr=renderer.extensions.has('EXT_color_buffer_float')
  const buffer=new T.WebGLRenderTarget(1,1,{
   samples:hdr?Math.min(4,renderer.capabilities.maxSamples):0,
   type:hdr?T.HalfFloatType:T.UnsignedByteType,depthTexture:new T.DepthTexture(1,1)
  })
  swatch={rig,lights,buffer}
 }
 return swatch
}
function transfer(items){
 const old=renderer.getRenderTarget()
 try{
  const test=handStage&&items.some(item=>item.ink)&&swatchPass()
  if(test)stage.add(test.lights)
  renderer.setRenderTarget(test?test.buffer:target)
  for(const {geo,ink,first} of items){
   const proxy=ink?new T.SkinnedMesh(geo,ink):new T.Mesh(geo,material)
   if(ink){
    proxy.bind(test.rig,proxy.matrixWorld)
    // These proxies are only sorted for a single hidden draw. Never
    // reskin the whole garment on the CPU to infer a sorting centre.
    proxy.boundingSphere=geo.boundingSphere||new T.Sphere()
   }
   proxy.frustumCulled=false
   geo.setDrawRange(first,ink?3:0)
   stage.add(proxy)
  }
  renderer.render(stage,test?handStage.camera:camera)
 }finally{
  renderer.setRenderTarget(old)
  stage.clear()
  for(const {geo,first,count} of items)geo.setDrawRange(first,count)
 }
}
async function stageBuffers(model,signal,scene,view){
 if(!renderer||!model||warmed.has(model))return
 const id=version
 const work=[],maps=new Map(),geometries=new Set()
 model.traverse(o=>{
  if(!o.isMesh||o.userData.proxy)return
  const m=o.material
  for(const map of [m.map,m.emissiveMap,m.normalMap])if(map&&!maps.has(map.source))maps.set(map.source,map)
  const geo=o.geometry
  if(!geo||geometries.has(geo))return
  geometries.add(geo)
  const a=Object.values(geo.attributes)
  const bytes=a.reduce((n,b)=>n+(geo.orbitSingleBone&&b===geo.attributes.skinWeight?0:b.array.byteLength),geo.index?.array.byteLength||0)
  const ink=handStage&&geo.attributes.skinWeight&&geo.attributes.skinIndex&&geo.index?.count>=3&&
   m.isMeshPhongMaterial&&(m.customProgramCacheKey().startsWith('orbit-')||
    // A rehearsed Star Team partner also needs the actual preview VAO.
    // The transfer-only shader would upload the buffers but leave that
    // pipeline to be created on the first frame of the high five.
    (scene&&o.isSkinnedMesh&&o.skeleton?.bones.length===22))?m:null
  work.push({geo,ink,bytes,first:geo.drawRange.start,count:geo.drawRange.count})
 })
 work.sort((a,b)=>b.bytes-a.bytes)
 const textures=[...maps.values()]
 let at=0,link=true,postponed=false,limit=(slow?4:9)*1048576
 while(at<work.length||textures.length){
  checkAbort(signal)
  const stamp=await frame()
  checkAbort(signal)
  if(version!==id||renderer.getContext().isContextLost())return
  // Keep the GL program work off the decoder's completion task. The
  // first upload still uses exactly the same frame as before.
  const start=performance.now()
  if(link){
   prepareShaders(model,scene,view);link=false
   if(slow&&performance.now()-start>3)continue
  }
  if(textures.length){
   // A backdrop refresh and a mipmapped portrait texture needn't
   // compete for the same frame. Yield at most once per texture.
   if(slow&&performance.now()-stamp>15&&!postponed){postponed=true;continue}
   postponed=false
   do{renderer.initTexture(textures.shift())}while(textures.length&&performance.now()-start<1.25)
   if(performance.now()-start>1.5)continue
  }
  const from=at
  let sum=0
  while(at<work.length&&at-from<14&&(!sum||sum+work[at].bytes<=limit)){
   sum+=work[at++].bytes
  }
  if(sum)transfer(work.slice(from,at))
  const duration=performance.now()-start
  if(duration>4)limit=Math.max((slow?2.4:3)*1048576,limit*.73)
  else if(duration<1.35)limit=Math.min((slow?6:12)*1048576,limit*1.24)
 }
 warmed.add(model)
}
// A single pixel with the actual carton geometry and materials primes VAOs
// as well as shader programs. Do not move the physical box out of the cabin.
export function primeCarton(...roots){
 if(!renderer||!handStage||renderer.getContext().isContextLost())return
 const {scene,camera}=handStage,pass=new T.Group()
 for(const root of roots)root?.traverse(o=>{
  if(!o.isMesh||o.isSkinnedMesh)return
  const mesh=new T.Mesh(o.geometry,o.material)
  mesh.frustumCulled=false
  pass.add(mesh)
 })
 const previous=renderer.getRenderTarget()
 try{
  scene.add(pass)
  renderer.setRenderTarget(target)
  renderer.render(scene,camera)
 }finally{
  scene.remove(pass)
  renderer.setRenderTarget(previous)
 }
}
export function stagePortrait(model,signal,scene,view){
 if(!renderer)return Promise.resolve()
 const job=queue.then(()=>stageBuffers(model,signal,scene,view))
 queue=job.catch(()=>{})
 return job
}

let handStage
// Own one tiny material template per program, independent of the
// lifetime of a disposable card or a rapidly cancelled sleeve. This
// keeps parallel links alive without retaining any portrait textures.
const prepared=new Map()
const neutral=new T.Texture()
neutral.colorSpace=T.SRGBColorSpace
function template(m){
 if(m.isShaderMaterial)return m
 const copy=m.clone()
 copy.onBeforeCompile=m.onBeforeCompile
 copy.customProgramCacheKey=m.customProgramCacheKey
 for(const key of ['map','emissiveMap','normalMap','alphaMap','specularMap']){
  if(copy[key])copy[key]=neutral
 }
 return copy
}
// Stage the three small printed textures individually. Never touch user
// photos or GPU resources again after the player has returned the parcel.
const printed=new WeakSet()
export async function prepareWrapping(pack,alive,roots=[pack.bag,pack.card,pack.packet]){
 const ink=new Map()
 for(const root of roots){
  prepareShaders(root)
  if(!renderer)continue
  root.traverseVisible(o=>{
   if(o===pack.cradle)return
   const tex=o.material?.map
   if(tex&&!printed.has(tex.source)&&tex.image&&!tex.isDataTexture)ink.set(tex.source,tex)
  })
 }
 if(!renderer)return
 const epoch=version,valid=()=>alive()&&version===epoch&&!renderer.getContext().isContextLost()
 for(const [source,tex] of ink){
  if(!valid())return
  await frame()
  if(!valid())return
  try{renderer.initTexture(tex);printed.add(source)}catch{ /* regular draw can retry */ }
 }
}
export function stageLighting(layer){handStage=layer}
export function variant(o,m,scene,skin=!!o.isSkinnedMesh){
 const g=o.geometry
 return [o.isInstancedMesh?'instances':o.type==='Sprite'?'sprite':o.isPoints?'points':'mesh',m.type,m.customProgramCacheKey(),
   m.side,m.transparent,!!m.map,!!m.emissiveMap,!!m.alphaTest,m.vertexColors,g?.attributes?.color?.itemSize,
   m.envMap?.mapping,m.combine,!!m.bumpMap,!!m.normalMap,!!m.alphaMap,!!m.specularMap,
   scene.id,skin,!!g?.attributes?.tangent,m.flatShading,m.fog,m.premultipliedAlpha,m.alphaHash,m.alphaToCoverage,g?.morphAttributes?.position?.length,m.vertexShader,m.fragmentShader].join('|')
}
export function prepareShaders(root,scene=handStage?.scene,view=handStage?.camera){
 if(!renderer||!root||!scene||!view||renderer.getContext().isContextLost())return
 const group=new T.Group(),keys=[]
 root.traverse(o=>{
  if(!o.isMesh&&!o.isSprite&&!o.isPoints)return
  if(o.userData.proxy)return
  const m=o.material,g=o.geometry
  if(!m||Array.isArray(m))return
  // The wind portrait receives its authored skeleton on the live
  // copy. Its shared source already has the final joint attributes.
  const skin=!!o.isSkinnedMesh||!!g?.attributes?.skinWeight
  const signature=variant(o,m,scene,skin)
  if(prepared.has(signature))return
  const material=template(m)
  prepared.set(signature,material);keys.push(signature)
  const item=o.isSprite?new T.Sprite(material):o.isPoints?new T.Points(g,material):o.isInstancedMesh?new T.InstancedMesh(g,material,0):skin?new T.SkinnedMesh(g,material):new T.Mesh(g,material)
  group.add(item)
 })
 if(!group.children.length)return
 // Use the exact light counts and linear output of the offscreen hand and
 // duet passes. A driver with parallel shader compilation can link while
 // the player is still approaching the box or sliding the seal.
 const previous=renderer.getRenderTarget()
 const fail=()=>{
  for(const k of keys){
   const m=prepared.get(k)
   if(m&&!m.isShaderMaterial)m.dispose()
   prepared.delete(k)
  }
 }
 try{
  renderer.setRenderTarget(target)
  // compile() starts the same parallel links as compileAsync. We
  // never have to wait here. The latter also polls materials on a timer,
  // which may outlive a bag if the player puts it down straight away.
  renderer.compile(group,view,scene)
  queuePrograms()
 }catch{fail()}finally{renderer.setRenderTarget(previous)}
}
