import * as T from 'three'
import {clamp,smooth,PI,tau,sin,cos,abs,v,group,box,mesh,cyl,ring,plane,mat,lit,texture,glow,tube,patch,point,combine,scene} from './world.js'
import {grid,panel,rim,bezel,platform,seal,ellipsoid,lathe,stud,polarRing,rod,words,cornerBolts,shade,dice} from './joinery.js'
import {walnut,rosewood,oak,flute,ebony,brass,champagne,copper,pewter,welt,porcelain,enamel,deepTeal,steel,gunmetal,rubber,claret,leather,lagoon,railLight,vaultLight,accentLight,holly,sugar,evergreen,oxblood,hide,wool,starPath,circle,flake,weave} from './interior-finishes.js'
const rng=dice(120319)
const cotton=wool(0xffeed9),velour=wool(0xa42338),braid=wool(0xedc496),marine=hide(0x19505c)
const toe=mat(0x613722),choc=mat(0x26141c,{specular:0x996044,shininess:81})
function paddedRect(p,x,y,z,w,h,d,m,r=.18){
 const a=group(p,x,y,z)
 for(const face of [-1,1]){
  grid(a,m,40,26,(u,t)=>{
   const a=u*2-1,b=t*2-1,fall=(Math.max(0,(1-a*a)*(1-b*b)))**.52
   const line=(Math.abs(a)>.66?sin(27*b+a):cos(26*a+b))*Math.exp(-((fall-.27)**2)/.046)*.039
   return [.5*w*a*(1-r*b**6),.5*h*b*(1-r*a**6),face*d*(.052+.452*fall+line)]
  },face<0)
 }
 const path=[]
 for(let side=0;side<4;side++)for(let i=0;i<29;i++){
  const f=i/14.5-1
  const a=[1,-f,-1,f][side],b=[f,1,-f,-1][side]
  path.push(v(.5*w*a*(1-r*b**6),.5*h*b*(1-r*a**6),0))
 }
 tube(a,braid,path,d*.061,true,130)
 return a
}
const fur=wool(0xc1814a),paws=wool(0xffd8a3),cheek=wool(0xeb926c)
const gloss=lit(0xffefd8)
// The cuffs on the bear and the blanket binding use the same paints.
// Keep the live materials even if the furniture is built on another thread.
export const berthPaints={cotton,velour,braid,marine,toe,choc,fur,paws,cheek,gloss}
export function teddy(parent,x,y,z,size=1,night=false){
 const p=group(parent,x,y,z);p.scale.setScalar(size);p.name=night?'Dream bear':'Hug bear'
 const muffler=night?evergreen:holly
 ellipsoid(p,fur,0,.177,0,.164,.164,.132,26)
 ellipsoid(p,paws,0,.159,.079,.123,.118,.059,20)
 ellipsoid(p,fur,0,.396,.006,.194,.166,.157,32)
 for(const s of [-1,1]){
  ellipsoid(p,fur,.153*s,.514,.003,.071,.07,.053,18)
  ellipsoid(p,paws,.154*s,.517,.039,.044,.044,.023,16)
  const arm=group(p,s*.163,.194,.039);arm.rotation.z=.335*s
  ellipsoid(arm,fur,0,0,0,.065,.099,.064,16)
  ellipsoid(p,fur,s*.123,.085,.106,.091,.088,.094,20)
  ellipsoid(p,paws,s*.123,.078,.184,.056,.053,.019,17)
  ellipsoid(p,fur,s*.123,.068,.202,.026,.021,.005,10)
  for(let j=-1;j<=1;j++)ellipsoid(p,fur,s*.123+j*.021,.099+.005*(1-abs(j)),.201,.007,.008,.004,8)
  ellipsoid(p,choc,s*.073,.408,.15,.016,.018,.014,20)
  ellipsoid(p,gloss,s*.073-.004,.414,.162,.004,.004,.002,8)
  ellipsoid(p,cheek,s*.109,.371,.136,.025,.011,.006,12).rotation.y=.67*s
 }
 ellipsoid(p,paws,0,.363,.148,.079,.061,.046,24)
 ellipsoid(p,choc,0,.381,.192,.024,.018,.014,16)
 tube(p,toe,[v(0,.378,.196),v(0,.361,.196),v(0,.35,.193)],.003,false,6)
 for(const s of [-1,1])tube(p,toe,[v(0,.351,.194),v(.011*s,.345,.193),v(.026*s,.351,.191)],.003,false,8)
 const scarf=polarRing(p,muffler,.137,.031,0,.286,.015,38,12)
 scarf.rotation.x=PI/2;scarf.scale.y=.81
 const tail=panel(p,muffler,.066,.139,.034,.084,.218,.133,.026,.015)
 tail.rotation.z=.31;tail.rotation.y=.18
 for(let i=0;i<2;i++)box(p,sugar,.065,.009,.012,.099+i*.005,.182-i*.016,.15).rotation.z=.31
 ellipsoid(p,muffler,.066,.271,.124,.047,.037,.041)
 seal(p,champagne,.023,.009,.065,.271,.165,5,.46)
 combine(p,true);return p
}
export function bedstead(p){
 p.name='09 • Sleep alcove'
 platform(p,ebony,1.853,2.738,.193,0,.115,0,.144,.041)
 platform(p,brass,1.921,2.789,.026,0,.174,0,.157,.01)
 platform(p,accentLight,1.905,2.78,.024,0,.197,0,.143,.009)
 platform(p,rosewood,2.106,2.928,.221,0,.306,0,.124,.04)
 platform(p,brass,2.134,2.943,.03,0,.345,0,.122,.012)
 platform(p,walnut,2.115,2.953,.089,0,.399,0,.125,.029)
 platform(p,cotton,2.034,2.89,.263,0,.525,0,.149,.102)
 for(const y of [.471,.621]){
  const bead=rim(p,braid,2.023,2.88,.151,.009,0,y,0,.013)
  bead.rotation.x=-PI/2
 }
 const head=group(p,0,.859,-1.484)
 panel(head,rosewood,2.183,1.272,.199,0,-.094,0,.207,.059,10)
 panel(head,brass,2.138,1.119,.079,0,-.048,.073,.168,.028)
 panel(head,lagoon,2.102,1.05,.101,0,-.038,.103,.156,.046)
 for(let j=0;j<7;j++){
  const x=(j-3)*.277
  panel(head,marine,.274,.877,.161,x,-.021,.119,.129,.072,9)
  for(const y of [.003,.278])stud(head,brass,.018,x,y,.201,.017,16)
 }
 for(const s of [-1,1]){
  const g=paddedRect(p,s*.477,.953,-1.109,.924,.747,.335,cotton,.106)
  g.rotation.set(-.783,s*.019,s*.038,'YXZ')
  for(let j of [-1,1]){const knob=stud(head,brass,.02,s*.961,.258+j*.103,.167,.018,10)}
 }
 const cushion=paddedRect(p,-.018,.963,-.979,.497,.457,.23,braid,.083)
 cushion.rotation.set(-.337,.26,.126)
 seal(cushion,champagne,.132,.021,0,0,.138,8,.216)
 const apron=group(p,0,.266,1.464)
 panel(apron,walnut,1.952,.152,.051,0,.005,0,.069,.021)
 for(const s of [-1,1]){
  for(let j=-2;j<=2;j++)box(apron,ebony,.391,.009,.012,s*.654,j*.02,.026)
  for(let j of [-1,1])stud(apron,brass,.018,s*(.641+j*.255),0,.031,.01,10)
 }
 panel(apron,brass,.632,.131,.039,0,0,.042,.057)
 panel(apron,deepTeal,.597,.108,.025,0,0,.063,.051)
 words(apron,.522,.074,0,0,.077,[['B E R T H   /   0 1',.5,.563,.69,'#ffe2b0']],null,512)
}
export function quiltCloth(){
 // The UVs are fixed to the moving quilt, including the reverse of the folded hem.
 const fabric=texture(2048,1792,(c,w,h)=>{
  c.fillStyle='#fff3dd';c.fillRect(0,0,w,h)
  const row=(y,k,t)=>{c.fillStyle=k;c.fillRect(0,y,w,t)}
  c.save()
  c.setLineDash([6,5]);c.lineWidth=2.6;c.strokeStyle='#b3895d6e'
  for(let j=-10;j<20;j++)for(const s of [-1,1]){
   c.beginPath();c.moveTo(j*254,0);c.lineTo(j*254+s*h,h);c.stroke()
  }
  c.restore()
  for(let j=0;j<9;j++)for(let k=0;k<10;k++){
   c.fillStyle='#c4a47499';starPath(c,k*254+(j%2)*127,j*127,9,4,.41);c.fill()
  }
  for(const [y,t,col] of [[0,115,'#f7e5cd'],[72,7,'#a87134'],[92,4,'#a87134'],[108,19,'#992435'],[125,4,'#537960'],[1133,659,'#8d0e22'],[1124,14,'#80313d'],[1149,11,'#d29959'],[1174,28,'#fff2cc'],[1202,57,'#143f43'],[1259,12,'#f6d594'],[1280,8,'#ffdabe'],[1547,10,'#ffe4ac'],[1567,11,'#ffc96b'],[1581,17,'#133b3d'],[1601,12,'#fff3cd'],[1617,140,'#7e1023'],[1764,28,'#f8d889']])row(y,col,t)
  for(let j=0;j<32;j++){
   const x=(j+.5)*64
   for(const y of [1231,1587]){
    c.fillStyle='#edc987';starPath(c,x,y,21,4,.74);c.fill()
    c.fillStyle='#214449';circle(c,x,y,5);c.fill()
   }
  }
  // Jacquard reindeer drawn on the drop of the coverlet.
  const stag=(x,y,s)=>{
   c.save();c.translate(x,y);c.scale(s,s)
   c.strokeStyle=c.fillStyle='#ffdeaa';c.lineWidth=7;c.lineJoin='round';c.lineCap='round'
   function draw(points){c.beginPath();for(const q of points)c.lineTo(...q);c.stroke()}
   c.beginPath();c.ellipse(-12,0,41,19,-.07,0,tau);c.fill()
   c.beginPath();c.ellipse(45,-33,15,9,.35,0,tau);c.fill()
   draw([[23,4],[37,-33],[14,2]])
   draw([[-41,1],[-48,28],[-61,49]]);draw([[-32,4],[-35,29],[-16,48]])
   draw([[9,4],[13,21],[4,52]]);draw([[20,7],[26,23],[51,41]])
   draw([[-48,0],[-61,-17]]);draw([[35,-32],[29,-47],[11,-62],[10,-77]])
   c.lineWidth=4
   draw([[27,-50],[26,-73]]);draw([[15,-60],[-2,-62],[-13,-71]])
   draw([[38,-40],[44,-62],[37,-82]]);draw([[43,-58],[56,-71]])
   draw([[33,-33],[19,-40]])
   c.restore()
  }
  for(let j=0;j<16;j++){
   const x=(j+.5)*w/16
   if(j%2===0)flake(c,x,1421,6.28,'#ffedc1',1.29)
   else stag(x,1434,.963)
   for(const y of [1343,1493]){
    c.fillStyle='#edb972';starPath(c,x-w/32,y,12);c.fill()
   }
  }
 for(let i=0;i<15;i++){
   const x=(i+.5)*w/15
   if(i%2===0)stag(x,1699,.739)
   else flake(c,x,1697,4.095,'#f4d697',1.2)
  }
  for(const x of [22,34,2014,2026])for(let y=1;y<h;y+=16){
   c.fillStyle='#ad8147';c.fillRect(x,y,3,10)
  }
  weave(c,w,h,.18,5)
  // Staggered loops of yarn along the crimson jacquard foot.
  c.lineWidth=1.35;c.strokeStyle='#fff5c33d'
  c.beginPath()
  for(let y=1134;y<h;y+=5)for(let x=2;x<w;x+=9){
   c.moveTo(x-4,y);c.lineTo(x,y+6);c.lineTo(x+4,y)
  }
  c.stroke()
 })
 const bump=texture(512,512,(c,w,h)=>{c.fillStyle='#eeeeee';c.fillRect(0,0,w,h);weave(c,w,h,.55,4)})
 bump.wrapS=bump.wrapT=T.RepeatWrapping;bump.repeat.set(3,2.5)
 return mat(0xfffcf8,{name:"Fair Isle",map:fabric,bumpMap:bump,bumpScale:.0019,side:T.DoubleSide,specular:0x130e0b,shininess:12})
}
// Both the first pose and later gestures use the same cloth equation.
// The worker can prepare the first set of normals and bounds in parallel.
export function newQuilt(){
 const quilt=new T.PlaneGeometry(1,1,68,84)
 shapeQuilt(quilt,0)
 return quilt
}
export function shapeQuilt(blanketGeo,k){
 const a=blanketGeo.attributes.position
 for(let j=0;j<85;j++)for(let i=0;i<69;i++){
 const u=i/34-1,t=j/84,side=clamp((abs(u)-.753)/.247),end=clamp((t-.793)/.207)
 // The fold travels along fabric length. A smooth turn doubles the cloth back on itself.
 const s=t*2.28,lag=.074*u+.036*cos(5*u),phase=clamp(k+lag*sin(PI*k))
 const lifting=sin(PI*phase),progress=smooth((phase-.07)/.87)
 const foldAt=-.19+1.048*progress+.021*u*progress
 const d=s-foldAt,rad=.082+.092*lifting
 const turn=Math.sqrt(d*d+rad*rad),flap=.5*(1-d/turn)
 const x=u*1.3-Math.sign(u)*side**2*.24+lifting*.038*sin(5*u+4*t)
 const z=-.382+foldAt+turn-.282*end*end
 const loft=.312*Math.exp(-((x/.379)**2)-((z/.406)**4))
 const ripple=.013*sin(18*u+2*sin(10*t))+.009*cos(37*t+9*u)+.008*sin(39*u+12*t)
 const rise=lifting*(.25+.107*(1-u*u))*(.32+.68*flap)*Math.exp(-Math.max(0,d)*2.7)
 const foldHeight=flap*(.146+.024*cos(7*u+17*t))+.072*Math.exp(-((d/.12)**2))*progress
 const hem=.043*Math.exp(-((t-.023)**2)/.00063)
 const diamond=Math.abs(sin((i/8.46+j/12.0)*PI)*sin((i/8.46-j/12.0)*PI))
 const quiltPuff=.0165*diamond**.81*smooth((.68-t)*12)
 const ridges=.005*sin(62*u+1.7*cos(t*9))*(.3+smooth((t-.61)*12))
 const bedroll=.017*Math.exp(-((t-.654)**2)/.00064)
 const crease=.029*sin(26*t+2.63*sin(3.98*u)+u)*sin(PI*t)+.023*cos(11*u+3.78*sin(7*t))+.016*sin(18*u+29*t+1.72*sin(19*t))
 const gathering=1-.68*progress
 const y=.791+gathering*(crease+ripple+quiltPuff+ridges)+Math.max(loft,rise)+foldHeight+hem+bedroll-.397*Math.max(side**2*(1-.57*flap),end**2)
 a.setXYZ(j*69+i,x,y,z)
 }
 blanketGeo.computeBoundingSphere();blanketGeo.computeVertexNormals();a.needsUpdate=true
}
// A soft cord runs along each moving edge. Its vertices follow the same grid as the fabric.
export function binding(g,geo,cols,rows){
 const borders=[
  Array.from({length:cols},(_,i)=>i),
  Array.from({length:cols},(_,i)=>i+cols*(rows-1)),
  Array.from({length:rows},(_,j)=>j*cols),
  Array.from({length:rows},(_,j)=>j*cols+cols-1)
 ]
 const ropes=borders.map((path,index)=>{
  const seg=7,edges=[],data=new Float32Array(path.length*seg*3),uv=new Float32Array(path.length*seg*2)
  for(let i=0;i<path.length;i++)for(let j=0;j<seg;j++){
   const a=i*seg+j,b=i*seg+(j+1)%seg
   if(i)edges.push(a-seg,b-seg,b,b,a,a-seg)
   uv[2*a]=i/path.length;uv[2*a+1]=j/seg
  }
  const tube=new T.BufferGeometry()
  tube.setAttribute('position',new T.BufferAttribute(data,3));tube.setAttribute('uv',new T.BufferAttribute(uv,2));tube.setIndex(edges)
  const o=mesh(g,tube,index===1?velour:braid);o.raycast=()=>{};o.material.side=T.DoubleSide
  const a=v(),b=v(),t=v(),n=v(),m=v()
  return ()=>{
   const pos=geo.attributes.position,normal=geo.attributes.normal
   for(let i=0;i<path.length;i++){
    t.fromBufferAttribute(pos,path[Math.min(i+1,path.length-1)]).sub(a.fromBufferAttribute(pos,path[Math.max(i-1,0)])).normalize()
    a.fromBufferAttribute(pos,path[i]);n.fromBufferAttribute(normal,path[i]);m.crossVectors(t,n).normalize()
    const r=index<2?.014:.009
    for(let j=0;j<seg;j++){
     const q=j*tau/seg
     b.copy(a).addScaledVector(n,r*cos(q)).addScaledVector(m,r*sin(q))
     b.toArray(data,(i*seg+j)*3)
    }
   }
   tube.attributes.position.needsUpdate=true;tube.computeVertexNormals();tube.computeBoundingSphere()
  }
 })
 return ()=>ropes.forEach(f=>f())
}

