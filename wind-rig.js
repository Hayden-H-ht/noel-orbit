import * as T from 'three'
import {windPattern} from './wind-weights.js'
export const windParents=[-1,0,0,0,0,0,1,1,1]
export const windNames=['Suit','Head','Arm L','Arm R','Foot L','Foot R','Lid L','Lid R','Loop']
export function windPose(id,bones,p){
 const {nod=0,lean=0,turn=0,arms=0,meet=0,wave=0,lift=0,kick=0,blink=0,wing=0,ear=0}=p
 const room=[.8,.68,.58,.84,.63,.74,.76][id-16]
 bones[0].rotation.set(0,.03*turn,.32*lean)
 bones[1].rotation.set(.71*nod,.75*turn,.41*lean+.047*ear,'YXZ')
 // Rotation about the cloth fold, limited by the top of the hood.
 bones[8].rotation.x=Math.max(-.182,Math.min(.735,-.53*nod+.224*lift+.117*wave+.11*ear+.087*Math.abs(kick)))
 for(let j=0;j<2;j++){
  const side=j?1:-1
  const paw=side*meet>0?Math.abs(meet):0
  const swing=.48*lift+.37*paw+.32*(j?wave:0)-.26*kick*side
  const spread=.57*arms+.28*paw+(j?.5*wave:0)+(id===19?.52*wing:0)
  bones[2+j].rotation.set(-room*swing,side*lift*.076,side*room*spread,'ZXY')
  bones[4+j].rotation.x=.38*kick*side
  // The eyelids and lashes share a UV island with the cheeks.
  const lid=Math.min(1,Math.max(0,blink))
  bones[6+j].scale.y=1-.861*lid
  bones[6+j].rotation.z=side*(id===22?.166:.14)*lid
 }
}
export function showLoop(doll,shown){
 doll.userData.loopVisible=shown
 doll.traverse(m=>{if(m.userData.windLoop)m.visible=shown})
}
export function bindWind(paint,id){
 const {roots,mouth}=windPattern(id),bones=[]
 for(const [i,point] of roots.entries()){
  const b=new T.Bone(),parent=windParents[i]
  b.name='SC'+String(i).padStart(2,'0')+' '+windNames[i]
  b.position.fromArray(point)
  if(parent>=0){
   b.position.sub(new T.Vector3().fromArray(roots[parent]))
   bones[parent].add(b)
  }
  bones.push(b)
 }
 bones[0].updateMatrixWorld(true)
 const skeleton=new T.Skeleton(bones)
 const parts=[]
 paint.traverse(o=>{if(o.isMesh)parts.push(o)})
 for(const o of parts){
  if(!o.geometry.attributes.skinWeight)throw Error('风止之处缝线未就绪')
  const mesh=new T.SkinnedMesh(o.geometry,o.material)
  T.Object3D.prototype.copy.call(mesh,o,false)
  mesh.updateMatrix()
  // glTF places a one-material primitive on its node, but attaches
  // multi-material primitives under a Group carrying the quantization
  // transform. Skinning expects the entire rest transform in suit space.
  const bind=mesh.matrix.clone()
  for(let parent=o.parent;parent!==paint;parent=parent.parent){
   if(parent.matrixAutoUpdate)parent.updateMatrix()
   bind.premultiply(parent.matrix)
  }
  mesh.bind(skeleton,bind)
  mesh.frustumCulled=false
  mesh.boundingSphere=mesh.geometry.boundingSphere.clone()
  mesh.raycast=()=>{}
  o.parent.add(mesh);o.removeFromParent()
 }
 paint.add(bones[0])
 const lip=new T.Vector3().fromArray(mouth),neck=new T.Vector3().fromArray(roots[1])
 return {bones,pose(p){windPose(id,bones,p)},mouth(){
  return lip.clone().sub(neck).applyQuaternion(bones[1].quaternion).add(neck)
   .applyQuaternion(bones[0].quaternion).multiplyScalar(paint.scale.x).add(paint.position)
 },dispose(){skeleton.dispose()}}
}
