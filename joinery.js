// Section profiles for the cabin. Local XY is the show face, +Z is out.
import {vertexNormals} from './vertex-normals.js'
import * as T from 'three'
import {shared,PI,tau,cos,sin,clamp,v,group,mesh,box,ring,plane,mat,lit,texture,glow} from './world.js'
import {dice} from './textiles.js'
export {dice}
export const rnd=dice(2109)
export const choice=a=>a[Math.floor(rnd()*a.length)]
// Only the vertex positions and UVs vary between grids of the same
// dimensions. Build the triangle order once, before the cabin is baked.
function gridGeometry(nu,nv,fn,flip){
 const count=(nu+1)*(nv+1),pos=new Float32Array(count*3),uv=new Float32Array(count*2)
 let p=0,q=0
 for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
  const u=i/nu,w=j/nv
  const [x,y,z,s=u,t=w]=fn(u,w,i,j)
  pos[p++]=x;pos[p++]=y;pos[p++]=z;uv[q++]=s;uv[q++]=t
 }
 const index=shared('grid'+[nu,nv,flip].join(),()=>{
  const storage=count>=65535?Uint32Array:Uint16Array
  const out=new storage(nu*nv*6)
  let at=0
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){
   const a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1
   out[at++]=a;out[at++]=flip?d:b;out[at++]=flip?b:d
   out[at++]=a;out[at++]=flip?c:d;out[at++]=flip?d:c
  }
  return new T.BufferAttribute(out,1)
 })
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(pos,3))
 geo.setAttribute('uv',new T.BufferAttribute(uv,2))
 geo.setAttribute('normal',new T.BufferAttribute(vertexNormals(pos,index.array),3))
 geo.setIndex(index)
 return geo
}
export function grid(parent,m,nu,nv,fn,flip=false){
 return mesh(parent,gridGeometry(nu,nv,fn,flip),m)
}
// Ordered corner samples. Each quarter has a tangent at both ends, with straight sections between.
function corners(w,h,r,n){
 const a=[];r=Math.min(r,w*.4999,h*.4999)
 for(let k=0;k<4;k++)for(let i=0;i<=n;i++){
  let q=(k+i/n)*PI/2,nx=cos(q),ny=sin(q)
  a.push([(k===1||k===2?-1:1)*(w/2-r)+r*nx,(k>1?-1:1)*(h/2-r)+r*ny,nx,ny])
 }
 return a
}
export function profile(p,m,w,h,r,section,x=0,y=0,z=0,n=12){
 const shape=shared('profile'+[w,h,r,n,section].join(),()=>{
  const a=corners(w,h,r,n)
  return gridGeometry(a.length,section.length-1,(u,t,i,j)=>{
   const [px,py,nx,ny]=a[i%a.length],[out,front]=section[j]
   return [px+nx*out,py+ny*out,front,u*(w+h)*.66,t]
  },false)
 })
 return mesh(p,shape,m,x,y,z)
}
// Elliptical bead around a rounded rectangle, with a slightly flattened crown.
export function rim(p,m,w,h,r,half,x,y,z,thick=half,n=10,k=8){
 const s=[]
 for(let j=0;j<=k;j++)s.push([half*cos(tau*j/k),thick*sin(tau*j/k)])
 return profile(p,m,w,h,r,s,x,y,z,n)
}
// Extruded rounded bezel with a flat front and radiused arrises.
export function bezel(p,m,w,h,r,b,d,x,y,z,n=12){
 const b2=b*.5,d2=d*.5,q=Math.min(.027,b2*.48,d2*.54)
 return profile(p,m,w,h,r,[[b2-q,-d2],[b2,-d2+q],[b2,d2-q],[b2-.28*q,d2-.28*q],[b2-q,d2],[-b2+q,d2],[-b2+.28*q,d2-.28*q],[-b2,d2-q],[-b2,-d2+q],[-b2+q,-d2],[b2-q,-d2]],x,y,z,n)
}
// Bevelled cover with planar grain and clean normals across the face.
export function panel(p,m,w,h,d,x,y,z,r=.05,edge=.012,n=6){
 const shape=shared('panel'+[w,h,d,r,edge,n].join(),()=>panelGeometry(w,h,d,r,edge,n))
 return mesh(p,shape,m,x,y,z)
}
function panelGeometry(w,h,d,r,edge,n){
 r=Math.min(w*.499,h*.499,r)
 const q=Math.min(edge,d*.49,r*.9)
 const a=corners(w,h,r,n)
 const values=[[-q,-d*.5],[-.29*q,-d*.5+.29*q],[0,-d*.5+q],[0,d*.5-q],[-.29*q,d*.5-.29*q],[-q,d*.5]]
 const va=[],na=[],ta=[],ia=[]
 function vertex(x,y,z,nx,ny,nz){
  va.push(x,y,z);na.push(nx,ny,nz);ta.push(.5+x/w,.5+y/h)
 }
 for(let j=0;j<values.length;j++){
  const [b,f]=values[j]
  const ang=[-PI/2,-PI/4,0,0,PI/4,PI/2][j]
  for(let i=0;i<a.length;i++){
   const [tx,ty,nx,ny]=a[i],v=j*a.length+i,k=j*a.length+(i+1)%a.length
   vertex(tx+nx*b,ty+ny*b,f,nx*cos(ang),ny*cos(ang),sin(ang))
   if(j){const l=a.length;ia.push(v-l,k-l,k,k,v,v-l)}
  }
 }
 for(const side of [-1,1]){
  const center=va.length/3,start=side===1?a.length*(values.length-1):0
  vertex(0,0,side*d*.5,0,0,side)
  for(let i=0;i<a.length;i++){
   const ia0=start+i,ib=start+(i+1)%a.length
   if(side>0)ia.push(center,ia0,ib);else ia.push(center,ib,ia0)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(va,3))
 g.setAttribute('normal',new T.Float32BufferAttribute(na,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(ta,2))
 g.setIndex(ia)
 return g
}
export function platform(p,m,w,d,h,x,y,z,r=.05,q=.013,n=6){
 const o=panel(p,m,w,d,h,x,y,z,r,q,n);o.rotation.x=-PI/2;return o
}
export function stud(p,m,r,x,y,z,h=.012,n=10){
 const o=mesh(p,shared('stud'+[r,h,n].join(),()=>new T.CylinderGeometry(r*.91,r,h,n)),m,x,y,z);o.rotation.x=PI/2;return o
}
export function ellipsoid(p,m,x,y,z,a,b,c,n=16){
 const g=mesh(p,shared('ellipsoid'+n,()=>new T.SphereGeometry(1,n,Math.max(5,Math.round(n*.66)))),m,x,y,z)
 g.scale.set(a,b,c);return g
}
export function rod(p,m,a,b,r1,r2=r1,n=10){
 const dir=b.clone().sub(a),len=dir.length()
 const o=mesh(p,shared('rod'+[r2,r1,len,n].join(),()=>new T.CylinderGeometry(r2,r1,len,n)),m)
 o.position.lerpVectors(a,b,.5);o.quaternion.setFromUnitVectors(v(0,1,0),dir.normalize())
 return o
}
export function lathe(p,m,coords,x=0,y=0,z=0,n=32){
 return mesh(p,new T.LatheGeometry(coords.map(([r,h])=>new T.Vector2(r,h)),n),m,x,y,z)
}
export function polarRing(p,m,r,d,x,y,z,segments=84,n=8){
 return mesh(p,shared('torus'+[r,d,n,segments].join(),()=>new T.TorusGeometry(r,d,n,segments)),m,x,y,z)
}
export function seal(p,m,r,h,x,y,z,points=8,inner=.38){
 const verts=[],uv=[],indices=[]
 for(let j=0;j<points*2;j++){
  const a=j*PI/points,rad=r*(j%2?inner:(j%4===2?.69:1))
  verts.push(rad*sin(a),rad*cos(a),0);uv.push(.5+sin(a)*.5,.5+cos(a)*.5)
  const next=(j+1)%(points*2)
  indices.push(2*points,next,j,2*points+1,j,next)
 }
 verts.push(0,0,h,0,0,-h*.5);uv.push(.5,.5,.5,.5)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices)
 const o=mesh(p,g.toNonIndexed(),m,x,y,z);o.geometry.computeVertexNormals();return o
}
export function cornerBolts(p,m,w,h,x,y,z,r=.014){
 for(const a of [-1,1])for(const b of [-1,1])stud(p,m,r,x+a*w*.5,y+b*h*.5,z,.01,6)
}
export function letterMap(width,height,lines,base){
 return texture(width,height,(c,W,H)=>{
  if(base){c.fillStyle=base;c.fillRect(0,0,W,H)}
  c.textAlign='center';c.textBaseline='middle'
  for(const [t,x,y,s,color='#ffdb96',style='bold',font='Arial, Microsoft YaHei, sans-serif'] of lines){
   c.fillStyle=color;c.font=style+' '+H*s+'px '+font
   c.fillText(t,W*x,H*y,W*.965)
  }
 })
}
export function words(p,w,h,x,y,z,lines,base=null,width=768,litText=false){
 const args=[width,Math.max(68,Math.round(width*h/w)),lines,base]
 // Some engines have different worker glyph rasterisation on transparent
 // signs. Only use the tested offscreen text path on Chromium.
 const local=typeof document==='undefined'&&!base&&
  !globalThis.navigator?.userAgentData?.brands?.some(b=>b.brand==='Chromium')
 const tex=local?new T.Texture():letterMap(...args)
 if(local)tex.userData.letters=args
 const opt={map:tex,alphaTest:base?0:.29,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}
 return plane(p,litText?lit(0xffffff,opt):mat(0xffffff,opt),w,h,x,y,z)
}
const shadowMat=new Map()
export function shade(p,w,h,x,y,z,opacity=.65,color=0x130b0b){
 const code=[opacity,color].join(':')
 if(!shadowMat.has(code)){
  const map=texture(128,128,c=>{
   const g=c.createRadialGradient(64,64,0,64,64,64)
   for(const [t,o] of [[0,1],[.27,.91],[.57,.47],[.84,.08],[1,0]])g.addColorStop(t,'rgba(255,255,255,'+o+')')
   c.fillStyle=g;c.fillRect(0,0,128,128)
  })
  shadowMat.set(code,lit(color,{map,transparent:true,opacity,depthWrite:false}))
 }
 return plane(p,shadowMat.get(code),w,h,x,y,z)
}
// Bake ordinary decorative point halos into one set of camera-facing quads.
// Movable or clickable lights remain individual objects.
export function batchGlows(parent){
 parent.updateWorldMatrix(true,true)
 const inv=parent.matrixWorld.clone().invert(),list=[]
 parent.traverse(o=>{
  if(!o.isSprite||o.material.blending!==T.AdditiveBlending||o.material.rotation)return
  for(let a=o;a&&a!==parent;a=a.parent)if(a.userData.keep)return
  list.push(o)
 })
 if(list.length<3)return
 const pos=[],rgba=[],uv=[],ix=[],off=[]
 for(const [j,o] of list.entries()){
  const m=o.material,c=m.color,q=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld)
  const a=v().setFromMatrixPosition(q),s=v().setFromMatrixScale(q)
  for(const [u,w] of [[0,0],[1,0],[1,1],[0,1]]){
   pos.push(...a.toArray());uv.push(u,w);off.push((u-.5)*s.x,(w-.5)*s.y);rgba.push(c.r,c.g,c.b,m.opacity)
  }
  const i=j*4;ix.push(i,i+1,i+2,i,i+2,i+3)
  o.removeFromParent()
 }
 const g=new T.BufferGeometry()
 for(const [k,a,n] of [['position',pos,3],['uv',uv,2],['offsetXY',off,2],['tint',rgba,4]])g.setAttribute(k,new T.Float32BufferAttribute(a,n))
 g.setIndex(ix)
 const m=new T.ShaderMaterial({uniforms:{tex:{value:list[0].material.map}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:'attribute vec2 offsetXY; attribute vec4 tint; varying vec4 c;varying vec2 u;void main(){vec4 a=modelViewMatrix*vec4(position,1.);a.xy+=offsetXY;gl_Position=projectionMatrix*a;c=tint;u=uv;}',
 fragmentShader:'uniform sampler2D tex;varying vec4 c;varying vec2 u;void main(){gl_FragColor=vec4(c.rgb,c.a*texture2D(tex,u).a);}'})
 const o=mesh(parent,g,m);o.name='Glass bulb halos';o.raycast=()=>{};o.renderOrder=2
 return o
}