export function sideboard(cabinet){
 cabinet.name='10 • Nightstand'
 // Actual joined cabinet shell. Nothing solid remains inside a drawer when it opens.
 const p=group(cabinet);p.rotation.y=PI/2
 for(const s of [-1,1]){
  panel(p,flute,.076,1.095,1.095,.604*s,.591,.008,.037,.019)
  panel(p,brass,.023,1.029,.036,.605*s,.58,.569,.01)
  for(const z of [-.493,.451]){
   cyl(p,brass,.065,.048,.129,.527*s,.073,z,20)
   cyl(p,ebony,.057,.063,.03,.527*s,.025,z,20)
  }
 }
 panel(p,ebony,1.249,1.009,.053,0,.581,-.489,.039,.007)
 for(let j=0;j<=3;j++){
  const y=.095+j*.33
  platform(p,j===0?rosewood:ebony,1.16,1.039,j===0?.079:.022,0,y-(j===0?.028:0),.012,.044,.008,3)
  panel(p,j===0?brass:welt,1.173,.018,.028,0,y,.553,.008)
 }
 platform(p,rosewood,1.359,1.194,.103,0,1.119,0,.101,.021)
 platform(p,brass,1.352,1.189,.02,0,1.152,0,.095,.006)
 platform(p,oak,1.337,1.182,.038,0,1.174,0,.092,.011)
 const matPad=platform(p,lagoon,1.171,1.032,.014,0,1.197,0,.083,.004)
 rim(p,champagne,1.134,.984,.072,.003,0,1.205,0,.003).rotation.x=-PI/2
 // Turned ceramic lamp base and pierced linen shade.
 const lamp=group(cabinet,0,1.199,.055)
 lamp.name='Bedside lamp';lamp.userData.keep=true
 shade(lamp,.637,.553,0,.008,0,.7).rotation.x=-PI/2
 lathe(lamp,brass,[[0,.005],[.186,.005],[.191,.019],[.181,.035],[.151,.045],[.147,.06],[0,.061]],0,0,0,46)
 lathe(lamp,deepTeal,[[.125,.045],[.121,.081],[.088,.125],[.085,.146],[.115,.187],[.112,.215],[.091,.242],[.054,.271],[.041,.323]],0,0,0,46)
 for(const [y,r] of [[.084,.118],[.141,.088],[.187,.113],[.242,.094],[.309,.048]])polarRing(lamp,champagne,r,.006,0,y,0,44,6).rotation.x=PI/2
 cyl(lamp,brass,.028,.047,.204,0,.396,0,24)
 ellipsoid(lamp,gloss,0,.483,0,.081,.118,.081,24)
 const linen=texture(1024,256,(c,w,h)=>{
  const grad=c.createLinearGradient(0,0,0,h)
  for(const [s,k] of [[0,'#bb916a'],[.09,'#deb886'],[.47,'#fff8d1'],[.93,'#f3deb1'],[1,'#bb8a54']])grad.addColorStop(s,k)
  c.fillStyle=grad;c.fillRect(0,0,w,h);weave(c,w,h,.104,4)
  for(let j=0;j<32;j++){
   const x=j*32
   c.fillStyle='#6e432a25';c.fillRect(x,0,6,h)
   c.fillStyle='#e7c37b99';starPath(c,x+16,210,11);c.fill()
  }
 })
 const fmt=lit(0xffdfae,{map:linen,side:T.DoubleSide})
 const shadeMesh=grid(lamp,fmt,160,12,(u,t,i,j)=>{
  const q=u*tau,r=.276-.124*t+.009*cos(32*q)-.008*sin(PI*t)
  return [r*sin(q),.374+.342*t,r*cos(q),u,t]
 })
 shadeMesh.name='Reading lamp • Light switch';shadeMesh.userData.keep=true
 for(const [y,r] of [[.374,.282],[.716,.157]])polarRing(lamp,brass,r,.0113,0,y,0,96,8).rotation.x=PI/2
 for(let j=0;j<3;j++){
  const a=tau*j/3
  rod(lamp,brass,v(0,.53,0),v(.153*sin(a),.713,.153*cos(a)),.004)
 }
 ellipsoid(lamp,champagne,0,.728,0,.033,.039,.033)
 for(let k=0;k<14;k++)ellipsoid(lamp,champagne,.133,.397-.011*k,.093,.004,.007,.004,6)
 ellipsoid(lamp,brass,.133,.231,.093,.014,.027,.014,16)
 const bulb=point(lamp,0xffbf73,2.37,3.16,.118,.451,0)
 const shine=glow(lamp,0xffac62,1.116,.173,.514,.114,.39)
 // Notebook, turned pencil and embossed bookmark lie on the far edge of the desktop.
 const memo=group(p,.368,1.208,.138);memo.rotation.y=.128
 platform(memo,oxblood,.312,.479,.022,0,.016,0,.019,.008)
 platform(memo,enamel,.289,.451,.025,.007,.035,0,.009,.004)
 platform(memo,claret,.321,.476,.023,0,.058,0,.022,.007)
 rim(memo,brass,.268,.419,.019,.003,0,.071,0,.003,4).rotation.x=-PI/2
 seal(memo,champagne,.083,.006,.018,.072,-.033,8).rotation.x=-PI/2
 box(memo,brass,.011,.007,.456,-.112,.07,0)
 box(memo,evergreen,.024,.012,.158,.081,.036,.216)
 rod(memo,brass,v(-.094,.086,.141),v(.162,.087,.095),.011)
 rod(memo,steel,v(-.153,.086,.151),v(-.094,.086,.141),.002,.011)
 combine(lamp,true)
 return {readingLamp:lamp,shade:shadeMesh,bulb,shine}
}
export function drawerParts(d,i){
 const p=group(d);p.rotation.y=PI/2
 platform(p,walnut,1.075,.756,.031,0,-.137,-.394,.019,.01)
 for(const s of [-1,1]){
  panel(p,flute,.037,.256,.755,.536*s,-.015,-.401,.015,.007)
  panel(p,brass,.043,.017,.759,.536*s,.111,-.399,.008,.004)
  panel(p,pewter,.009,.04,.722,.554*s,-.063,-.394,.004,.002)
 }
 panel(p,flute,1.045,.232,.045,0,-.025,-.758,.021,.009)
 panel(p,walnut,1.131,.304,.091,0,0,-.007,.046,.021)
 bezel(p,brass,1.054,.244,.05,.012,.02,0,0,.039,5)
 panel(p,rosewood,1.019,.2,.022,0,0,.046,.046,.011)
 for(const s of [-1,1]){
  const x=s*.203
  stud(p,welt,.05,x,0,.067,.028,18)
  stud(p,brass,.035,x,0,.095,.063,20)
  stud(p,ebony,.012,x,0,.137,.012,6)
  for(let j of [-1,1])stud(p,copper,.013,s*.459,.058*j,.056,.012,9)
 }
 rod(p,brass,v(-.225,0,.125),v(.225,0,.125),.021,.021,18)
 rod(p,deepTeal,v(-.145,0,.125),v(.145,0,.125),.022,.022,20)
 for(const s of [-1,1])for(let j=-1;j<=1;j++)rod(p,champagne,v(s*.14+j*.012,0,.125),v(s*.14+j*.012+.005,0,.125),.024,.024,14)
 seal(p,champagne,.049,.009,-.354,0,.059,5,.52)
 words(p,.156,.093,.346,0,.059,[[['点心','糖果','巧克力'][i],.5,.52,.61]],null,320,true)
}

