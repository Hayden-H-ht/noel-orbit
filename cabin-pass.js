import * as T from 'three'
import {isSection} from './hull-view.js'

// The contact shadows are coplanar quads with a shared falloff. Leave
// visibility and opacity under the control of each separate parcel.
export function parcelShades(scene,parcels){
 const shadows=parcels.map(p=>p.shadow)
 if(!shadows.length)return ()=>{}
 const first=shadows[0],material=first.material.clone(),g=new T.BufferGeometry()
 const pos=[],uv=[],indices=[],colors=[]
 for(const shadow of shadows){
  const a=shadow.geometry.attributes,s=pos.length/3
  shadow.updateMatrix()
  const xyz=a.position.clone().applyMatrix4(shadow.matrix)
  pos.push(...xyz.array)
  uv.push(...a.uv.array)
  for(const i of shadow.geometry.index.array)indices.push(i+s)
  for(let i=0;i<4;i++)colors.push(1,1,1,0)
  scene.remove(shadow)
 }
 const tint=new T.Float32BufferAttribute(colors,4).setUsage(T.DynamicDrawUsage)
 material.vertexColors=true
 material.opacity=1
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',tint)
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(indices)
 const batch=new T.Mesh(g,material)
 batch.name='Parcel contact shadows'
 batch.raycast=()=>{}
 scene.add(batch)
 return ()=>{
  let changed=false
  for(let i=0;i<shadows.length;i++){
   const s=shadows[i],alpha=s.visible?Math.fround(s.material.opacity):0,k=i*16+3
   if(tint.array[k]===alpha)continue
   for(let j=k;j<k+16;j+=4)tint.array[j]=alpha
   changed=true
  }
  if(changed)tint.needsUpdate=true
 }
}

// A closed drawer or a hidden carton may contain hundreds of leaves.
// Retain the unmodified world matrices until a visible ancestor moves.
export function fixedTransforms(scene,hull,camera,presents,renderer){
 // The cabin and its baked structural meshes never move in ship space.
 // Keep the controls, tree, lights and movable furniture on normal updates.
 function stand(o){o.updateMatrix();o.matrixAutoUpdate=false}
 stand(scene);stand(hull)
 for(const mesh of hull.children)if(isSection(mesh))stand(mesh)
 const native=T.Object3D.prototype.updateMatrixWorld
 function update(force){
  if(!this.visible){
   if(force)this.matrixWorldNeedsUpdate=true
   return
  }
  native.call(this,force)
 }
 scene.shipCamera=camera
 scene.shipMulti=renderer.extensions.has('WEBGL_multi_draw')
 renderer.domElement.addEventListener('webglcontextrestored',()=>{
  scene.shipMulti=renderer.extensions.has('WEBGL_multi_draw')
 })
 scene.traverse(o=>{
  if(o.children.length&&o.updateMatrixWorld===native)o.updateMatrixWorld=update
  const m=o.material
  if(m&&o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&!o.morphTargetInfluences&&
   (m.isMeshPhongMaterial||m.isMeshBasicMaterial)&&(!m.transparent||m.side!==T.DoubleSide||m.forceSinglePass))o.shipSurface=m
 })
 for(const p of presents){
  const root=p.o
  const nativeUpdate=root.updateMatrixWorld
  let initialized=false
  const local=new T.Matrix4()
  const volume=new T.Sphere(),world=new T.Sphere()
  volume.center.y=p.s*p.boxHeight*.5
  volume.radius=p.s*1.28
  root.updateMatrixWorld=function(force){
   const closed=!p.opening&&!p.popOpening&&(p.star?p.closed?.visible:p.wrap?.parent===this)
   if(!closed||!this.visible){
    this.shipBounds=null
    initialized=false
    nativeUpdate.call(this,force)
    return
   }
   if(this.matrixAutoUpdate)this.updateMatrix()
   if(!force&&initialized&&local.equals(this.matrix))return
   nativeUpdate.call(this,true)
   local.copy(this.matrix)
   this.shipBounds=world.copy(volume).applyMatrix4(this.matrixWorld)
   initialized=true
  }
 }
}
