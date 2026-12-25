import * as T from 'three'
import {scene,add,point} from './world.js'
import {illuminate} from './interior-finishes.js'

// One sun through the skylight. The room shell receives its shadow but does
// not form an opaque cap over the shadow camera. Props and the quilt move.
function shadeObject(o,cast){
 if(!o.isMesh||!o.material||o.material.transparent||o.material.visible===false)return
 if(!o.material.isMeshPhongMaterial&&!o.material.isMeshStandardMaterial)return
 o.castShadow=cast
 o.receiveShadow=true
}
export function contactLight(root,cast=true){root.traverse(o=>shadeObject(o,cast))}
export function lightRig(outside){
 const bounce=new T.HemisphereLight(0xfff4ef,0xbf8f88,.42)
 scene.add(bounce)
 const sun=add(scene,new T.DirectionalLight(0xffefce,1.03),-2.36,6.2,2.51)
 sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-5.5,right:5.5,top:5.1,bottom:-5.1,near:.15,far:13.9})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.mapSize.set(2048,2048)
 sun.shadow.bias=-.00021
 sun.shadow.normalBias=.012
 sun.shadow.radius=2.42
 sun.shadow.intensity=.915
 sun.shadow.autoUpdate=false
 // The moving, physical shadow casters are in the cabin. Sealed cartons
 // carried in the foreground have their own lights and cannot cast here.
 const phone=matchMedia('(pointer:coarse)').matches
 let nextRefresh=0,lastMoving=-1,wasMoving=false
 const rim=add(scene,new T.DirectionalLight(0x7dbdff,.4),1.4,1.36,-4.88)
 const warm=[
  point(scene,0xffa756,5.21,5.26,1.47,2.35,.36),
  point(scene,0xffb66e,5.99,5.12,-2.08,2.68,-1.27),
  point(scene,0xffc97d,3.94,5.5,.04,3.29,2.11),
  point(scene,0xffbb60,1.561,2.69,-2.79,2.178,-2.61),
  point(scene,0xffa532,1.07,2.17,.026,.463,-2.503)
 ].map(o=>[o,o.color.clone(),o.intensity])
 const front=point(scene,0x71cfff,4.6,5.61,0,2.6,-3.75)
 point(scene,0xff8129,2.37,4,2.07,.52,-1.4)
 let renderer
 // Recheck the original shadow casters on the maintenance tick. The
 // shadow map uses a fixed light camera, so turning the player's view
 // alone never changes it. Moving props still take the live path.
 const casters=[]
 let cursor=0,changed=false
 function inspect(o){
  if(!o.castShadow||!o.isMesh)return
  const g=o.geometry,m=o.material
  if(o.isSkinnedMesh||o.morphTargetInfluences||o.customDepthMaterial||Array.isArray(m)){
   changed=true
   return
  }
  let last=casters[cursor]
  if(!last)casters[cursor]=last={matrix:new T.Matrix4()}
  cursor++
  const positions=g.attributes.position?.version,instances=o.instanceMatrix?.version
  const mask=m.alphaTest?m.map?.version:null
  if(last.mesh!==o||last.shape!==g||last.positions!==positions||last.instances!==instances||
     last.version!==m.version||last.visible!==m.visible||last.ink!==m||last.mask!==mask||
     last.alpha!==m.alphaMap?.version||!last.matrix.equals(o.matrixWorld)){
   changed=true
   last.mesh=o;last.shape=g;last.positions=positions;last.instances=instances
   last.version=m.version;last.visible=m.visible;last.mask=mask
   last.ink=m;last.alpha=m.alphaMap?.version;last.matrix.copy(o.matrixWorld)
  }
 }
 function needsRefresh(){
  cursor=0;changed=false
  scene.updateMatrixWorld()
  scene.traverseVisible(inspect)
  if(cursor!==casters.length){casters.length=cursor;changed=true}
  return changed
 }
 return {
  init(r){
   renderer=r
   renderer.shadowMap.type=T.PCFShadowMap
   this.quality(matchMedia('(pointer:coarse)').matches?'low':'ultra')
  },
  quality(q){
   const enabled=q!=='low'
   renderer.shadowMap.enabled=enabled
   const size=q==='ultra'?2048:1024
   if(sun.shadow.mapSize.x!==size){
    sun.shadow.mapSize.set(size,size)
    sun.shadow.map?.dispose()
    sun.shadow.map=null
   }
   sun.shadow.radius=q==='ultra'?2.16:1.22
   sun.shadow.needsUpdate=true
  },
  mode(i,tint){
   illuminate(i)
   for(const [o,c,strength] of warm){
    o.color.copy(c);if(i)o.color.lerp(new T.Color(tint||0x395288),.84)
    o.intensity=strength*[1,1.31,1.27,.17][i]
   }
   bounce.intensity=[.42,.43,.439,.332][i]
   bounce.color.setHex([0xfff4ef,0xe8f4ff,0xffedf2,0xabc7ff][i])
   sun.intensity=[1.03,.94,.96,.452][i]
   sun.color.setHex([0xffefce,0xe1fcff,0xffe3ce,0xa4c3ff][i])
   rim.intensity=i===3?.784:.41
   front.intensity=i===3?6:4.6
  },
  update(now,moving){
   // Reuse the light-space depth image when only the viewer or the sky changes.
   if(!renderer.shadowMap.enabled)return
   if(now===0||(!moving&&wasMoving)||moving&&(!phone||now-lastMoving>=1/30)){
    lastMoving=now
    sun.shadow.needsUpdate=true
    nextRefresh=now+.45
   }else if(now>=nextRefresh){
    if(needsRefresh())sun.shadow.needsUpdate=true
    nextRefresh=now+.45
   }
   wasMoving=moving
  },
  dirty(){casters.length=0;sun.shadow.needsUpdate=true},
  view(inside){
   // Exterior modules only exist outside the pressure shell.
   outside.visible=!inside
  }
 }
}
