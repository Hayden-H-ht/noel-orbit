import * as T from 'three'
import {v,mesh,group,ball,box,plane,ring,tube,cyl,lit,shiny,mat,combine,glow,texture,PI,tau,sin,cos,smooth,clamp} from './world.js'
const warm=lit(0xffecb1),milk=mat(0xfff8de),cedar=mat(0x116151),indigo=mat(0x142839),wine=mat(0x932736),rim=shiny(0xdb9840)
function pin(parent,where,x,y,w,h,text,col){
 const g=group(parent,x,y,.401)
 g.userData.keep=true;g.rotation.z=where==='sock'?.071:-.074
 g.name='Flight note • '+where
 const art=texture(640,260,c=>{
  c.fillStyle='#ffebbc';c.fillRect(0,0,640,260)
  c.lineWidth=5;c.strokeStyle='#b8834c';c.strokeRect(14,14,612,232)
  c.fillStyle=col;c.font='bold 35px Microsoft YaHei';c.textAlign='center'
  c.fillText('✦    星 夜 号   /   '+(where==='sock'?'01':'02')+'    ✦',320,73)
  c.fillStyle='#533327';c.font='bold 47px Microsoft YaHei'
  c.fillText(text[0],320,148,574);c.fillText(text[1],320,215,565)
 })
 plane(g,lit(0xffffff,{map:art}),w,h,0,0,.005)
 box(g,rim,w+.025,h+.022,.018,0,0,-.011,.009)
 ball(g,wine,.025,0,h*.5-.02,.021)
 return g
}
function crystal(p,x,y){
 const all=group(p,x,y,.654)
 all.userData.keep=true;all.name='The solstice snow globe'
 cyl(all,indigo,.345,.383,.09,0,-.321,0,64)
 cyl(all,wine,.322,.343,.105,0,-.243,0,64)
 for(const [j,r] of [[-.363,.379],[-.289,.348],[-.214,.331]])ring(all,rim,r,.012,0,j,0).rotation.x=PI/2
 const globe=group(all);globe.userData.keep=true
 const village=group(globe);village.userData.keep=true
 ball(village,milk,.298,0,-.172,0).scale.y=.072
 const cabin=group(village,.025,-.124,.021)
 box(cabin,wine,.171,.112,.133,0,0,0,.009)
 const roof=group(cabin,0,.058,0)
 for(const sign of [-1,1]){
  box(roof,indigo,.134,.021,.177,.048*sign,.034,0,.003).rotation.z=-sign*.633
  box(roof,milk,.14,.015,.181,.051*sign,.046,0,.004).rotation.z=-sign*.633
 }
 box(cabin,wine,.024,.082,.024,.057,.117,-.031)
 for(let j=-1;j<=1;j++)box(cabin,j?warm:rim,.031,j?.038:.068,.009,.053*j,j?.014:-.012,.068,.003)
 for(const [x,z,s] of [[-.166,.012,1],[.157,-.07,.824],[-.055,-.167,1.31],[.157,.094,.54]]){
  for(let j=0;j<3;j++){
   const y=-.077+j*.066*s,h=(.163-.021*j)*s,r=(.078-.013*j)*s
   cyl(village,cedar,.001,r,h,x,y,z,14)
   cyl(village,milk,.001,r*.816,h*.829,x,y+h*.126,z,14)
  }
  ball(village,warm,.009,x,-.065+.197*s,z)
 }
 const moon=ball(village,warm,.038,.136,.127,-.071)
 glow(moon,0xffda79,3.5,0,0,0,.48)
 combine(village,true)
 const clear=shiny(0xa3dafa)
 clear.reflectivity=.25;clear.opacity=.14;clear.transparent=true;clear.depthWrite=false;clear.shininess=106
 mesh(globe,new T.SphereGeometry(.346,60,42),clear)
 const gleam=lit(0xe7fcff,{transparent:true,opacity:.76,depthWrite:false})
 for(const [x,y,sz]of [[-.136,.184,.068],[-.205,.118,.024],[.236,-.066,.031]]){
  const a=ball(globe,gleam,1,x,y,Math.sqrt(.348**2-x*x-y*y))
  a.scale.set(sz*.34,sz,.004);a.lookAt(a.localToWorld(v(x,y,1)));a.rotation.z=-.57
 }
 const ringlight=ring(globe,gleam,.343,.003,0,0,.005)
 const positions=new T.BufferAttribute(new Float32Array(189*3),3),g=new T.BufferGeometry()
 g.setAttribute('position',positions)
 const dust=new T.Points(g,new T.PointsMaterial({color:0xfffcf1,size:.009,transparent:true,depthWrite:false,opacity:.95}))
 // The glass is the hit target. The default one-metre Points tolerance
 // would also capture taps on the nearby note, bell and planet.
 dust.raycast=()=>{}
 dust.frustumCulled=false;globe.add(dust)
 combine(all,true)
 return bindGlobe(all,globe,village,ringlight,dust)
}
export function bindGlobe(all,globe,village,ringlight,dust){
 const positions=dust.geometry.attributes.position
 let turn=0,swirl=0
 return {o:all,parts:[all,globe,village,ringlight,dust],start(){swirl=6.7},step(t,dt){
  swirl=Math.max(0,swirl-dt)
  const f=smooth(swirl/5),a=6.7-swirl
  globe.rotation.z=.187*sin(a*13)*Math.exp(-a*2.65)
  turn+=dt*(.061+f*1.84);village.rotation.y=turn
  ringlight.rotation.y=.29*sin(t*.27)
  for(let i=0;i<positions.count;i++){
   const z=(i*.618033989+.01)%1,r=.303*Math.sqrt(z)
   const h=Math.sqrt(.104-r*r),lower=Math.max(-.182,-h)
   const u=(1+((i*.2771-timeShift(t,i)-turn*.103)%1))%1
   const angle=i*2.392+turn*1.1+t*.11+u*.85
   positions.setXYZ(i,r*cos(angle),lower+(h-lower)*u,r*sin(angle))
  }
  positions.needsUpdate=true
 },get busy(){return swirl>0}}
}
const timeShift=(t,i)=>t*(.044+.007*(i%9))
export function winterShelf(p,s,f){
 if(s<0){
  f.socksNote=pin(p,'sock',-2.212,1.387,1.26,.43,['如果点五次袜子','会发生什么呢？'],'#953e37')
  return
 }
 box(p,indigo,2.478,.116,.643,-1.611,.995,.533,.025)
 box(p,rim,2.499,.029,.661,-1.611,1.047,.53,.011)
 f.crystal=crystal(p,-2.243,1.439)
 const chimes=f.chimes=group(p,-1.398,1.974,.445)
 chimes.userData.keep=true
 ring(chimes,rim,.201,.011,0,.049,.02).rotation.x=PI/2
 for(let j=0;j<6;j++){
  const x=.193*cos(j*PI/3),z=.193*sin(j*PI/3),h=.225+.08*cos(j*1.7)
  cyl(chimes,rim,.003,.003,.223,x,-.058,z,6)
  cyl(chimes,j%2?warm:rim,.019,.024,h,x,-.123-h/2,z,12)
  ball(chimes,rim,.024,x,-.145-h,z)
 }
 tube(chimes,rim,[v(0,.17,0),v(-.199,.045,0),v(-.199,.044,.016)],.006)
 tube(chimes,rim,[v(0,.17,0),v(.199,.045,0),v(.199,.044,.016)],.006)
 ball(chimes,wine,.059,0,-.264,0)
 combine(chimes,true)
 const orbit=f.orbitCharm=group(p,-.735,1.712,.454)
 orbit.userData.keep=true
 ring(orbit,rim,.236,.014,0,0,0)
 ring(orbit,warm,.219,.004,0,0,0)
 for(let j=0;j<8;j++)ball(orbit,rim,.022,.24*cos(j*PI/4),.24*sin(j*PI/4),0)
 const mount=cyl(orbit,rim,.007,.007,.18,0,.33,0,8)
 ball(orbit,shiny(0x498899),.127,0,0,0)
 for(let j=0;j<3;j++){
  const r=ring(orbit,j===1?warm:rim,.16+j*.012,.005,0,0,0)
  r.rotation.set(1.25,0,-.27,'ZXY')
 }
 combine(orbit,true)
 f.globeNote=pin(p,'globe',-2.248,2.173,1.052,.378,['摇一摇水晶球','把极光送到窗外'],'#28665a')
}
