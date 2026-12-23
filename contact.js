import {v,clamp,cos,sin,abs,camera,smooth} from './world.js'
import {presents,drawers,mattress,tree} from './holiday.js'
import {fixtures} from './cabin.js'

// An upright capsule for the player, short vertical capsules for toys, spheres for ornaments.
// Each box stores the horizontal axes once per physics step.
const fixed=[],solids=[]
function block(x,z,w,d,lo,hi,yaw=0,list=solids){
 list.push({x,z,w:w/2,d:d/2,lo,hi,c:cos(yaw),s:sin(yaw),bound:Math.hypot(w,d)*.5})
}
block(-3.052,.94,1.19,1.354,0,1.207,0,fixed)
block(-3.052,.995,.548,.548,1.19,1.966,0,fixed)
block(-2.48,-1.31,2.10,2.94,0,.657,0,fixed)
const bed=fixed[fixed.length-1]
// Approach the mattress from the aisle or the foot. Its top supports
// a walking player. Keep all side contacts for toys and zero gravity.
export function bedHeight(p){
 const dx=bed.w-Math.abs(p.x-bed.x),dz=bed.d-Math.abs(p.z-bed.z)
 if(dx<-.24||dz<-.24)return 0
 return smooth((Math.min(dx,dz)+.24)/.52)*clamp(mattress(p,.157),.695,1.06)
}
block(-2.48,-2.759,2.187,.313,.66,1.408,0,fixed)
block(0,-1.222,1.807,1.032,2.736,4.47,0,fixed)
block(0,-3.45,7.14,1.021,0,1.262,0,fixed)
block(0,-3.048,.721,.817,0,.921,0,fixed)
block(0,-3.177,2.866,.613,0,.82,0,fixed)
for(let i of [-1,1]){
 block(i*3.698,i*1.603,.51,2.817,.386,.93,0,fixed)
 block(i*3.614,i*1.603,.676,2.817,.93,3.038,0,fixed)
 // Trim and suspended planets project beyond the books.
 if(i>0)block(3.366,1.618,.878,.766,1.558,2.142,0,fixed)
}
// The pivots are under the parcels. Project their tilted volumes onto the floor
// and separate on the least-penetrating of the four horizontal box axes.
function drift(k){
 const afloat=[]
 for(const g of presents){
 if(!g.o.visible||g.opening)continue
 const o=g.o,h=(g.boxHeight*.5||.44)*g.s
 o.rotation.x*=.48;o.rotation.z*=.48
 const e=o.rotation,q=v(0,h,0).applyEuler(e),c=o.position.clone().add(q)
 const half=(g.boxHeight?.506:.531)*g.s
 const u=v(cos(e.y),0,-sin(e.y)),w=v(sin(e.y),0,cos(e.y))
 const rx=half+h*abs(e.z),rz=half*(g.boxDepth||1)+h*abs(e.x),height=h+half*(abs(e.x)+abs(e.z))
 const a={o,c,u,w,rx,rz,height,q}
 afloat.push(a)
 }
 function extent(a,axis){return a.rx*abs(axis.dot(a.u))+a.rz*abs(axis.dot(a.w))}
 for(let pass=0;pass<4;pass++)for(let i=0;i<afloat.length;i++){
 const a=afloat[i]
 for(let j=0;j<i;j++){
 const b=afloat[j]
 if(abs(a.c.y-b.c.y)>a.height+b.height)continue
 const d=v().subVectors(a.c,b.c)
 let min=Infinity,axis
 for(const n of [a.u,a.w,b.u,b.w]){
 const overlap=extent(a,n)+extent(b,n)-abs(d.dot(n))
 if(overlap<min){min=overlap;axis=n}
 }
 if(min>0){
 const step=(d.dot(axis)>0?1:-1)*min*.5
 a.c.addScaledVector(axis,step);b.c.addScaledVector(axis,-step)
 }
 }
 const x=a.c.x-tree.position.x,z=a.c.z-tree.position.z,dist=Math.hypot(x,z)
 const n=v(x,0,z).normalize(),margin=extent(a,n)+clamp(1.1-.31*(a.c.y-a.height),.36,.96)
 if(dist<margin)a.c.addScaledVector(n,margin-dist)
 const dx=abs(a.u.x)*a.rx+abs(a.w.x)*a.rz,dz=abs(a.u.z)*a.rx+abs(a.w.z)*a.rz
 const xMax=a.c.y+a.height>1.558&&a.c.y-a.height<2.142&&abs(a.c.z-1.618)<.39+dz?2.913:a.c.z> .18-dz?3.259:3.384
 const xMin=a.c.z<-.18+dz?-3.259:-3.384
 a.c.x=clamp(a.c.x,xMin+dx,xMax-dx)
 a.c.z=clamp(a.c.z,-2.99+dz,3.45-dz)
 }
 for(const a of afloat){
 a.o.position.copy(a.c).sub(a.q)
 block(a.c.x,a.c.z,2*a.rx,2*a.rz,a.c.y-a.height,a.c.y+a.height,a.o.rotation.y)
 }
}
export function colliders(k=0){
 solids.length=0;solids.push(...fixed)
 if(k>0)drift(k)
 else for(const g of presents){
 if(!g.o.visible||g.opening)continue
 const {x,y,z}=g.o.position
 block(x,z,g.s*(g.boxHeight?1.01:1.05),g.s*(g.boxDepth||1.05),y,y+(g.boxHeight||.89)*g.s,g.o.rotation.y)
 }
 for(const d of drawers)if(d.k>0){
 const x=d.o.position.x,y=d.o.position.y
 block(x-.366,.94,.85,1.16,y-.18,y+.164+d.o.tray.position.y)
 }
 if(fixtures.sleeper.userData.uncovered){
 const p=fixtures.sleeper
 block(-2.48,-1.20,.33,.47,.66,.996+.155*clamp((p.rotation.x+1.48)/1.39))
 }
 const bear=fixtures.bear.position
 block(bear.x,bear.z+.053,.49,.432,bear.y,bear.y+.71)
}
const normal=v()
function project(p,r,bottom,top,vel,character=false,bounce=.41,walk=false){
 const lo=p.y-bottom,hi=p.y+top
 let ground=.014
 function correct(nx,ny,nz,depth){
 normal.set(nx,ny,nz)
 p.addScaledVector(normal,depth)
 const speed=vel.dot(normal)
 if(speed<0)vel.addScaledVector(normal,-speed*(character||speed>-.48?1:1+bounce))
 }
 for(const b of solids){
 if(walk&&b===bed)continue
 const dx=p.x-b.x,dz=p.z-b.z
 if(abs(dx)>b.bound+r||abs(dz)>b.bound+r||hi<b.lo-.01)continue
 const x=dx*b.c-dz*b.s,z=dx*b.s+dz*b.c
 let a=x-clamp(x,-b.w,b.w),c=z-clamp(z,-b.d,b.d)
 let dist=a*a+c*c
 if(dist>=r*r)continue
 if(!character&&p.y>=b.hi-.003&&dist<r*r*.84)ground=Math.max(ground,b.hi)
 if(p.y-bottom>=b.hi||p.y+top<=b.lo)continue
 let depth=0
 if(dist<1e-10){
 if(b.w-abs(x)<b.d-abs(z)){depth=b.w-abs(x)+r;a=x<0?-1:1;c=0}
 else{depth=b.d-abs(z)+r;c=z<0?-1:1;a=0}
 }else{
 dist=Math.sqrt(dist);depth=r-dist;a/=dist;c/=dist
 }
 const up=b.hi-p.y+bottom,down=p.y+top-b.lo
 if(!character&&up<=depth&&up<down){correct(0,1,0,up);ground=Math.max(ground,b.hi)}
 else if(!character&&down<=depth)correct(0,-1,0,down)
 else correct(a*b.c+c*b.s,0,c*b.c-a*b.s,depth)
 }
 const tx=p.x-tree.position.x,tz=p.z-tree.position.z,tr=Math.hypot(tx,tz)
 const treeRadius=r+clamp(1.205-.327*Math.max(0,lo),.32,1.07)
 if(tr<treeRadius)correct(tr?tx/tr:1,0,tr?tz/tr:0,treeRadius-tr)
 if(character){
 p.x=clamp(p.x,-3.09,3.09);p.z=clamp(p.z,-2.72,3.42)
 return
 }
 if(p.x< -1.44&&p.z<.17&&p.z> -2.85)ground=Math.max(ground,mattress(p,r))
 if(p.y<ground+bottom)correct(0,1,0,ground+bottom-p.y)
 if(p.y>3.58-top)correct(0,-1,0,p.y+top-3.58)
 if(abs(p.x)>3.45-r)correct(-Math.sign(p.x),0,0,abs(p.x)+r-3.45)
 if(abs(p.z)>3.45-r)correct(0,0,-Math.sign(p.z),abs(p.z)+r-3.45)
 return ground
}
export function movePlayer(p,motion,dt,fly){
 const n=Math.max(1,Math.ceil(dt*motion.length()/.07))
 for(let i=0;i<n;i++){
 p.addScaledVector(motion,dt/n)
 for(let pass=0;pass<3;pass++)project(p,.225,fly?.5:1.52,.16,motion,true,.41,!fly)
 }
}
function separate(a,b){
 const p=a.o.position,q=b.o.position,dx=p.x-q.x,dz=p.z-q.z
 const r=a.radius+b.radius
 if(abs(dx)>=r||abs(dz)>=r)return
 const dy=p.y-q.y
 const y=dy<0?Math.min(0,dy+a.extra):Math.max(0,dy-b.extra)
 const d2=dx*dx+y*y+dz*dz
 if(d2>=r*r)return
 const d=Math.sqrt(d2)
 if(d<.00001)normal.set(1,0,0)
 else normal.set(dx/d,y/d,dz/d)
 const weight=a.inv+b.inv
 if(!weight)return
 const delta=(r-d)*.93/weight
 p.addScaledVector(normal,delta*a.inv);q.addScaledVector(normal,-delta*b.inv)
 const speed=a.vel.dot(normal)-b.vel.dot(normal)
 if(speed<0){
 const j=-(speed<-.53?1.44:1)*speed/weight
 a.vel.addScaledVector(normal,j*a.inv);b.vel.addScaledVector(normal,-j*b.inv)
 }
}
export function resolve(active,held,dt,demo){
 for(const a of active){
 const k=a.o.scale.x
 a.radius=a.r*k
 a.extra=(a.stocking?Math.max(0,a.stocking.h-2*a.r):a.type==='toy'||a.type==='popToy'?.152:0)*k
 a.inv=a===held?0:(a.type==='toy'||a.type==='popToy'||a.stocking) ? .26 : 1
 }
 for(let pass=0;pass<3;pass++){
 for(let i=0;i<active.length;i++)for(let j=0;j<i;j++){
 const a=active[i],b=active[j]
 if(a.age<.12&&b.age<.12)continue
 separate(a,b)
 }
 for(const a of active){
 const p=a.o.position,r=a.radius
 if(demo&&a!==held&&camera.position.z> -4&&abs(camera.position.y-p.y)<.49+r){
 // Keep nearby bells and baubles clear of the travelling camera.
 normal.subVectors(p,camera.position)
 const dist=normal.length(),keepOut=r+.38
 if(dist<keepOut&&dist>.0001){
  normal.multiplyScalar(1/dist)
  p.addScaledVector(normal,keepOut-dist)
  a.vel.addScaledVector(normal,Math.max(0,-a.vel.dot(normal)))
 }
 }
 if(!demo&&a!==held&&camera.position.z> -4&&abs(camera.position.y-p.y)<.45+r){
 const dx=p.x-camera.position.x,dz=p.z-camera.position.z,d=Math.hypot(dx,dz)
 if(d<r+.18&&d>.0001){
 normal.set(dx/d,0,dz/d);p.addScaledVector(normal,r+.18-d)
 a.vel.addScaledVector(normal,Math.max(0,-a.vel.dot(normal)))
 }
 }
 const floor=project(p,r,r,r+a.extra,a.vel,false,a.type==='toy'||a.type==='popToy'?.24:.5)
 if(pass!==2)continue
 if(p.y-floor-r<.003){
 const damping=Math.exp(-dt*5.8)
 a.vel.x*=damping;a.vel.z*=damping
 }
 const shadow=a.shadow
 shadow.position.set(p.x,floor+.004,p.z)
 shadow.material.opacity=(floor>.05?.35:.85)*clamp(1-(p.y-r-floor)*1.16)
 }
 }
}