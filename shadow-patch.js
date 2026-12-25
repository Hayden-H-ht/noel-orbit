import {Matrix4,Vector4,PCFShadowMap} from 'three'

// The directional light is stationary. On a maintenance tick a few
// props may still sway or breathe. Clear and redraw the union of their
// old and new silhouettes in the original packed shadow + depth target.
// No second texture, resampling, lower resolution or extra light pass.
export function shadowPatch(scene,sun){
 const shadow=sun.shadow,rows=[],omit=[],saved=new Vector4()
 const transform=new Matrix4(),pov=new Matrix4()
 let stored=null,scheduled=false,full=false,cursor=0,left,bottom,right,top
 function include(o){
  left=Math.min(left,o.x)
  bottom=Math.min(bottom,o.y)
  right=Math.max(right,o.u)
  top=Math.max(top,o.v)
 }
 function project(row,g){
  if(!g.boundingSphere)g.computeBoundingSphere()
  const b=g.boundingSphere
  if(!b||!Number.isFinite(b.radius)){full=true;stored=null;return}
  const e=transform.multiplyMatrices(shadow.matrix,row.matrix).elements
  const p=b.center,r=b.radius
  const x=e[0]*p.x+e[4]*p.y+e[8]*p.z+e[12]
  const y=e[1]*p.x+e[5]*p.y+e[9]*p.z+e[13]
  const dx=r*Math.hypot(e[0],e[4],e[8]),dy=r*Math.hypot(e[1],e[5],e[9])
  row.x=x-dx;row.y=y-dy;row.u=x+dx;row.v=y+dy
 }
 function inspect(o){
  if(!o.castShadow||!o.isMesh&&!o.isLine&&!o.isPoints)return
  const g=o.geometry,m=o.material
  if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh||o.morphTargetInfluences||
     o.customDepthMaterial||Array.isArray(m)||m.displacementMap||m.wireframe||!g.attributes.position){
   full=true
   stored=null
   return
  }
  let r=rows[cursor]
  if(!r)rows[cursor]=r={matrix:new Matrix4()}
  cursor++
  const pos=g.attributes.position.version,mask=m.alphaTest?m.map?.version:null
  const same=r.mesh===o&&r.geometry===g&&r.position===pos&&r.index===g.index?.version&&
    r.material===m&&r.version===m.version&&r.visible===m.visible&&r.side===m.side&&
    r.alpha===m.alphaMap?.version&&r.mask===mask&&r.start===g.drawRange.start&&r.count===g.drawRange.count
  if(!same)full=true
  if(!full&&r.matrix.equals(o.matrixWorld))return
  if(!full)include(r)
  r.mesh=o;r.geometry=g;r.position=pos;r.index=g.index?.version
  r.material=m;r.version=m.version;r.visible=m.visible;r.side=m.side
  r.start=g.drawRange.start;r.count=g.drawRange.count
  r.alpha=m.alphaMap?.version;r.mask=mask;r.matrix.copy(o.matrixWorld)
  project(r,g)
  if(!full)include(r)
 }
 function install(renderer){
  const map=renderer.shadowMap,render=map.render
  stored=null
  map.render=function(lights,world,view){
   if(world!==scene||!map.enabled||!shadow.needsUpdate||!lights.includes(sun))
    return render.apply(this,arguments)
   const target=shadow.map
   if(!scheduled||map.type!==PCFShadowMap||!target||target.scissorTest||lights.length!==1){
    stored=null;scheduled=false
    return render.apply(this,arguments)
   }
   scheduled=false
   full=stored!==target||!pov.equals(shadow.matrix)
   cursor=0;left=bottom=1;right=top=0
   // The camera and all world matrices are now current. This includes
   // any changes made by a second physics substep or a borrowed toy.
   stored=target
   scene.traverseVisible(inspect)
   if(rows.length!==cursor){rows.length=cursor;full=true}
   pov.copy(shadow.matrix)
   const w=target.width,h=target.height
   const x=Math.max(0,Math.floor(left*w)-3),y=Math.max(0,Math.floor(bottom*h)-3)
   const u=Math.min(w,Math.ceil(right*w)+3),v=Math.min(h,Math.ceil(top*h)+3)
   if(full||(u-x)*(v-y)>.52*w*h)return render.apply(this,arguments)
   if(u<=x||v<=y){shadow.needsUpdate=false;return}
   saved.copy(target.scissor)
   target.scissor.set(x,y,u-x,v-y)
   target.scissorTest=true
   try{
    for(const r of rows)if(r.u*w<x||r.x*w>u||r.v*h<y||r.y*h>v){
     omit.push(r.mesh)
     r.mesh.castShadow=false
    }
    return render.apply(this,arguments)
   }finally{
    for(const o of omit)o.castShadow=true
    omit.length=0
    target.scissorTest=false
    target.scissor.copy(saved)
   }
  }
 }
 function dirty(){stored=null;scheduled=false;shadow.needsUpdate=true}
 return {install,dirty,check(){if(!shadow.needsUpdate){scheduled=true;shadow.needsUpdate=true}}}
}
