import * as T from 'three'
import {surfaceLight} from './portrait-light.js'
import {clothSheen} from './crew-models.js'

// WebGL can link a shader and still defer compiling its native input layout
// until the first real draw. Exercise one triangle per fabric layout into a
// matching 1×1 target, without fetching, posing or picking a collectible.
export function fabricPass(renderer,{scene,camera},format,pins){
 const target=new T.WebGLRenderTarget(1,1,format)
 const samples=[],layouts=[],swatch=new T.DataTexture(new Uint8Array([250,240,222,255]),1,1)
 swatch.colorSpace=T.SRGBColorSpace;swatch.needsUpdate=true
 const bone=new T.Bone(),rig=new T.Skeleton(Array(22).fill(bone))
 const skinIndex=new T.Uint8BufferAttribute(new Uint8Array(12),4)
 const skinWeight=new T.Uint8BufferAttribute([255,0,0,0,255,0,0,0,255,0,0,0],4,true)
 for(const pile of [false,true]){
  const g=new T.BufferGeometry()
  const Vertex=pile?T.Float32BufferAttribute:T.Uint16BufferAttribute
  const Normal=pile?T.Int8BufferAttribute:T.Int16BufferAttribute
  g.setAttribute('position',new Vertex([0,0,0,1,0,0,0,1,0],3))
  g.setAttribute('normal',new Normal([0,0,1,0,0,1,0,0,1],3,true))
  g.setAttribute('skinIndex',skinIndex)
  g.setAttribute('skinWeight',skinWeight)
  g.setAttribute('uv',new T.Uint16BufferAttribute([0,0,65535,0,0,65535],2,true))
  g.setIndex([0,1,2])
  layouts.push(g)
  for(const style of ['wind','crew'])for(const map of [null,swatch]){
   if(style==='crew'&&pile&&!map)continue
   const finish=new T.MeshPhongMaterial({side:pile?T.FrontSide:T.DoubleSide,map,emissiveMap:map})
   const m=surfaceLight(finish,{name:'Pile',roughness:.8},false,style)
   const sample=new T.SkinnedMesh(g,m)
   sample.bind(rig,new T.Matrix4());sample.frustumCulled=false
   sample.position.set(-.3,-.3,0)
   samples.push(sample)
  }
 }

 // The incoming companion uses the floating-point cabin rig while its
 // full portrait travels. The vertex colours, uncompressed normals and
 // UVs require a different native input layout from either fabric above.
 // Draw one triangle for each finish now, without decoding another toy.
 const guest=new T.BufferGeometry()
 guest.setAttribute('position',new T.Float32BufferAttribute([0,0,0,1,0,0,0,1,0],3))
 guest.setAttribute('normal',new T.Float32BufferAttribute([0,0,1,0,0,1,0,0,1],3))
 guest.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(9).fill(1),3))
 guest.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,0,1],2))
 guest.setAttribute('skinIndex',skinIndex)
 guest.setAttribute('skinWeight',skinWeight)
 guest.setIndex([0,1,2])
 layouts.push(guest)
 for(const [map,sheen] of [[null,true],[null,false],[swatch,false]]){
  const finish=new T.MeshPhongMaterial({side:T.DoubleSide,map,emissiveMap:map,vertexColors:!map})
  if(sheen)finish.onBeforeCompile=clothSheen
  const sample=new T.SkinnedMesh(guest,finish)
  sample.bind(rig,new T.Matrix4());sample.frustumCulled=false
  sample.position.set(-.3,-.3,0)
  samples.push(sample)
 }

 let disposed=false
 function release(){
  if(disposed)return
  disposed=true
  rig.dispose();swatch.dispose();target.dispose()
  for(const g of layouts)g.dispose()
 }
 function pass(batch,link){
  const previous=renderer.getRenderTarget()
  scene.add(...batch)
  try{
   renderer.setRenderTarget(target)
   if(link)renderer.compile(scene,camera)
   else renderer.render(scene,camera)
  }finally{
   renderer.setRenderTarget(previous)
   scene.remove(...batch)
  }
 }
 function complete(batch){
  if(disposed)return
  // Retain only the programs. Releasing the last material using one would
  // force a new driver compile on the frame that reveals the plush.
  for(const sample of batch)pins.add(sample.material)
  pass(batch,false)
 }
 function start(){
  pass(samples,true)
  return ()=>{try{complete(samples)}finally{release()}}
 }
 function idle(busy){
  const later=globalThis.requestIdleCallback||requestAnimationFrame
  const step=()=>{
   if(disposed)return
   if(document.hidden||busy()||renderer.getContext().isContextLost()||!samples.length){release();return}
   const batch=[samples.shift()]
   pass(batch,true)
   requestAnimationFrame(()=>later(()=>{
    if(busy()||renderer.getContext().isContextLost()){release();return}
    complete(batch)
    if(samples.length)requestAnimationFrame(()=>later(step))
    else release()
   }))
  }
  later(step)
 }
 return {start,idle,release}
}
