import * as T from 'three'
import {PI,tau,cos,sin,v,group,mesh,box,ring,plane,cyl,tube,mat,lit,texture,glow,combine} from './world.js'
import {grid,rim,bezel,panel,platform,stud,ellipsoid,rod,lathe,polarRing,seal,cornerBolts,words,shade,dice,batchGlows} from './joinery.js'
import {champagne,walnut,brass,copper,pewter,welt,porcelain,enamel,deepTeal,bottle,steel,gunmetal,rubber,claret,warm,milk,signal,chilly,ruby,railLight,starPath,circle} from './interior-finishes.js'
import {arch,opening} from './observatory.js'
// All structural parts stay outside the visible cabin skin and outside the bounds of EVA travel.
const outer=mat(0xabbcc7,{specular:0x7f94b4,shininess:53,emissive:0x27496a,emissiveIntensity:.19})
const tile=mat(0xd8dbda,{specular:0x8b9fa9,shininess:33,emissive:0x496381,emissiveIntensity:.26})
const sealant=mat(0x344052,{specular:0x728091,shininess:44,emissive:0x172d42,emissiveIntensity:.29})
const paint=mat(0xc84c34,{specular:0x975147,shininess:37,emissive:0x732016,emissiveIntensity:.26})
const hatchMetal=mat(0x6c8091,{specular:0x6e899e,shininess:41})
const metalWarm=mat(0xc2976a,{specular:0xe4975f,shininess:78})
const cells=mat(0xb6ddff,{map:texture(512,1024,(c,w,h)=>{
 const g=c.createLinearGradient(0,0,245,h)
 for(const [t,k] of [[0,'#314580'],[.37,'#142c62'],[.66,'#2c367a'],[1,'#191938']])g.addColorStop(t,k)
 c.fillStyle=g;c.fillRect(0,0,w,h)
 for(let j=0;j<16;j++)for(let i=0;i<8;i++){
  const x=i*64,y=j*64
  c.strokeStyle='#8996ba';c.lineWidth=2
  c.beginPath()
  for(const [u,t] of [[1,6],[6,1],[58,1],[63,6],[63,58],[58,63],[6,63],[1,58]])c.lineTo(x+u,y+t)
  c.closePath();c.stroke();c.fillStyle='#a9caff77'
  c.fillRect(x+19,y,1.8,64);c.fillRect(x+44,y,1.8,64)
  c.fillStyle='#d5e2f143';for(let k=1;k<13;k++)c.fillRect(x+1,y+4.8*k,62,1.1)
 }
}),specular:0x7394db,shininess:38,emissive:0x0c1f4f,emissiveIntensity:.69})
function array(root,s){
 const a=group(root,5.037*s,1.977,.28)
 a.name=s>0?"Starboard array":"Port array"
 rod(a,hatchMetal,v(),v(9.008*s,0,0),.115,.071,18)
 rod(a,paint,v(.54*s,0,0),v(1.128*s,0,0),.185,.185,26)
 for(const x of [.228,.46,.88,1.134])rod(a,tile,v(x*s,0,0),v((x+.084)*s,0,0),.249,.249,28)
 const wing=group(a,0,0,0);wing.rotation.x=-.47
 for(let j=0;j<4;j++){
  const x=s*(2.22+j*2.016)
  for(let i of [-1,1]){
   const panelGroup=group(wing,x,1.432*i,0)
   panel(panelGroup,hatchMetal,1.994,2.54,.072,0,0,0,.06,.015,2)
   for(let side of [-1,1]){
    plane(panelGroup,cells,1.894,2.443,0,0,.039*side).rotation.y=side===-1?PI:0
    box(panelGroup,metalWarm,1.94,.019,.028,0,0,.044*side)
   }
   for(let k of [-1,1]){
    box(panelGroup,tile,.023,2.51,.107,k*.976,0,0)
    box(panelGroup,metalWarm,.028,2.48,.113,k*.481,0,0)
   }
  }
  rod(a,metalWarm,v(x-.142,0,0),v(x+.142,0,0),.156,.156,16)
 }
 box(wing,steel,.138,5.533,.167,s*9.261,0,0,.041)
 for(const y of [-2.69,2.69]){
  ellipsoid(wing,s<0?ruby:signal,s*9.262,y,-.081,.061,.063,.062,10)
  glow(wing,s<0?0xf3253b:0x3effd9,1.374,s*9.268,y,-.117,.89)
 }
}
function motor(r,s){
 const g=group(r,s*4.664,1.759,-.04)
 g.name=s>0?"Starboard engine":"Port engine"
 // Recessed aft bells with a dark throat and cold ceramic rims.
 const nozzle=group(g,0,0,4.284);nozzle.rotation.x=PI/2
 lathe(nozzle,hatchMetal,[[.329,-.049],[.317,.029],[.281,.123],[.31,.266],[.46,.52],[.437,.562],[.39,.549],[.196,.16],[.116,.099],[0,.099]],0,0,0,48)
 for(const [r,z,m] of [[.401,.53,metalWarm],[.201,.182,chilly],[.116,.113,signal]])polarRing(g,m,r,.017,0,0,4.286+z,52)
 const honey=group(g);honey.rotation.x=PI/2
 lathe(honey,sealant,[[.22,-4.314],[.348,-4.315],[.487,-4.213],[.569,-4.043],[.571,3.528],[.527,3.938],[.418,4.227],[.345,4.301]],0,0,0,44)
 for(const z of [-3.52,-2.259,-.999,.26,1.52,2.78]){
  lathe(honey,outer,[[.564,z-.597],[.589,z-.552],[.591,z+.559],[.559,z+.603]],0,0,0,36)
  lathe(honey,paint,[[.574,z+.39],[.607,z+.41],[.607,z+.539],[.566,z+.564]],0,0,0,36)
 }
 stud(g,sealant,.39,0,0,-4.306,.114,40)
 polarRing(g,tile,.423,.042,0,0,-4.311,48)
 polarRing(g,chilly,.271,.021,0,0,-4.378,48)
 stud(g,steel,.17,0,0,-4.387,.046,24)
 for(let j=0;j<12;j++){
  const a=j*tau/12
  const b=group(g,.346*cos(a),.346*sin(a),-4.373);b.rotation.z=a;box(b,metalWarm,.09,.028,.036,0,0,0)
 }
 glow(g,0x4292ff,1.8,0,0,-4.536,.38)
 for(const k of [-1,1]){
  box(g,outer,.429,.307,7.94,-s*.402,.61*k,.102,.134)
  box(g,paint,.224,.036,6.83,-s*.365,.771*k,.02)
  for(let j=-3;j<=3;j++)box(g,hatchMetal,.47,.34,.056,-s*.388,.611*k,j*1.077)
 }
}
export function exterior(root,editable=false){
 const p=group(root);p.name='08 • Pressure hull & photovoltaic arrays'
 p.userData.keep=true
 for(const s of [-1,1]){
  const half=s<0?{left:true,edge:true}:{right:true,edge:true}
  arch(p,sealant,0,[[-.112,4.415],[-.112,-4.218]],half)
  for(let i=0;i<6;i++){
   const z=.108+(i-2.5)*1.408
   arch(p,i%3===0?outer:tile,z,[[-.079,.698],[-.138,.667],[-.151,.634],[-.151,-.634],[-.138,-.667],[-.079,-.698]],half)
  }
  for(const z of [-3.947,-2.718,.121,2.91,4.029]){
   arch(p,sealant,z,[[-.146,.144],[-.18,.14],[-.197,.128],[-.197,-.116],[-.175,-.135],[-.146,-.145]],half)
   arch(p,metalWarm,z,[[-.199,.049],[-.208,.033],[-.208,-.034],[-.199,-.047]],half)
  }
  box(p,sealant,4.15,.117,.36,0,4.072,s*4.005)
  for(const y of [.198,3.235]){
   panel(p,outer,.697,.597,.798,s*3.811,y,-4.177,.224,.165,8)
   const z=-4.614
   stud(p,hatchMetal,.175,3.789*s,y,z,.114,28)
   polarRing(p,sealant,.145,.031,3.789*s,y,z-.056,36)
   stud(p,s<0?ruby:signal,.096,3.789*s,y,z-.076,.066,24)
   glow(p,s<0?0xff3122:0x4defff,1.261,s*3.789,y,z-.132,.814)
  }
  motor(p,s);array(p,s)
 }
 platform(p,hatchMetal,8.264,8.775,.332,0,-.188,.097,.416,.119,10)
 for(let j=-2;j<=2;j++){
  platform(p,outer,7.386,1.507,.101,0,-.385,j*1.602,.212,.038)
  for(let i of [-1,1])platform(p,steel,.31,1.49,.221,i*2.965,-.445,j*1.602,.118,.036)
 }
 const frame=group(p,0,2.139,-4.261);frame.rotation.y=PI
 opening(frame,outer,8.321,4.547,6.747,2.849,.67,-.273,-.142,1.389,.328,.275)
 // Recessed shoulders and the transverse service joint meet the rounded forward bulkhead.
 for(const s of [-1,1]){
  const crown=group(frame,0,0,.014)
  for(const [m,r,w] of [[sealant,1.334,.038],[metalWarm,1.277,.026]]){
   const pts=[]
   for(let j=0;j<=24;j++){
    const q=.585+j*.96/24
    pts.push(v(s*(2.759+r*cos(q)),.737+r*sin(q),0))
   }
   tube(crown,m,pts,w,false,32)
  }
  for(let j=0;j<5;j++){
   const q=.73+j*.173
   stud(crown,pewter,.033,s*(2.745+1.21*cos(q)),.73+1.21*sin(q),.027,.029,8)
  }
 }
 bezel(frame,sealant,6.942,3.042,.763,.431,.339,0,0,-.018,20)
 bezel(frame,tile,7.264,3.362,.939,.284,.254,0,0,.138,19)
 rim(frame,metalWarm,7.037,3.159,.829,.043,0,0,.229,.039,17)
 bezel(frame,hatchMetal,6.735,2.82,.664,.217,.179,0,0,.119,18)
 rim(frame,chilly,6.583,2.659,.586,.014,0,0,.211,.015,18)
 for(let j of [-1,1]){
  panel(frame,tile,.501,2.862,.211,j*3.81,-.341,.083,.227,.045,8)
  for(let k=0;k<9;k++)panel(frame,steel,.224,.073,.04,j*3.866,-1.269+k*.246,.198,.024,.009,2)
  panel(frame,steel,2.296,.309,.149,2.011*j,-2.046,.057,.094)
  for(let k=0;k<16;k++)box(frame,k%3===1?chilly:pewter,.083,.17,.021,2.011*j+.122*(k-7.5),-2.046,.139)
  rod(frame,pewter,v(.917*j,1.507,.17),v(1.618*j,2.274,.347),.034,.025)
  ellipsoid(frame,warm,1.618*j,2.275,.347,.036,.042,.031)
  glow(frame,0xff8c2d,.58,1.618*j,2.29,.368,.71)
 }
 panel(frame,sealant,2.744,.438,.147,0,1.677,.268,.15,.038,8)
 words(frame,2.31,.243,0,1.688,.351,[['N O E L    /    O R B I T',.5,.545,.836,'#e5f3ff']],null,1024,true)
 for(const s of [-1,1])for(const j of [-1,1]){
  panel(frame,paint,1.122,.083,.107,2.093*s,1.708+j*.063,.192,.036,.021,3)
 }
 panel(frame,steel,1.616,.373,.181,0,-2.046,.094,.137,.049)
 seal(frame,milk,.146,.039,0,-2.046,.181,8)
 for(const s of [-1,1])for(let j=0;j<4;j++)panel(frame,ruby,.035,.146,.027,s*(.348+.075*j),-2.046,.202,.012).rotation.z=.379
 aftDock(p)
 batchGlows(p);if(!editable)combine(p,true);return p
}

