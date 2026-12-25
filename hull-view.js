import {Box3,Frustum,Matrix4} from 'three'

// Large opaque batches follow the order of the original ship sections.
// Store conservative bounds in the worker, without reordering any indices.
const stride=768*3
const sections=new WeakSet()
export function isSection(mesh){return sections.has(mesh)}
export function hullBounds(mesh){
 const g=mesh.geometry
 if(!mesh.isMesh||mesh.children.length||mesh.userData.keep||mesh.material.transparent||
    !g.attributes.position?.isBufferAttribute||g.attributes.position.itemSize!==3||
    !g.index||g.index.count<18000||g.groups.length||g.drawRange.start||g.drawRange.count!==Infinity)return
 const vertices=g.attributes.position.array,index=g.index.array
 const boxes=new Float32Array(6*Math.ceil(index.length/stride))
 for(let a=0,i=0;a<index.length;a+=stride,i+=6){
  let x=Infinity,y=x,z=x,X=-x,Y=-x,Z=-x
  const end=Math.min(index.length,a+stride)
  for(let j=a;j<end;j++){
   const k=index[j]*3
   x=Math.min(x,vertices[k]);X=Math.max(X,vertices[k])
   y=Math.min(y,vertices[k+1]);Y=Math.max(Y,vertices[k+1])
   z=Math.min(z,vertices[k+2]);Z=Math.max(Z,vertices[k+2])
  }
  boxes[i]=x;boxes[i+1]=y;boxes[i+2]=z
  boxes[i+3]=X;boxes[i+4]=Y;boxes[i+5]=Z
 }
 return boxes
}

// Only skip runs completely outside the eye frustum. Keep all triangles
// between the first and last potentially visible run in one draw call.
// The temporary range never affects ray tests, shadows or other cameras.
export function clipHull(mesh,limits){
 sections.add(mesh)
 const boxes=[]
 for(let i=0;i<limits.length;i+=6){
  const bounds=new Box3()
  bounds.min.fromArray(limits,i);bounds.max.fromArray(limits,i+3)
  boxes.push(bounds.expandByScalar(.002))
 }
 const clip=new Matrix4(),previous=new Matrix4().makeScale(0,0,0),frustum=new Frustum()
 let start=0,count=Infinity
 mesh.onBeforeRender=function(renderer,scene,camera,g){
  clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(this.matrixWorld)
  if(!clip.equals(previous)){
   previous.copy(clip)
   frustum.setFromProjectionMatrix(clip)
   let first=0,end=boxes.length
   while(first<end&&!frustum.intersectsBox(boxes[first]))first++
   while(end>first&&!frustum.intersectsBox(boxes[end-1]))end--
   start=Math.min(g.index.count,first*stride)
   count=Math.min(g.index.count,end*stride)-start
  }
  g.setDrawRange(start,count)
 }
 mesh.onAfterRender=function(renderer,scene,camera,g){g.setDrawRange(0,Infinity)}
}

// A browser without the assembly worker uses the same bounds and meshes.
export function clipLocal(root){
 for(const mesh of root.children){
  const limits=hullBounds(mesh)
  if(limits)clipHull(mesh,limits)
 }
}
