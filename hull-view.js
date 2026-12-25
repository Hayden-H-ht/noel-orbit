import {Frustum,Matrix4} from 'three'

// Large opaque batches follow the order of the original ship sections.
// Store conservative bounds in the worker, without reordering any indices.
const stride=384*3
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

// A column of the ship may be behind the eye even when both ends
// of the same mesh are visible. Group consecutive in-view chunks and
// submit them in the original order. A single full range is always a
// safe fallback for browsers that lack WEBGL_multi_draw.
export function clipHull(mesh,limits){
 sections.add(mesh)
 const n=limits.length/6,g=mesh.geometry
 const clip=new Matrix4(),previous=new Matrix4().makeScale(0,0,0),frustum=new Frustum()
 const spans={starts:new Int32Array(n),counts:new Int32Array(n),length:0}
 const bytes=g.index.array.BYTES_PER_ELEMENT
 let start=0,count=Infinity,lastMulti
 function outside(i){
  for(let j=0;j<6;j++){
   const plane=frustum.planes[j],{x,y,z}=plane.normal
   if(x*limits[x<0?i:i+3]+y*limits[y<0?i+1:i+4]+z*limits[z<0?i+2:i+5]+plane.constant<-.004)return true
  }
  return false
 }
 function ranges(multi){
  spans.length=0
  let first=0,end=n
  while(first<end&&outside(first*6))first++
  while(end>first&&outside((end-1)*6))end--
  start=Math.min(g.index.count,first*stride)
  count=Math.min(g.index.count,end*stride)-start
  if(!multi||end-first<3)return
  let left=first
  for(let pos=first+1;pos<end;){
   if(!outside(pos*6)){pos++;continue}
   const gap=pos++
   while(pos<end-1&&outside(pos*6))pos++
   // Don't fragment an otherwise contiguous draw for a tiny gap.
   if(pos-gap<2)continue
   spans.starts[spans.length]=left*stride*bytes
   spans.counts[spans.length++]=(gap-left)*stride
   left=pos
  }
  if(spans.length){
   spans.starts[spans.length]=left*stride*bytes
   spans.counts[spans.length++]=start+count-left*stride
  }
 }
 mesh.onBeforeRender=function(renderer,scene,camera,g){
  const multi=scene?.shipCamera===camera&&scene.shipMulti
  clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(this.matrixWorld)
  if(!clip.equals(previous)||multi!==lastMulti){
   previous.copy(clip)
   frustum.setFromProjectionMatrix(clip)
   ranges(multi)
   lastMulti=multi
  }
  this.shipSpans=spans.length?spans:null
  g.setDrawRange(start,count)
 }
 mesh.onAfterRender=function(renderer,scene,camera,g){
  this.shipSpans=null
  g.setDrawRange(0,Infinity)
 }
}

// A browser without the assembly worker uses the same bounds and meshes.
export function clipLocal(root){
 for(const mesh of root.children){
  const limits=hullBounds(mesh)
  if(limits)clipHull(mesh,limits)
 }
}