function aftDock(shell){
 const aft=group(shell,0,2.011,4.45)
 aft.name='Aft air seal'
 for(const s of [-1,1]){
  const wing=group(aft,s*2.727,0,0)
  opening(wing,outer,2.79,4.546,1.824,2.01,.57,-.104,-.022,s>0?[1.39,0]:[0,1.39],.338,.178)
  bezel(wing,sealant,2.024,2.219,.67,.28,.133,0,-.02,.115,18)
  bezel(wing,tile,2.069,2.264,.719,.179,.161,0,-.02,.166,18)
  rim(wing,metalWarm,1.984,2.179,.665,.027,0,-.02,.236,.029,16)
  bezel(wing,steel,1.848,2.031,.576,.093,.233,0,-.02,.026,18)
  rim(wing,chilly,1.834,2.018,.563,.012,0,-.02,.151)
  panel(wing,sealant,2.074,.48,.117,0,-1.745,.113,.117,.026)
  for(let j=-6;j<=6;j++)panel(wing,j%4===0?chilly:pewter,.08,.294,.063,.144*j,-1.746,.166,.039)
  for(let y of [1.29,-1.272])panel(wing,paint,1.79,.074,.021,0,y,.089,.028)
  for(let j=-1;j<2;j++)stud(wing,pewter,.039,.48*j,1.531,.092,.042,8)
  for(let k of [-1,1])stud(wing,s>0?signal:ruby,.062,.816*k,-1.314,.119,.071,16)
 }
 panel(aft,outer,2.782,4.549,.178,0,-.023,.004,.168,.057,12)
 panel(aft,sealant,2.718,3.656,.209,0,-.041,.151,.658,.078,17)
 bezel(aft,hatchMetal,2.417,3.379,.557,.176,.226,0,-.041,.267,17)
 panel(aft,tile,2.219,3.169,.114,0,-.041,.22,.493,.051,15)
 for(const [m,r,d,z] of [[sealant,.949,.098,.297],[metalWarm,.834,.044,.345],[steel,.737,.113,.392],[chilly,.539,.02,.364]])polarRing(aft,m,r,d,0,.04,z,80)
 stud(aft,sealant,.866,0,.04,.301,.083,50)
 for(let j=0;j<16;j++)stud(aft,j%2?pewter:chilly,.044,.95*sin(j*PI/8),.04+.95*cos(j*PI/8),.398,.028,8)
 seal(aft,champagne,.436,.093,0,.042,.369,8)
 words(aft,1.683,.179,0,1.298,.289,[['N O E L    /    0 1',.5,.51,.921,'#17253a']],null,768)
 for(const s of [-1,1])panel(aft,steel,.652,.136,.096,s*.568,-1.333,.279,.051)
 // Radiators and inspection couplers recessed into the keel.
 for(let j of [-1,1]){
  for(const s of [-1,1]){
   const cap=group(shell,1.73*s,-.439,1.88*j);cap.rotation.x=PI/2
   panel(cap,sealant,1.123,2.652,.108,0,0,0,.186,.037)
   for(let i=-7;i<=7;i++)panel(cap,pewter,.876,.076,.068,0,i*.16,.064,.031,.015,2)
   for(const k of [-1,1])stud(cap,chilly,.032,k*.368,1.202,.068,.009)
  }
 }
 const keel=group(shell,0,-.472,0);keel.rotation.x=PI/2
 panel(keel,hatchMetal,1.897,7.412,.132,0,0,0,.22,.057)
 for(let z of [-2.38,2.38]){
  stud(keel,sealant,.724,0,z,.109,.081,48)
  polarRing(keel,metalWarm,.671,.045,0,z,.153,52)
  polarRing(keel,chilly,.471,.026,0,z,.157,52)
  stud(keel,hatchMetal,.39,0,z,.144,.086,16)
 }
 seal(keel,metalWarm,.65,.131,0,0,.102,8)
}
