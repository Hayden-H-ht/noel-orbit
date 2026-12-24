// Curved glass barrel vault, orbital chart and polar gimbal.
// Clear between the ribs. The sky itself never moves with the surface of the glass.
import * as T from 'three'
import {PI,tau,cos,sin,v,group,mesh,box,cyl,plane,lit,mat,glow,tube,combine,texture} from './world.js'
import {grid,rod,seal,polarRing,ellipsoid,stud,words,lathe,profile} from './joinery.js'
import {brass,champagne,copper,welt,pewter,goldFoil,steel,gunmetal,deepTeal,walnut,rosewood,oak,accentLight,railLight,vaultLight,milk,signal,rubber,chilly,starPath} from './interior-finishes.js'
import {arch} from './observatory.js'
const shell=mat(0x93a7b8,{emissive:0x1d2937,specular:0x999ba4,shininess:56,side:T.DoubleSide})
const edge=mat(0x1a3241,{specular:0x635745,shininess:46,side:T.DoubleSide})
export const crown=[0,3.442,-1.222],orbRadius=.795
function arc(a,z,off=0){
 // A shallower crown at both pressure bulkheads, with added headroom in the middle.
 const f=1.0-(z/4.41)**4
 return v(3.601*sin(a),3.655+(.395+.623*f)*cos(a)**2.55+off,z)
}
function arcPoint(s,z,off=0){
 return arc(Math.asin(s*.99995),z,off)
}
export function canopy(p){
 const frame=group(p)
 frame.name='Crystal vault'
 const glass=lit(0x96d7ff,{transparent:true,opacity:.014,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending})
 grid(frame,glass,90,44,(u,t)=>arcPoint(2*u-1,8.372*(t-.5)+.048,-.006).toArray())
 // Two kinds of ribs. Cross sections have a structural back, a wood filet and two gilded edges.
 for(const [i,z] of [-3.775,-3.266,-1.242,1.402,3.368,3.963].entries()){
  const head=i===0||i===5,big=i===1||i===4
  const w=head?.131:big?.106:.037
  const profile=(m,seq)=>grid(frame,m,108,seq.length-1,(u,t,k,j)=>{
   const [h,b]=seq[j],v=arcPoint(2*u-1,z+b*w,h)
   return [v.x,v.y,v.z,u*9,t]
  })
  profile(edge,[[.041,-1],[0,-1.04],[-.072,-.88],[-.076,.88],[0,1.04],[.041,1],[.041,-1]])
  profile(shell,[[.04,1],[.066,.78],[.066,-.78],[.04,-1]])
  profile(big?walnut:brass,[[-.071,-.78],[-.086,-.64],[-.086,.64],[-.071,.78]])
  if(big||head){
   for(const s of [-1,1]){
    profile(brass,[[-.077,.47*s-.181],[-.099,.47*s-.122],[-.099,.47*s+.122],[-.077,.47*s+.181]])
   }
   profile(railLight,[[-.1,-.106],[-.102,.106]])
  }
 }
 for(const sign of [-1,1]){
  for(const [xx,thick] of [[.221,.018],[.609,.036],[.877,.048],[.984,.074]]){
   const vAt=(t,d)=>arcPoint(sign*xx,8.092*t-3.964,d)
   const bars=Array.from({length:33},(_,i)=>vAt(i/32,0))
   tube(frame,gunmetal,bars,thick*1.31,false,60)
   tube(frame,brass,bars.map(x=>x.clone().add(v(0,-thick*.92,0))),thick*.75,false,60)
   if(xx>.82)tube(frame,railLight,bars.map(x=>x.clone().add(v(-sign*thick,-thick*1.32,0))),thick*.21,false,60)
  }
 }
 // The curved overhead glass is supported by conjoined blind spandrels at the ends.
 for(const side of [-1,1]){
  const z=side===1?4.112:-3.834
  grid(frame,edge,116,1,(u,t)=>{
   const q=arcPoint(2*u-1,z)
   const lo=3.631+.193*(1-(2*u-1)**8)
   return [q.x,lo+(q.y-lo+.055)*t,z]
  })
  grid(frame,shell,112,1,(u,t)=>{
   const q=arcPoint(2*u-1,z)
   return [q.x,3.79+(q.y-3.733)*t,z+.025*side]
  })
  for(const s of [-1,1]){
   const l=Array.from({length:45},(_,i)=>{
    const f=i/44
    return v(s*(.012+f*3.48),3.775+.135*(1-f)+.212*sin(f*PI)**2,.016+z-.059*side)
   })
   tube(frame,welt,l,.059,false,56);tube(frame,brass,l.map(q=>q.add(v(0,-.042,-.026*side))),.021,false,56)
  }
 }
}
export function upperShell(root){
 const p=group(root);p.name='02 • Vaulted observatory'
 for(const side of [{left:true,edge:true},{right:true,edge:true}]){
  arch(p,deepTeal,0,[[-.049,-4.12],[-.049,4.12]],side)
  for(let i=0;i<6;i++){
   const z=-3.225+1.29*i
   arch(p,i%2===1?walnut:rosewood,z,[[.009,-.636],[.042,-.597],[.042,.597],[.009,.636]],side)
   for(const s of [-1,1])arch(p,brass,z,[[.044,.561*s-.005],[.044,.561*s+.005]],side)
  }
  for(const z of [-3.37,-1.593,0,1.593,3.35]){
   const beam=(m,seq)=>arch(p,m,z,seq,{...side,band:true})
   beam(deepTeal,[[.044,-.147],[.12,-.149],[.179,-.122],[.195,-.087],[.195,.087],[.179,.122],[.12,.149],[.044,.147]])
   beam(brass,[[.196,-.068],[.211,-.051],[.211,.051],[.196,.068]])
   beam(gunmetal,[[.213,-.024],[.219,-.016],[.219,.016],[.213,.024]])
  }
 }
 for(const sign of [-1,1]){
  for(const [x,y,r,m] of [[3.573,3.556,.187,deepTeal],[3.412,3.606,.074,walnut],[3.386,3.637,.039,brass],[3.367,3.567,.018,railLight],[3.609,3.287,.048,brass],[3.568,3.265,.017,accentLight]]){
   rod(p,m,v(x*sign,y,-3.94),v(x*sign,y,4.059),r,r,22)
  }
 }
 canopy(p)
}
const dialGold=mat(0xf7b54e,{emissive:0x7f3706,specular:0xffd599,shininess:60})
const rayGold=mat(0xffdc79,{emissive:0xffac39,emissiveIntensity:1.07,specular:0xfff3ce})
const rayAmber=mat(0xf6a431,{emissive:0xcc4906,emissiveIntensity:.702,specular:0xffffbd})
const pearl=lit(0xfff5c6)
export function polestar(p,r,n=8,shape=1){
 const out=group(p)
 for(let i=0;i<n;i++){
  const spoke=group(out);spoke.rotation.z=PI*i*2/n
  const length=(i%2?.59:1)*r*shape
  const w=.111*r
  const chain=[[0,0,-w],[w,.177*r,0],[0,length,0],[-w,.177*r,0],[0,.095*r,w],[0,0,-w]]
  for(let j=0;j<4;j++){
   const pts=[[0,1,2],[0,2,3],[1,4,2],[4,3,2]][j]
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(pts.flatMap(k=>chain[k]),3))
   geo.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1],2))
   geo.computeVertexNormals()
   const m=[brass,rayAmber,rayGold,pearl][j];m.side=T.DoubleSide
   mesh(spoke,geo,m)
  }
  rod(spoke,dialGold,v(-w,.177*r,0),v(0,length,0),r*.014,r*.005,6)
  rod(spoke,dialGold,v(w,.177*r,0),v(0,length,0),r*.014,r*.005,6)
 }
 ellipsoid(out,rayGold,0,0,0,r*.164,r*.164,r*.161)
 ellipsoid(out,pearl,0,0,.137*r,r*.079,r*.079,r*.057)
 glow(out,0xff9734,3.78*r,0,0,r*.17,.73)
 return out
}
function circleBand(parent,r,w,steps,metal,face){
 const g=group(parent)
 const a=r-w*.5,b=r+w*.5,d=w*.26
 const seq=[[b-d,-d],[b,0],[b,d],[a,d],[a,0],[a+d,-d],[b-d,-d]]
 grid(g,metal,108,seq.length-1,(u,t,i,j)=>{
  const [h,z]=seq[j]
  return [sin(tau*u)*h,cos(tau*u)*h,z,u,t]
 },true)
 for(let i=0;i<steps;i++){
  const k=i*tau/steps,q=group(g)
  q.rotation.z=-k
  if(i%6===0)seal(q,face,w*.43,w*.19,0,r,d+.002,4)
  else box(q,face,w*.064,w*(i%2?.4:.6),.003,0,r,d+.0015)
 }
 for(const s of [-1,1])polarRing(g,dialGold,r+s*w*.49,w*.096,0,0,d,106,6)
 return g
}
export function gimbal(root,fixtures){
 const pivot=group(root,...crown)
 pivot.name='Meridian • brass armillary'
 // A cantilever and central spindle keep the rings clear of the front glazing.
 const top=arcPoint(0,crown[2]).y
 rod(pivot,brass,v(0,.505,0),v(0,top-crown[1]-.056,0),.021,.038)
 for(const h of [.583,.777,.85]){
  lathe(pivot,brass,[[.019,0],[.057,.013],[.061,.033],[.048,.056],[.022,.066]],0,h,0,24)
 }
 const a=group(pivot);a.rotation.x=-.367
 const dial=circleBand(a,.551,.043,96,brass,welt)
 const surround=circleBand(a,.816,.022,72,copper,champagne)
 surround.scale.y=.714
 const moving=group(a);moving.userData.keep=true;moving.name='Moving ecliptic'
 fixtures.gimbal=moving
 const longitude=circleBand(moving,.495,.041,72,champagne,welt)
 longitude.rotation.set(.525,-.863,.051,'ZXY')
 const ecliptic=circleBand(moving,.534,.037,72,brass,gunmetal)
 ecliptic.rotation.set(1.281,.208,-.478,'ZXY')
 const axis=group(a)
 rod(axis,copper,v(-.948,0,.005),v(.948,0,.005),.008,.008,10)
 rod(axis,champagne,v(0,-.717,0),v(0,.685,0),.009,.009,10)
 for(const sign of [-1,1]){
  const mount=group(a,.63*sign,0,0)
  for(let j=0;j<3;j++)rod(mount,brass,v(sign*(-.079+j*.026),0,0),v(sign*(-.052+j*.026),0,0),[.021,.038,.028][j],.025,14)
  rod(mount,dialGold,v(.199*sign,0,0),v(.342*sign,0,0),.029,.002,10)
  for(let j of [-1,1])polarRing(mount,champagne,.038,.004,j*.037,0,0,20,6).rotation.y=PI/2
 }
 for(const [letter,x,y] of [['N',0,.598],['S',0,-.593],['E',.859,0],['W',-.859,0]]){
  const b=group(a,x,y,.04)
  stud(b,welt,.064,0,0,0,.018,26)
  polarRing(b,dialGold,.063,.006,0,0,.009,28,5)
  words(b,.132,.137,0,.001,.015,[[letter,.5,.513,.839,'#ffe7a6','bold','Georgia,serif']],null,256,true)
 }
 const flare=polestar(a,.389,8)
 flare.position.z=.099
 glow(a,0xffbb3a,.416,0,0,.204,.99)
 for(let j=0;j<16;j++){
  const q=group(a);q.rotation.z=(j+.5)*tau/16
  rod(q,champagne,v(0,.114,.077),v(0,j%2?.213:.312,.066),.005,.0018,6)
 }
 combine(moving,true)
 const pick=mesh(moving,new T.SphereGeometry(.528,22,13),new T.MeshBasicMaterial({visible:false}))
 pick.scale.z=.412
}
