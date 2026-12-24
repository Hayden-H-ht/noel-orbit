import * as T from 'three'
import {PI,tau,sin,cos,v,group,mat,lit,box,tube,glow,mesh,cyl,texture} from './world.js'
import {grid,rod,stud,lathe,dice,ellipsoid,polarRing,seal,panel} from './joinery.js'
import {goldFoil,champagne,brass,welt,copper,rosewood,pewter,claret,deepTeal,evergreen,oxblood,holly,milk,railLight,accentLight,pine,sprout,moss,cherry,starPath,weave} from './interior-finishes.js'
import {polestar} from './planetarium.js'
const rnd=dice(82247)
const wine=mat(0x8c0826,{name:'Crimson velvet',specular:0x753c36,shininess:12,side:T.DoubleSide,map:texture(256,256,(c,w,h)=>{
 c.fillStyle='#efedef';c.fillRect(0,0,w,h);weave(c,w,h,.123,3)
})})
const braid=mat(0xe3a04b,{specular:0xffe699,shininess:53})
const twinkle=lit(0xffdf8f)
twinkle.color.multiplyScalar(2.34)
const beadG=new T.SphereGeometry(1,8,6)
function bead(p,m,x,y,z,r){const o=mesh(p,beadG,m,x,y,z);o.scale.setScalar(r);return o}
function tassel(p,x,y,z,s=1){
 const g=group(p,x,y,z);g.scale.setScalar(s)
 lathe(g,brass,[[.069,-.361],[.079,-.352],[.04,-.125],[.031,-.054],[.026,-.042],[0,-.042]],0,0,0,26)
 for(let i=0;i<24;i++){
  const a=tau*i/24,r=.076+.011*rnd(),h=.347+.026*rnd()
  rod(g,i%2?braid:champagne,v(.029*sin(a),-.057,.029*cos(a)),v(r*sin(a+.13),-h,r*cos(a+.13)),.006,.009,5)
 }
 ellipsoid(g,braid,0,-.042,0,.058,.072,.057)
 for(let j of [-1,0,1])polarRing(g,champagne,.051,.006,0,-.089+j*.011,0,25,5).rotation.x=PI/2
}
function tiedVelvet(p,s){
 const g=group(p,s*3.276,2.161,-3.469);g.name=(s>0?'R':'L')+' • Velvet drape'
 function fold(u,t){
  const d=t-.48,r=Math.abs(d)*2
  const w=.262+(d>0?.64:.38)*r**.88
  const angle=(7.36*u+.073*sin(7*t+4*u)+.136*sin(t*11+u))*tau
  const relief=sin(angle)*(.022+r*.031)+.017*sin(angle*2)*r+.018*cos(angle*.46)*r
  return [s*(.165-(1-u)*w-.028*cos(9*t)),-1.192+t*2.546+.023*cos(7*u*tau)*(1-t)**9,.024+relief+.051*cos(PI*d)+.134*u]
 }
 grid(g,wine,122,63,fold,s<0)
 for(const u of [.005,.026,.977]){
  tube(g,u===.026?copper:braid,Array.from({length:52},(_,j)=>v(...fold(u,j/51)).add(v(0,0,.007))),.007,false,58)
 }
 for(let i=0;i<3;i++){
  const path=[]
  for(let k=0;k<=34;k++){
   const t=k/34
   path.push(v(s*(.27-.46*t),.203-.299*t-.063*sin(t*PI)+.022*i,.249+.106*sin(t*PI)+.01*sin(33*t+i)))
  }
  tube(g,i%2?braid:champagne,path,.014,false,42)
 }
 const knot=group(g,-s*.182,-.073,.247)
 polarRing(knot,champagne,.051,.014,0,0,0,32)
 ellipsoid(knot,brass,0,0,0,.023,.034,.024)
 for(const u of [-1,1]){
  const h=.184+.038*u
  tube(knot,brass,[v(),v(.059*u,-.072,.047),v(.058*u,-h,.032)],.011,false,16)
  tassel(knot,.058*u,-h,.032,.852)
 }
}
function bell(p,x,y,z,size,a){
 const g=group(p,x,y,z);g.scale.setScalar(size);g.rotation.set(.31,0,a)
 lathe(g,goldFoil,[[.075,-.123],[.105,-.124],[.114,-.116],[.111,-.106],[.093,-.092],[.076,-.032],[.072,.035],[.057,.076],[.024,.092],[0,.092]],0,0,0,44)
 lathe(g,welt,[[.099,-.124],[.067,-.064],[0,.019]],0,0,0,32).material.side=T.DoubleSide
 for(const y of [-.078,-.065,.026,.035])polarRing(g,champagne,y>0?.074:.091,.004,0,y,0,36,6).rotation.x=PI/2
 ellipsoid(g,brass,0,-.108,0,.032,.033,.032)
 for(let i=0;i<12;i++){const a=i*PI/6;bead(g,champagne,.079*sin(a),-.04,.079*cos(a),.007)}
 polarRing(g,brass,.026,.007,0,.107,0,18)
}
export function ribbon(p,x,y,z,size){
 const g=group(p,x,y,z);g.scale.setScalar(size)
 for(const s of [-1,1]){
  function loop(u,t){
   const a=t*tau,k=sin(u*PI*.73),h=.055+.118*k
   return [s*(u*.346+.033*k*sin(a)),h*cos(a)+.082*u+.046*sin(4*u)+.013*cos(3*a),.005+.116*k*sin(a)+.025*sin(3*a)*u+.059*u]
  }
  grid(g,wine,24,36,loop,s<0)
  tube(g,copper,Array.from({length:41},(_,i)=>v(...loop(1,i/41))),.006,true,48)
  const tail=(u,t)=>[s*(.011+.21*sin(1.96*t)+.094*t+(u-.5)*(.091+.103*t)),-.487*t+.098*(1-Math.abs(u*2-1))*t**6+.053*u*t,.031+.052*sin(t*7+u)+.037*cos(u*tau)]
  grid(g,wine,12,31,tail)
  for(const u of [.04,.968])tube(g,welt,Array.from({length:29},(_,i)=>v(...tail(u,i/28))),.004,false,30)
  tube(g,brass,[v(),v(s*.048,-.118,.128),v(s*.109,-.23+s*.033,.171)],.008,false,12)
  bell(g,s*.109,-.313+s*.037,.19,1.053+s*.079,.22*s)
 }
 g.rotation.y=-Math.sign(x)*.555
 ellipsoid(g,wine,0,.029,.067,.084,.102,.091)
 for(const s of [-1,1])tube(g,claret,[v(s*.06,.093,.085),v(s*.043,.017,.153),v(s*.049,-.051,.076)],.007)
}
const spruceMap=texture(512,384,(c,w,h)=>{
 c.lineCap='round'
 const line=(x,y,X,Y,k,d)=>{c.strokeStyle=k;c.lineWidth=d;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
 line(9,195,482,189,'#795328',6)
 for(let i=0;i<124;i++){
  const t=rnd(),x=6+t*443,r=(1-t*.67)*(49+106*rnd())
  line(x,193,x+r*(.61+.36*rnd()),193+r*(rnd()>.5?1:-1)*(.66+.66*rnd()),['#0a3023','#236245','#0c482c','#335f38','#6e8947','#3f7246','#2f5938'][i%7],2+rnd()*3)
 }
})
const leaf=mat(0xffffff,{map:spruceMap,side:T.DoubleSide,alphaTest:.34,specular:0x10170b})
function cone(p,x,y,z,r){
 const g=group(p,x,y,z);g.scale.setScalar(r);g.rotation.x=.54;g.rotation.z=-.42
 ellipsoid(g,rosewood,0,0,0,.071,.145,.071,12)
 for(let j=0;j<6;j++){
  const t=j/6
  for(let i=0;i<7;i++){
   const a=tau*i/7+j*.4,d=.067*sin((.15+.86*t)*PI)
   const s=group(g,d*cos(a),.085-.22*t,d*sin(a));s.rotation.y=-a
   const o=ellipsoid(s,(i+j)%3===0?copper:welt,0,0,0,.021,.054,.034,7);o.rotation.z=.736
  }
 }
}
export function winterTrims(root){
 for(const sign of [-1,1]){
  tiedVelvet(root,sign)
  const swag=group(root);swag.name='Fir & bells '+sign
  const path=t=>v(sign*(2.346+.881*Math.min(1,t*2.76)+.062*sin(t*8)),3.465-.234*cos(PI*t*1.51)+.059*sin(11*t),-3.168+4.583*t)
  const points=[]
  for(let i=0;i<=66;i++){
   const t=i/66,p=path(t);points.push(p)
   const g=group(swag,...p.toArray())
   for(let j=0;j<6;j++){
    const a=j*2.4+t*12.18,h=.055+.091*rnd(),f=.213+.123*rnd()
    const twig=mesh(g,new T.PlaneGeometry(f*1.44,f*.81),leaf,-sign*.024,h*cos(a),h*sin(a))
    twig.rotation.order='YXZ'
    twig.rotation.y=-1.09*sign+.93*sin(a);twig.rotation.z=.723*cos(a)+.58*rnd()
    twig.rotation.x=rnd()*PI
   }
   if(i%9===2)cone(g,-sign*.146,-.049,.101,.803)
   if(i%5===1)for(let k=0;k<5;k++)bead(g,cherry,-sign*(.126+.046*cos(k*2.51)),.047*sin(k*2.51),.126+.016*rnd(),.027+rnd()*.015)
   if(i%2===0){
    const q=v(-sign*(.14+.055*rnd()),.104*cos(i*1.271),.117+.092*sin(i*.873))
    bead(g,i%6?twinkle:milk,...q.toArray(),.016+.009*rnd());glow(g,0xff962a,.39,...q.toArray(),.63)
   }
  }
  tube(swag,evergreen,points,.096,false,69)
  ribbon(swag,sign*2.936,3.429,-1.174,1.028)
  for(const [x,z,y,size] of [[2.892,-1.442,2.867,.151],[3.099,-.588,2.948,.088]]){
   const a=group(swag,x*sign,y,z);a.rotation.y=-sign*.36
   rod(a,brass,v(0,size*.8,0),v(0,.694,0),.0038)
   for(let j=0;j<12;j++)bead(a,champagne,0,size+.04*j,0,.009)
   polestar(a,size)
  }
 }
}
