import * as T from 'three'
import {PI,tau,cos,sin,clamp,smooth,v,group,mesh,box,ring,plane,cyl,tube,mat,lit,texture,glow,combine} from './world.js'
import {grid,rim,bezel,panel,platform,stud,ellipsoid,rod,lathe,polarRing,seal,cornerBolts,words,shade,dice} from './joinery.js'
import {walnut,rosewood,ebony,oak,flute,brass,champagne,copper,pewter,welt,porcelain,enamel,deepTeal,bottle,steel,gunmetal,rubber,claret,warm,milk,signal,chilly,ruby,leather,cognac,lagoon,forest,railLight,vaultLight,accentLight,holly,sugar,evergreen,oxblood,cherry,pine,sprout,moss,starPath,circle,round,flake,weave} from './interior-finishes.js'
import {opening} from './observatory.js'
const rand=dice(65049)
const leafMat=[moss,pine,sprout,bottle]
function berry(p,x,y,z,r){
 ellipsoid(p,cherry,x,y,z,r,r,r,10)
 ellipsoid(p,porcelain,x-r*.25,y+r*.5,z+r*.78,r*.15,r*.15,r*.15,6)
}
export function bow(p,x,y,z,s=1){
 const a=group(p,x,y,z)
 a.scale.setScalar(s)
 const wing=(u,t,j)=>{
  const q=tau*t
  const r=.024+.123*sin(u*PI*.86)+.021*u
  const b=r*(1+.061*cos(5*q))*cos(q)
  return [j*(.024+u*.252+.042*sin(q)*u),b+.053*sin(u*PI*.68),.66*r*sin(q)+.023*u]
 }
 for(const s of [-1,1]){
  grid(a,claret,20,24,(u,t)=>wing(u,t,s),s<0)
  for(const b of [.91,.965])grid(a,champagne,2,24,(u,t)=>{
   const [x,y,z]=wing(b+u*.021,t,s)
   return [x,y+.0015*cos(t*tau),z+.0015*sin(t*tau)]
  },s<0)
  function tail(u,t){
   return [s*(.019+t*.175+(u-.5)*(.094+.062*t)),-t*(.353-.063*(1-Math.abs(2*u-1))*t**6),.037+.04*sin(4*t)+.036*u]
  }
  grid(a,claret,14,20,tail,s>0).material.side=T.DoubleSide
  for(let q of [.064,.91])grid(a,brass,1,20,(u,t)=>{const [x,y,z]=tail(q+.031*u,t);return [x,y,z+.0024]},s>0)
 }
 ellipsoid(a,claret,0,0,.048,.076,.096,.083,22)
 seal(a,champagne,.046,.014,0,.004,.132,5,.48)
}
export function foliage(p,path,count,s=1){
 const stem=[]
 for(let j=0;j<=count;j++){
  const t=j/count,a=path(t),b=path(j===count?t-.001:t+.001),g=group(p,...a.toArray())
  stem.push(a)
  const d=b.sub(a).multiplyScalar(j===count?-1:1)
  g.rotation.z=Math.atan2(d.y,d.x)
  g.scale.setScalar(s)
  for(let k=0;k<9;k++){
   const a=tau*(k*2.39+j*.27),r=.023+rand()*.047
   const x=(rand()-.4)*.18,y=cos(a)*r,z=sin(a)*r
   const leaf=ellipsoid(g,leafMat[Math.floor(rand()*3)],x,y,z,.095+rand()*.032,.023,.018,7)
   leaf.rotation.z=cos(a)*.71;leaf.rotation.y=-sin(a)*.76
  }
  if(j%4===2){
   for(const [x,y] of [[-.018,.009],[.023,-.015],[.025,.031]])berry(g,x,y,.087,.026)
  }
  if(j%4===0){
   ellipsoid(g,j%8===0?milk:warm,0,0,.094,.024,.024,.024,8)
   glow(g,0xffb24f,.31,0,0,.119,.61)
  }
 }
 tube(p,forest,stem,.036*s,false,count)
}
export function stern(root,fixtures){
 const p=group(root,0,0,4.278);p.name='07 • Aft observatory';p.rotation.y=PI
 const shutters=[]
 box(p,gunmetal,5.409,.305,.56,0,4.032,.194)
 box(p,walnut,8.266,.244,.66,0,.022,.204)
 for(const sign of [-1,1])box(p,steel,.295,2.82,.604,sign*3.947,1.329,.23)
 // The fixed hatch sits behind the default camera, outside its near plane.
 panel(p,deepTeal,2.915,4.205,.25,0,1.96,0,.09,.031)
 panel(p,flute,2.754,3.524,.187,0,1.729,.178,.323,.029)
 bezel(p,steel,2.647,3.483,.399,.157,.189,0,1.708,.233,18)
 bezel(p,copper,2.577,3.406,.354,.065,.102,0,1.708,.32,17)
 rim(p,railLight,2.519,3.341,.339,.019,0,1.718,.36,.012,15)
 panel(p,gunmetal,2.447,3.393,.123,0,1.673,.246,.31,.021,14)
 for(const s of [-1,1]){
  panel(p,lagoon,1.18,3.202,.151,.601*s,1.661,.25,.128,.029)
  panel(p,walnut,.94,.594,.068,.61*s,.55,.343,.118,.02)
  bezel(p,welt,.909,.562,.101,.026,.042,.61*s,.554,.383)
  for(let k=-3;k<=3;k++)panel(p,ebony,.735,.021,.016,.61*s,.552+.053*k,.391,.009,.004,2)
  panel(p,brass,.035,2.86,.024,.099*s,1.664,.329,.017)
  panel(p,cognac,.932,1.776,.042,.605*s,1.789,.331,.164,.019)
  bezel(p,brass,.93,1.763,.163,.019,.032,.603*s,1.785,.357)
  for(const y of [1.065,2.499]){stud(p,brass,.036,1.015*s,y,.387,.025);stud(p,gunmetal,.015,1.015*s,y,.406,.01,6)}
  panel(p,gunmetal,.147,.547,.048,1.034*s,1.762,.372,.065)
  for(const y of [1.58,1.94])stud(p,copper,.039,1.034*s,y,.432,.136)
  rod(p,champagne,v(1.034*s,1.546,.487),v(1.034*s,1.994,.487),.034,.034,16)
 }
 panel(p,brass,1.58,.258,.057,0,2.945,.379,.103)
 panel(p,gunmetal,1.526,.217,.043,0,2.945,.406,.094)
 words(p,1.381,.171,0,2.945,.432,[['N O E L     •     O R B I T',.5,.53,.68,'#ffda91']],null,896,true)
 const emblem=fixtures.doorStar=group(p,0,1.794,.363);emblem.name='Window shutter handle';emblem.userData.keep=true
 stud(emblem,gunmetal,.806,0,0,.06,.111,96)
 for(const [m,r,d,z] of [[brass,.795,.042,.112],[pewter,.722,.018,.11],[accentLight,.683,.012,.115],[brass,.645,.033,.122],[copper,.462,.025,.127]]){
  polarRing(emblem,m,r,d,0,0,z,96)
 }
 stud(emblem,deepTeal,.616,0,0,.096,.042,72)
 for(let j=0;j<60;j++){
  const a=tau*j/60,t=group(emblem);t.rotation.z=a
  box(t,j%5?brass:milk,j%5?.009:.024,j%5?.032:.084,.018,0,.559,.126)
  if(!(j%5)){stud(t,brass,.025,0,.755,.147,.018,8);stud(t,gunmetal,.009,0,.755,.16,.008,6)}
 }
 const lug=fixtures.compass=group(emblem,0,0,.122);lug.userData.keep=true
 seal(lug,brass,.463,.077,0,0,.021,8)
 seal(lug,railLight,.403,.08,0,0,.064,8)
 stud(lug,walnut,.108,0,0,.165,.05,32)
 polarRing(lug,brass,.106,.012,0,0,.196)
 seal(lug,champagne,.074,.025,0,0,.202,5,.47)
 combine(lug,true)
 panel(emblem,deepTeal,.645,.154,.08,0,-.899,.076,.055)
 bezel(emblem,brass,.645,.156,.058,.014,.018,0,-.899,.12)
 words(emblem,.527,.121,0,-.899,.135,[['观 景 窗',.5,.54,.948,'#ffdfaa']],null,512,true)
 combine(emblem,true)
 for(const s of [-1,1]){
  const a=group(p,2.727*s,1.991,0)
  panel(p,walnut,.246,3.029,.379,s*3.816,1.566,.227,.084)
  panel(p,brass,.081,2.994,.052,s*3.765,1.609,.431,.04)
  opening(a,deepTeal,2.606,4.318,1.834,2.031,.586,.017,.02,s>0?[1.338,0]:[0,1.338])
  opening(a,steel,2.61,4.321,1.834,2.031,.586,-.09,.02,s>0?[0,1.338]:[1.338,0]).rotation.y=PI
  bezel(a,walnut,2.081,2.28,.653,.326,.289,0,0,.136,16)
  bezel(a,brass,2.038,2.229,.627,.057,.087,0,0,.308,19)
  rim(a,railLight,1.97,2.162,.619,.014,0,0,.332,.014,17)
  bezel(a,steel,1.854,2.043,.564,.137,.268,0,0,.127)
  bezel(a,pewter,1.727,1.91,.502,.053,.117,0,0,.146)
  bezel(a,gunmetal,1.661,1.837,.49,.044,.248,0,0,.022)
  for(let k of [-1,1])for(let j=-1;j<=1;j++){
   const z=group(a,k*1.108,j*.379,.277)
   stud(z,copper,.032,0,0,.03,.024,10)
   stud(z,steel,.014,0,0,.049,.018,6)
  }
  const shutter=group(a,0,0,.084);shutter.name='Venetian blind';shutter.userData.keep=true
  for(let j=0;j<11;j++){
   const y=(j-5)*.173,rad=.51,beyond=Math.max(0,Math.abs(y)-.372)
   const g=group(shutter,0,y,0),w=2*(.374+Math.sqrt(Math.max(.022,rad*rad-Math.max(0,beyond-.083)**2)))
   g.name='Slat '+(s===1?'A':'B')+' '+('0'+j).slice(-2)
   panel(g,walnut,w,.192,.042,0,0,0,.021,.009,4)
   box(g,brass,w-.022,.012,.013,0,-.081,.021)
   shutters.push({g,y,index:j,s})
  }
  for(let j=-1;j<=1;j++){
   const x=j*.689
   panel(a,flute,.673,.556,.152,x,-1.435,.135,.074,.022)
   bezel(a,copper,.596,.486,.065,.024,.024,x,-1.435,.224,4)
   panel(a,brass,.258,.066,.065,x,-1.372,.224,.026)
   panel(a,ebony,.176,.022,.026,x,-1.372,.256,.009)
  }
  platform(a,walnut,2.28,.479,.112,0,-1.128,.242,.071,.017)
  panel(a,accentLight,1.922,.019,.024,0,-1.183,.476,.009)
  panel(a,rosewood,2.277,.173,.156,0,-1.814,.132,.052)
  platform(a,brass,2.241,.25,.047,0,-1.729,.113,.039,.016)
  for(let j=0;j<3;j++)seal(a,j===1?milk:brass,j===1?.084:.043,.013,(j-1)*.182,1.315,.26,4)
 }
 foliage(p,t=>v((t-.5)*4.56,3.45+.065*cos(2*PI*t)-.118*cos(4*PI*t),.357),52,.86)
 bow(p,0,3.438,.463,.85)
 for(let i of [-1,1])bow(p,i*2.21,3.299,.427,.55)
 fixtures.blinds=bindShutters(lug,shutters)
}
export function bindShutters(lug,shutters){
 let open=true,u=1
 function animate(dt,reset=false){
  if(reset){open=true;u=1}
  if(!reset&&u===(open?1:0))return
  u=clamp(u+dt*(open?1.03:-1.03))
  const t=smooth(u)
  lug.rotation.z=-t*PI*.5
  for(let {g,y,index,s} of shutters){
   const q=smooth((u-.043*(s+1)-.009*index)/.82)
   g.position.y=y+(.889-y)*q
   g.position.z=index*.005*q
   g.rotation.x=-.104-.919*q
   g.visible=q<.993
  }
 }
 animate(0,true)
 return {shutters,animate,flip(){open=!open;return open},get open(){return open},get amount(){return u}}
}
