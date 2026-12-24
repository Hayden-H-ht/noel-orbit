import * as T from 'three'
import {PI,tau,sin,cos,v,group,box,mesh,cyl,plane,lit,mat,glow,texture,tube,combine} from './world.js'
import {rim,bezel,panel,platform,stud,ellipsoid,rod,lathe,polarRing,seal,cornerBolts,words,shade,dice} from './joinery.js'
import {walnut,rosewood,ebony,brass,champagne,copper,pewter,welt,porcelain,enamel,deepTeal,bottle,steel,gunmetal,rubber,claret,warm,milk,signal,chilly,ruby,leather,cognac,lagoon,railLight,vaultLight,accentLight,starPath,circle,round} from './interior-finishes.js'
import {gauge,binnacle} from './brassworks.js'
import {opening} from './observatory.js'
const rand=dice(42107)
const cool='#8ef3de',apricot='#ffc180',ivory='#effffb'
const dialInk=mat(0x10212a,{specular:0x1d3a41})
function face(c,w,h,key){
 c.fillStyle='#041420';c.fillRect(0,0,w,h)
 const g=c.createRadialGradient(w*.45,h*.69,7,w*.45,h*.69,w*.52)
 g.addColorStop(0,'#104349');g.addColorStop(1,'#04101b');c.fillStyle=g;c.fillRect(0,0,w,h)
 c.strokeStyle='#24505a';c.lineWidth=1
 for(let x=0;x<w;x+=32){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}
 for(let y=0;y<h;y+=32){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}
 function line(x,y,a,b,col,width=2){
  c.beginPath();c.strokeStyle=col;c.lineWidth=width;c.moveTo(x,y);c.lineTo(a,b);c.stroke()
 }
 function type(txt,x,y,col=cool,size=21){
  c.fillStyle=col;c.font='bold '+size+'px Consolas, monospace';c.fillText(txt,x,y)
 }
 type(['METEOR   /   RADIANT','EARTH   /   ORBIT  01','FLIGHT   /   E.V.A.','LUNA   /   RELAY','METEOR   /   AMPLITUDE'][key+2],23,33,ivory,23)
 type('N O E L    +    1 2 . 2 5',447,33,apricot,18)
 line(20,49,747,49,'#428889')
 if(Math.abs(key)===1){
  const cx=230,cy=177,sz=85
  for(let i=0;i<4;i++){
   c.beginPath();c.strokeStyle=i===3?apricot:'#488899';c.lineWidth=i===3?2:1.6
   c.ellipse(cx,cy,sz+22+i*25,44+i*10,-.31,0,tau);c.stroke()
  }
  const g=c.createRadialGradient(204,131,8,cx,cy,89)
  g.addColorStop(0,key<0?'#3f96b8':'#aaa68d');g.addColorStop(1,'#102636')
  circle(c,cx,cy,sz);c.fillStyle=g;c.fill();c.strokeStyle=cool;c.lineWidth=3;c.stroke()
  c.save();c.translate(cx,cy);c.rotate(.25)
  for(let j=-3;j<=3;j++){
   c.beginPath();c.strokeStyle='#b9fff5a6';c.lineWidth=1
   c.ellipse(0,0,sz*(Math.abs(j)+.1)/4,sz,0,0,tau);c.stroke()
   const a=sz*j/4,x=Math.sqrt(sz*sz-a*a)
   line(-x,a,x,a,'#ade7f196',1.4)
  }
  c.restore()
  for(let i=0;i<3;i++){
   circle(c,358-i*123,84+i*82,6);c.fillStyle=apricot;c.fill()
  }
  type(key<0?'ALTITUDE':'RANGE',458,96,cool,20)
  type(key<0?'408.25 KM':'384 400 KM',456,142,ivory,42)
  type(key<0?'VELOCITY   7.67 KM/S':'PHASE    + 68.3°',458,185,apricot,21)
  for(let j=0;j<38;j++){
   c.fillStyle=j>31?'#143742':j%5?cool:ivory
   c.fillRect(458+7.15*j,227,4,22+6*sin(j*2.91))
  }
 }else{
  for(let i=0;i<76;i++){
   const x=23+rand()*714,y=65+rand()*198
   circle(c,x,y,rand()*1.8+.4);c.fillStyle='#91edea';c.fill()
  }
  for(let i=0;i<3;i++){
   let col=i===1?apricot:i===2?'#7fadc5':cool
   c.strokeStyle=col;c.lineWidth=2.4;c.beginPath()
   for(let j=0;j<=325;j++){
    const amp=14+25*Math.exp(-((j-212)**2)/1108)+32*Math.exp(-((j-61)**2)/533)
    const y=164+(i-1)*31+amp*(sin(j*.062+i*3.5)+sin(j*.134+i*3.2)*.43+sin(j*1.74)*.21)
    c.lineTo(j*1.6+20,y)
   }
   c.stroke()
  }
  line(560,63,560,259,'#37767a')
  type('TRACKING',591,104,apricot)
  type('流 星 雨',588,163,ivory,36)
  type('ACTIVATE',593,215,cool,24)
 }
 for(let y=1;y<h;y+=4){c.fillStyle='#000b1220';c.fillRect(0,y,w,1)}
}
function dial(parent,x,y,z,kind){
 const a=group(parent,x,y,z)
 stud(a,gunmetal,.092,0,0,0,.044,32);polarRing(a,brass,.084,.009,0,0,.021,38,6)
 stud(a,dialInk,.076,0,0,.017,.025,28)
 for(let i=0;i<=14;i++){
  const t=(i-7)*.278
  box(a,i<13?milk:ruby,.0037,i%2?.011:.017,.003,.06*sin(t),.06*cos(t),.031).rotation.z=-t
 }
 const m=group(a,0,0,.034);m.rotation.z=kind
 box(m,warm,.006,.07,.005,0,.018,0);stud(a,copper,.012,0,0,.039)
}
function switches(a,j){
 const m=group(a)
 for(let k=0;k<9;k++){
  const x=(k-4)*.086
  panel(m,rubber,.073,.058,.021,x,-.232,.051,.011,.005,2)
  panel(m,(k+j+3)%4?pewter:claret,.059,.04,.02,x,-.232,.067,.008,.004,2)
  if(k%2)box(m,k===3?signal:warm,.027,.005,.007,x,-.224,.079)
 }
 for(const s of [-1,1]){
  gauge(m,.547*s,.088,.049,.81*s+.31*j)
  for(let k=-1;k<2;k++){
   const x=.547*s+k*.052
   stud(m,rubber,.021,x,-.099,.046,.022)
   rod(m,pewter,v(x,-.099,.056),v(x,-.099+.018*s,.093),.006)
   stud(m,k===1?ruby:enamel,.009,x,-.099+.018*s,.094,.015)
  }
  for(let k=-1;k<=1;k++)box(m,k===s?signal:accentLight,.039,.016,.007,.552*s+k*.059,-.214,.048)
 }
}
function exitSign(p,fixtures){
 const g=fixtures.airlock=group(p,0,1.06,.135)
 g.userData.keep=true;g.name='EVA • 出舱';g.rotation.x=-.24;g.scale.set(.837,.813,.803)
 for(const s of [-1,1]){
  stud(g,gunmetal,.065,s*.549,-.047,-.024,.102,24)
  rod(g,brass,v(.45*s,-.044,-.045),v(.45*s,-.205,-.214),.031,.033)
 }
 panel(g,gunmetal,1.142,.42,.112,0,0,0,.128,.022,10)
 bezel(g,brass,1.128,.402,.11,.029,.05,0,0,.042)
 rim(g,signal,1.072,.351,.09,.012,0,0,.065)
 panel(g,dialInk,1.044,.326,.036,0,0,.058,.086,.016,9)
 const map=typeof document==='undefined'?new T.Texture():exitMap()
 if(typeof document==='undefined')map.userData.exit=true
 plane(g,lit(0xffffff,{alphaTest:.3,map}),1.047,.326,0,0,.078)
 combine(g,true)
}
export function exitMap(){
 return texture(1024,304,(c,w,h)=>{
  round(c,0,0,w,h,76);c.clip()
  const gr=c.createLinearGradient(0,0,0,h)
  gr.addColorStop(0,'#12545c');gr.addColorStop(.48,'#08343c');gr.addColorStop(1,'#052636')
  c.fillStyle=gr;c.fillRect(0,0,w,h)
  c.lineWidth=10;c.strokeStyle=cool;c.lineCap='round';c.lineJoin='round'
  circle(c,182,152,98);c.stroke()
  c.beginPath();c.moveTo(182,200);c.lineTo(182,95);c.moveTo(129,145);c.lineTo(182,92);c.lineTo(235,145);c.stroke()
  c.fillStyle=ivory;c.font='bold 170px Microsoft YaHei, sans-serif';c.fillText('出 舱',359,188)
  c.fillStyle=cool;c.font='bold 35px Consolas, monospace';c.fillText('E V A   /   0 1',373,256)
  for(let i=0;i<3;i++){c.fillStyle=i===0?'#91ffe5':'#54aeab';c.fillRect(862,88+i*50,72,26)}
 })
}
export function bridge(root,fixtures){
 const h=group(root,0,2.139,-3.968);h.name='03 • Bay window'
 const w=7.12,height=3.227,r=.858
 opening(h,deepTeal,8.09,4.33,w,height,r,0,-.1,1.33,.203)
 const track=(m,offs,b,d,z)=>bezel(h,m,w+offs*2,height+offs*2,r+offs,b,d,0,0,z,22)
 track(steel,.177,.31,.26,.055)
 track(enamel,.128,.22,.36,.118)
 track(copper,.12,.17,.12,.299)
 track(walnut,.106,.125,.119,.336)
 track(brass,.046,.038,.081,.398)
 track(rubber,-.012,.078,.386,.177)
 rim(h,railLight,w-.031,height-.031,r-.015,.0132,0,0,.385,.016,25)
 track(steel,-.089,.099,.174,.156)
 rim(h,pewter,w-.217,height-.217,r-.108,.033,0,0,.227,.042,20)
 track(deepTeal,-.179,.095,.384,-.035)
 rim(h,chilly,w-.38,height-.38,r-.19,.009,0,0,.172,.008,24,6)
 track(gunmetal,-.253,.064,.335,-.093)
 // Place trim at the mitres and outside the clear viewing cone.
 for(const s of [-1,1]){
  for(let i=0;i<9;i++){
   const a=PI/2*(i+.5)/9
   const x=s*(w/2-r+(r+.107)*cos(a)),y=height/2-r+(r+.107)*sin(a)
   const pad=group(h,x,y,.407);pad.rotation.z=s*(a-PI/2)
   if(i===1||i===7){
    panel(pad,brass,.106,.197,.053,0,0,0,.018,.01)
    panel(pad,welt,.065,.134,.021,0,0,.024,.019,.007,4)
    stud(pad,champagne,.015,0,.047,.04);stud(pad,champagne,.015,0,-.047,.04)
   }else stud(pad,champagne,.014,0,0,0,.043,6)
  }
  for(let i=0;i<3;i++){
   const g=group(h,3.5*s,-.58+i*.61,.395)
   bezel(g,brass,.135,.434,.061,.034,.05,0,0,0,5)
   panel(g,gunmetal,.117,.4,.04,0,0,0,.05)
   panel(g,signal,.043,.231,.036,0,0,.024,.022,.005)
  }
 }
 // Faint glints confined to the perimeter of the laminated glass.
 const glass=plane(h,lit(0xffffff,{transparent:true,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false,map:texture(1536,768,(c,W,H)=>{
  const g=c.createLinearGradient(0,0,0,H)
  for(const [y,value] of [[0,'#85d6ff44'],[.21,'#93b3ec05'],[.39,'#3273bf00'],[.76,'#167bcc03'],[1,'#4791fc2d']])g.addColorStop(y,value)
  c.fillStyle=g;c.fillRect(0,0,W,H)
  for(const [x,a] of [[139,.031],[262,.018],[1332,.022],[1240,.012]]){
   c.save();c.translate(x,0);c.transform(1,0,-.44,1,0,0)
   const p=c.createLinearGradient(0,0,102,0)
   p.addColorStop(0,'rgba(204,228,255,'+a+')');p.addColorStop(1,'rgba(120,203,250,0)')
   c.fillStyle=p;c.fillRect(0,0,102,H);c.restore()
  }
 })}),w-.128,height-.11,0,0,.002)
 glass.renderOrder=-1
 const base=group(root,0,0,-3.49);base.name='04 • Flight deck'
 platform(base,steel,7.15,.922,.172,0,.099,-.018,.132,.028)
 panel(base,rubber,7.051,.69,.78,0,.385,-.044,.146,.039)
 platform(base,walnut,7.176,.97,.147,0,.714,-.034,.183,.038,10)
 platform(base,brass,7.161,.976,.036,0,.681,-.033,.176,.009,10)
 for(let i=-2;i<=2;i++){
  const g=group(base,i*1.36,0,0)
  panel(g,rosewood,1.342,.574,.131,0,.406,.327,.097,.031)
  panel(g,leather,1.263,.487,.054,0,.409,.409,.088,.014)
  bezel(g,copper,1.189,.423,.069,.022,.024,0,.402,.431,5)
  panel(g,gunmetal,1.063,.318,.038,0,.397,.433,.076,.007)
  if(i){
   for(let j=-9;j<=9;j++){
    const x=j*.051
    box(g,j===-9||j===9?brass:steel,.022,.246,.022,x,.393,.463).rotation.y=.36
    if(j%4===0)box(g,accentLight,.008,.151,.007,x+.018,.397,.46)
   }
  }else{
   for(const j of [-1,1])for(let k=0;k<4;k++)box(g,k===2?warm:pewter,.159,.015,.02,.354*j,.325+k*.045,.464)
   words(g,.463,.218,0,.397,.459,[['NOEL',.5,.325,.392],['O R B I T',.5,.755,.19]],null,512)
  }
  cornerBolts(g,champagne,1.155,.359,0,.405,.451)
  panel(g,accentLight,.74,.019,.018,0,.094,.443,.008,.003)
  const desk=group(g,0,.966,.018+.049*i*i)
  desk.rotation.order="YXZ";desk.rotation.y=-.09*i;desk.rotation.x=-.685
  panel(desk,steel,1.358,.692,.158,0,.015,-.047,.075,.035)
  panel(desk,gunmetal,1.308,.618,.043,0,.006,.021,.059,.01)
  if(i){
   const a=group(desk,0,.052,.052);a.userData.keep=true
   a.name='Meteor control '+i;fixtures.panels.push(a)
   panel(a,brass,.943,.426,.073,0,0,-.011,.055,.019)
   panel(a,rubber,.91,.399,.047,0,0,.013,.048,.012)
   plane(a,lit(0xffffff,{map:texture(768,294,(c,W,H)=>face(c,W,H,i))}),.852,.332,0,0,.04)
  }else exitSign(g,fixtures)
  if(i)switches(desk,i)
 }
 binnacle(base,fixtures)
}
