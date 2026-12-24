import {winterShelf} from './winter-shelf.js'
import * as T from 'three'
import {PI,tau,cos,sin,clamp,v,group,mesh,box,ring,plane,cyl,tube,mat,lit,texture,glow,patch,combine} from './world.js'
import {grid,rim,bezel,panel,platform,stud,ellipsoid,rod,lathe,polarRing,seal,cornerBolts,words,shade,dice} from './joinery.js'
import {walnut,rosewood,ebony,oak,flute,brass,champagne,copper,pewter,welt,porcelain,enamel,deepTeal,bottle,steel,gunmetal,rubber,claret,warm,milk,signal,chilly,ruby,leather,cognac,lagoon,forest,railLight,vaultLight,accentLight,holly,sugar,evergreen,oxblood,cherry,pine,sprout,moss,starPath,circle,round,flake,weave} from './interior-finishes.js'
const rand=dice(271224)
const palettes=[deepTeal,claret,oak,lagoon,cognac,steel,bottle,oxblood,leather,ebony,porcelain]
const parchment=mat(0xffdea4,{specular:0x191203}),paper=mat(0xe4c38b,{specular:0x13120f})
const indigo=mat(0x2b5876),sky=mat(0x76c1c6),opal=mat(0xf5b662),midnight=mat(0x0b172d)
const pins=new T.SphereGeometry(1,8,5)
function dot(p,m,x,y,z,r){mesh(p,pins,m,x,y,z).scale.setScalar(r)}
function knit(p,m,shape,z){
 const g=new T.ExtrudeGeometry(shape,{depth:.06,bevelSegments:3,steps:1,bevelSize:.024,bevelThickness:.037,curveSegments:6})
 const a=g.attributes.position,uv=g.attributes.uv
 for(let i=0;i<a.count;i++)uv.setXY(i,(a.getX(i)+.16)*1.36,(a.getY(i)+.26)*1.36)
 return mesh(p,g,m,0,0,z-.03)
}
const sockShape=new T.Shape()
sockShape.moveTo(-.105,.165);sockShape.lineTo(-.117,-.116)
sockShape.bezierCurveTo(-.123,-.211,-.052,-.277,.032,-.263)
sockShape.lineTo(.239,-.222)
sockShape.bezierCurveTo(.328,-.2,.292,-.083,.223,-.074)
sockShape.lineTo(.141,-.074)
sockShape.quadraticCurveTo(.096,-.071,.102,-.003);sockShape.lineTo(.112,.165);sockShape.closePath()
const sockMark=lit(0xffeac4)
export function stocking(p,id,x,y,z){
 // The peg is fixed to the sidewall, and the toy pivots about its original interactive anchor.
 stud(p,welt,.052,x+.039,y+.309,z-.036,.082,20);stud(p,brass,.032,x+.039,y+.309,z+.014,.039,18)
 const o=group(p,x,y,z);o.rotation.z=-.16;o.userData.keep=true;o.name='Stocking '+(id+1)
 const yarn=[holly,oxblood,evergreen,holly][id%4]
 knit(o,yarn,sockShape,0)
 ellipsoid(o,sugar,.253,-.154,.003,.083,.103,.081,19).rotation.z=.21
 ellipsoid(o,sugar,-.065,-.194,.001,.075,.077,.069,17)
 panel(o,sugar,.326,.122,.169,0,.18,0,.054,.046)
 for(let k=0;k<13;k++){
  const a=k/12-.5,po=box(o,k%4===2?enamel:sugar,.016,.096,.016,.278*a,.18,.081-.013*(a*2)**8,.007)
  po.scale.y=1-.13*(2*a)**8
 }
 panel(o,yarn,.279,.027,.154,0,.105,0,.012,.008)
 for(let k=0;k<10;k++){
  const x=.012+.021*k
  box(o,sugar,.013,.005,.005,x,-.218+.189*x,.058).rotation.z=.186
 }
 const wreath=polarRing(o,brass,.056,.008,0,.266,-.01,20,5)
 wreath.scale.x=.56
 if(id%2===0){
  seal(o,id%4===0?champagne:porcelain,.092,.019,0,-.018,.073,5,.47)
  dot(o,brass,0,-.018,.095,.012)
 }else{
  for(let j=0;j<6;j++){
   const g=group(o,0,-.012,.071);g.rotation.z=PI/3*j
   box(g,porcelain,.011,.08,.009,0,.039,0)
   for(let s of [-1,1])box(g,porcelain,.008,.038,.01,.012*s,.047,0).rotation.z=-s*.71
  }
 }
 for(const s of [-1,1])for(const t of [-1,1])dot(o,sugar,.092*s,.066*t-.01,.065,.007)
 return o
}
// Padded wall fabric and brass tufting. The seams are geometry, so the grazing light follows them.
function padded(p,x,y,w,h,z){
 const nx=6,ny=4
 const back=group(p,x,y,z)
 panel(back,gunmetal,w+.089,h+.088,.077,0,0,-.064,.095)
 const tuft=grid(back,lagoon,nx*16,ny*16,(u,v)=>{
  const a=Math.abs(sin((u*nx+v*ny)*PI/2)),b=Math.abs(sin((u*nx-v*ny)*PI/2))
  const roll=clamp(Math.min(1-u,u,1-v,v)*21)
  return [(u-.5)*w,(v-.5)*h,-.014+(.026+.058*(a*b)**.6)*roll,2*u,v]
 })
 for(let i=1;i<nx;i++)for(let j=1;j<ny;j++)if((i+j)%2===0)stud(back,brass,.021,(i/nx-.5)*w,(j/ny-.5)*h,.006,.055,12)
 rim(back,copper,w+.016,h+.016,.053,.018,0,0,-.016)
}
const keys=['ATLAS','LUNA','EARTH','FABLES','NOËL','WISH','MARS','LIGHT','STARS','ARCTIC','ORBIT','OCEAN']
const spines=mat(0xf8d499,{alphaTest:.42,map:texture(1536,512,(c,w,h)=>{
 for(let j=0;j<12;j++){
  const cx=j*128+64
  c.save();c.translate(cx,256);c.rotate(PI*.5);c.fillStyle='#fff';c.font='bold 69px Georgia, serif';c.textAlign='center';c.textBaseline='middle'
  c.fillText(keys[j],0,0,465);c.restore()
 }
})})
function book(p,x,y,z,w,h,d,k,lean=0){
 const b=group(p,x,y,z),m=palettes[k%palettes.length]
 b.rotation.z=lean
 box(b,paper,w*.81,h-.02,d-.013,0,h/2,-.004)
 for(const s of [-1,1])box(b,m,.009,h,d,s*(w*.5-.005),h*.5,0)
 const front=panel(b,m,w,h,.042,0,h*.5,d*.5-.01,.014,.009,2)
 for(let i of [.093,.14,.835,.881])box(b,i>.8?champagne:brass,w*.89,.005,.003,0,h*i,d*.5+.012)
 if(m!==porcelain){
  const g=new T.PlaneGeometry(w*.69,h*.44),uv=g.attributes.uv
  for(let j=0;j<uv.count;j++)uv.setX(j,(uv.getX(j)+k%12)/12)
  mesh(b,g,spines,0,h*.512,d*.5+.013)
  if(w>.089)seal(b,brass,.018,.004,0,h*.212,d*.5+.014,4)
 }
 return b
}
function volumes(p,x,y,z,n,start,lean=true){
 let f=x
 for(let j=0;j<n;j++){
  const w=.055+.052*rand(),h=.282+.175*rand(),d=.223+.073*rand()
  book(p,f+w/2,y,z+rand()*.039,w,h,d,(start+Math.floor(rand()*8)+j*3)%12,j===n-1&&lean?-.183:0)
  f+=w+.008
 }
 return f
}
function stack(p,x,y,z,k){
 for(let j=0;j<3;j++){
  const w=.052+j*.008,h=.42-j*.025
  const g=group(p,x,y+w*.5,z)
  g.rotation.y=(j-1)*.096
  book(g,h*.5,0,0,w,h,.264,k+j,PI*.5)
  y+=w+.003
 }
}
function succulent(p,x,y,z,s=1){
 const a=group(p,x,y,z);a.scale.setScalar(s)
 lathe(a,porcelain,[[0,0],[.112,0],[.126,.019],[.157,.189],[.168,.202],[.167,.226],[.152,.232],[.142,.204],[0,.194]],0,0,0,28)
 for(let k=0;k<3;k++)polarRing(a,k===2?brass:deepTeal,.155+k*.003,.005,0,.176+k*.014,0,28,5).rotation.x=PI/2
 cyl(a,ebony,.141,.141,.017,0,.205,0,26)
 for(let i=0;i<16;i++){
  const g=group(a,0,.195,0),len=.26+rand()*.14
  g.rotation.y=i*2.4
  grid(g,[sprout,moss,pine][i%3],4,8,(u,t)=>{
   const s=sin(t*PI)**.63
   return [(u-.5)*(.136-i*.002)*s,len*t*(.64+i*.063)-.14*t**4,.021+(.291-i*.015)*t+.026*(2*u-1)**2*s+.035*t**3]
  }).material.side=T.DoubleSide
 }
}
function cup(p,x,y,z,s=1,m=porcelain){
 const g=group(p,x,y,z);g.scale.setScalar(s)
 lathe(g,m,[[0,.006],[.086,.006],[.103,.018],[.11,.051],[.114,.19],[.11,.2],[.1,.202],[.097,.173],[.091,.04],[0,.039]])
 polarRing(g,brass,.109,.006,0,.198,0,34,5).rotation.x=PI/2
 cyl(g,ebony,.096,.095,.006,0,.179,0,32)
 polarRing(g,m,.064,.014,.113,.114,0,24,8).scale.x=.91
 seal(g,m===claret?champagne:copper,.043,.009,0,.113,.113,5,.48)
 for(let j=0;j<4;j++)ellipsoid(g,sugar,.039*sin(2.4*j),.183+.014*rand(),.034*cos(j*2.4),.024,.016,.025,10)
}
function orrery(p,x,y,z,fixtures){
 const a=group(p,x,y,z)
 lathe(a,ebony,[[0,0],[.214,0],[.213,.039],[.178,.055],[.177,.083],[0,.083]])
 cyl(a,brass,.191,.201,.024,0,.052,0)
 lathe(a,brass,[[.112,.083],[.096,.099],[.025,.118],[.011,.213]])
 ellipsoid(a,opal,0,.29,0,.098,.098,.098,24)
 polarRing(a,brass,.116,.011,0,.29,0,36,6).rotation.x=.65
 const mobile=group(a,0,.283,0);mobile.userData.keep=true;mobile.name='Orrery'
 for(const [i,r] of [.173,.269,.319].entries()){
  const g=group(mobile)
  g.rotation.z=.42-i*.26;g.rotation.y=1.25*i
  polarRing(g,champagne,r,.0048,0,0,0,42,5).rotation.x=PI/2
  const f=group(g,r,0,0);f.rotation.z=-.26
  const s=i===2?.044:.052
  ellipsoid(f,[bottle,cognac,indigo][i],0,0,0,s,s,s,16)
  if(i===1)polarRing(f,brass,.083,.01,0,0,0,26,6).rotation.x=PI/2
 }
 // A physical base remains clickable as the rings rotate.
 const pad=panel(a,brass,.322,.072,.04,0,.054,.212,.02)
 pad.userData.keep=true
 const gleam=glow(mobile,0x9deaff,.9,0,0,0,.79)
 gleam.visible=false;fixtures.orbLight=gleam
 words(a,.296,.051,0,.054,.234,[['S T A R   M A P',.5,.526,.82,'#512614']],null,512,true)
 fixtures.orrery=mobile;fixtures.orreryButton=pad
 combine(mobile,true)
 const hit=mesh(mobile,new T.SphereGeometry(.312,18,12),new T.MeshBasicMaterial({visible:false}))
 hit.scale.y=.635;hit.name='Orrery pick volume'
}
function clock(p,x,y,z,fixtures){
 const base=group(p,x,y,z)
 for(const s of [-1,1]){
  rod(base,brass,v(.091*s,0,0),v(.057*s,.077,0),.015)
  ellipsoid(base,copper,.102*s,.361,0,.078,.041,.052,14).rotation.z=-s*.47
 }
 const a=group(base,0,.185,0)
 stud(a,deepTeal,.192,0,0,.015,.117,48)
 stud(a,porcelain,.16,0,0,.076,.038,50)
 polarRing(a,brass,.167,.019,0,0,.088,56)
 for(let i=0;i<12;i++){
  const q=tau*i/12
  box(a,ebony,.007,.021,.008,.135*sin(q),.135*cos(q),.101).rotation.z=-q
 }
 const hands=[]
 for(const [i,len] of [.071,.119,.138].entries()){
  const pivot=group(a,0,0,.107+.005*i);pivot.userData.keep=true
  box(pivot,i===2?claret:gunmetal,i===2?.004:.011,len+.019,.005,0,(len-.019)/2,0)
  hands.push(pivot)
 }
 stud(a,champagne,.019,0,0,.124,.013)
 fixtures.clock=hands
}
function shipLens(p,x,y,z){
 const a=group(p,x,y+.238,z)
 a.rotation.z=.285
 rod(a,copper,v(-.28,0,0),v(.224,0,0),.065,.097,32)
 rod(a,steel,v(.211,0,0),v(.316,0,0),.113,.114,32)
 rod(a,indigo,v(.31,0,0),v(.317,0,0),.098,.096,32)
 for(const [x,r] of [[-.283,.076],[-.091,.088],[.171,.104],[.293,.124]])rod(a,brass,v(x,0,0),v(x+.025,0,0),r,r,22)
 for(const s of [-1,1])rod(p,welt,v(x+.195*s,y,z),v(x,y+.248,z),.019,.022)
}
function cabinet(p,s,fixtures){
 const x=1.603
 const a=group(p,x,0,0)
 panel(a,walnut,2.83,2.707,.169,0,1.697,.21,.174,.051)
 panel(a,deepTeal,2.687,1.961,.082,0,1.948,.302,.124,.027)
 bezel(a,brass,2.672,1.984,.144,.027,.024,0,1.946,.347)
 for(const i of [-1,1]){
  panel(a,flute,.144,2.528,.301,i*1.334,1.685,.411,.059,.022)
  panel(a,brass,.024,2.172,.031,i*1.334,1.69,.566,.012)
 }
 for(let j=0;j<3;j++){
  const r=group(a,0,1.027+j*.602,0)
  shade(r,3.44,.51,0,.438,.348,.55)
  shade(r,3.81,.32,0,.006,.347,.51)
  platform(r,walnut,2.652,.427,.093,0,-.046,.484,.036,.016)
  panel(r,brass,2.564,.018,.022,0,-.038,.697,.009)
  panel(r,railLight,2.445,.014,.026,0,-.084,.671,.007,.004)
  for(const k of [-1,1])stud(r,brass,.019,k*1.27,-.04,.714)
  if(s===-1&&j===0){volumes(r,-.642,0,.49,4,1);stack(r,-.02,0,.507,3);cup(r,-.041,.182,.5,.9,claret);succulent(r,.58,0,.472,.834);volumes(r,.801,0,.5,3,0,false)}
  if(s===-1&&j===1){clock(r,-.949,0,.477,fixtures);volumes(r,-.651,0,.49,9,4);stack(r,.565,0,.502,5);volumes(r,.869,0,.51,4,7,false)}
  if(s===-1&&j===2){volumes(r,-1.237,0,.49,10,6);shipLens(r,.18,0,.511);volumes(r,.672,0,.497,5,5,false)}
  if(s===1&&j===0){stack(r,-.961,0,.503,1);volumes(r,-.623,0,.5,10,9);cup(r,.605,0,.532,1.22);cup(r,.985,0,.508,1.1,bottle)}
  if(s===1&&j===1){volumes(r,-1.242,0,.498,7,2);platform(r,walnut,.689,.593,.063,.015,-.034,.61,.183,.015);platform(r,brass,.669,.559,.019,.015,-.03,.637,.172,.007);orrery(r,.015,0,.687,fixtures);volumes(r,.526,0,.505,7,3,false)}
  if(s===1&&j===2){succulent(r,-.917,0,.472,.926);volumes(r,-.576,0,.486,12,6);stack(r,.898,0,.498,1)}
 }
 platform(a,rosewood,2.812,.391,.141,0,2.925,.448,.054,.014)
 panel(a,railLight,2.551,.024,.038,0,2.835,.585,.012)
 for(let i=-1;i<=1;i++){
  const x=i*.848
  panel(a,flute,.824,.496,.224,x,.679,.411,.075,.016)
  bezel(a,welt,.751,.424,.052,.027,.033,x,.679,.532,5)
  panel(a,brass,.167,.057,.024,x,.711,.546,.018)
  panel(a,ebony,.116,.017,.038,x,.707,.559,.008)
 }
}
export function sideRooms(root,fixtures){
 for(const s of [-1,1]){
  const p=group(root,4*s,0,0);p.rotation.y=-s*PI/2
  p.name=s===-1?'05 • Port berths':'06 • Starboard library'
  for(const [y,h,z,d,m] of [[.092,.194,.204,.218,gunmetal],[.212,.067,.213,.228,brass],[.27,.028,.212,.242,accentLight],[.32,.068,.206,.201,rosewood],[3.02,.117,.284,.198,walnut],[2.945,.027,.33,.117,brass]])box(p,m,7.913,h,d,0,y,z)
  for(let i=-1;i<2;i++){
   const x=i*3.28
   panel(p,deepTeal,.238,2.892,.206,x,1.584,.253,.084,.03)
   for(const j of [-1,1])panel(p,copper,.024,2.635,.022,x+j*.083,1.63,.356,.01)
   for(const y of [.55,2.657]){stud(p,brass,.058,x,y,.369,.048,18);stud(p,gunmetal,.029,x,y,.397,.02,6)}
   panel(p,rosewood,.352,.302,.265,x,.444,.252,.085,.04)
   panel(p,rosewood,.352,.392,.311,x,2.88,.251,.085,.04)
   seal(p,champagne,.085,.021,x,2.854,.431,4)
  }
  const x=-1.633
  panel(p,flute,2.875,2.574,.088,x,1.665,.124,.146,.035)
  // A real recess under the hanging rail, clear of the plush toes.
  padded(p,x,1.641,2.619,1.581,.216)
  for(let j=-1;j<2;j++){
   panel(p,walnut,.861,.364,.085,x+j*.893,.596,.257,.055,.015)
   bezel(p,copper,.765,.268,.051,.029,.024,x+j*.893,.596,.296,4)
   for(let k=-4;k<=4;k++)box(p,ebony,.016,.185,.011,x+j*.893+k*.071,.596,.307)
  }
  rod(p,brass,v(-2.981,s<0?2.308:2.136,.311),v(-.29,s<0?2.308:2.136,.311),.026,.026,20)
  winterShelf(p,s,fixtures)
  if(s<0)for(let j=0;j<4;j++){
   const sock=stocking(p,j,-2.857+j*.481,2.002,.376)
   fixtures.socks.push(sock)
   shade(p,.526,.85,-2.829+j*.481,1.94,.291,.54)
  }
  panel(p,deepTeal,2.636,.363,.078,x,2.669,.242,.121,.023)
  bezel(p,brass,2.545,.284,.11,.021,.023,x,2.666,.289)
  words(p,1.481,.195,x,2.665,.288,[[s<0?'P O L A R I S    /    0 1':'C A P E L L A    /    0 2',.5,.512,.53,'#ffdb86']],null,768,true)
  for(let i of [-1,1])for(let k=0;k<3;k++)seal(p,k===1?milk:champagne,k===1?.069:.038,.012,x+i*(.823+k*.127),2.66,.308,4,.32)
  cabinet(p,s,fixtures)
 }
}