// Tied fringe. Each knot is sampled along the same moving edge as the hem.
// An indexed mesh keeps the entire row in two draw calls.
export function makeFringe(geo){
 const knots=[],seed=dice(827746)
 const data=[],idx=[],uv=[]
 for(let i=0;i<67;i++){
  const x=i+1,id=84*69+x,phase=i*2.4,length=.141+seed()*.043
  const first=data.length/3
  for(let k=0;k<7;k++){
   const n=k===0?10:5,b=(k-1)*tau/6,extra=.979+.062*seed()
   for(const [j,[r,y]] of [[.006,0],[.011,.017],[.015,.027],[.009,.042],[.008,.062],[.017,.101],[.021,length],[.014,length+.007],[.001,length+.009]].entries()){
    for(let l=0;l<n;l++){
     const a=l*tau/n+b*.31,d=k===0?0:r*.86
     const q=r*(k===0?.92:.329)
     const t=data.length/3
     data.push(q*sin(a)+d*sin(b),-y*extra,q*cos(a)+d*cos(b))
     uv.push(l/n,j/8)
     if(j){
      const next=l+1===n?t-n+1:t+1
      idx.push(t-n,t,next,next,next-n,t-n)
     }
    }
   }
  }
  knots.push({start:first,end:data.length/3,id,phase})
 }
 const g=new T.BufferGeometry()
 g.setIndex(idx);g.setAttribute('position',new T.Float32BufferAttribute(data,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 const packed={g,data:new Float64Array(data),knots}
 shapeFringe(geo,packed,0)
 return packed
}
function shapeFringe(geo,{g,knots,data},k){
  const pos=geo.attributes.position,a=g.attributes.position
  for(const {start,end,id,phase} of knots){
   const x=pos.getX(id),y=pos.getY(id),z=pos.getZ(id)
   const swing=sin(phase+k*3),fall=.146+.105*cos(phase+k*2)
   for(let j=start;j<end;j++){
    const h=-data[j*3+1]
    a.setXYZ(j,x+data[j*3]+.084*h*swing,y-h,z+.012+data[j*3+2]+h*fall)
   }
  }
  if(!g.attributes.normal)g.computeVertexNormals()
  g.computeBoundingSphere();a.needsUpdate=true
}
export function fringe(duvet,geo,packed=makeFringe(geo)){
 const root=group(duvet)
 root.name='Knotted fringe'
 mesh(root,packed.g,wool(0xf9d196)).raycast=()=>{}
 return k=>shapeFringe(geo,packed,k)
}

// Static components are independent of the sleep, lamp and drawer controls.
// The worker and the synchronous fallback use this one assembly recipe.
export function furniture(){
 const root=new T.Group(),berth=group(root,-2.48,0,-1.31)
 bedstead(berth)
 const bear=teddy(root,-1.94,.675,-1.86,1.295)
 bear.rotation.y=.37
 const sleeper=teddy(berth,0,0,.24,.84,true)
 sleeper.rotation.x=-1.48;sleeper.userData.keep=true
 combine(berth,true)
 const quilt=quiltCloth(),cabinet=group(root,-3.052,0,.94),lamp=sideboard(cabinet)
 const frames=[]
 for(let j=0;j<3;j++){
  const frame=group(root,-2.496,.26+j*.33,.94)
  frame.name=['Pastries','Fruit sweets','Chocolate'][j]
  drawerParts(frame,j);combine(frame,true)
  frames.push(frame)
 }
 combine(cabinet,true)
 return {root,berth,bear,sleeper,cabinet,...lamp,frames,quilt}
}
