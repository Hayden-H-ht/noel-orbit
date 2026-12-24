import * as T from 'three'
import {PI,tau,sin,cos,v,group,mat,lit,box,tube,glow,mesh,cyl,texture,plane,point,combine} from './world.js'
import {grid,rod,stud,lathe,dice,ellipsoid,polarRing,seal,panel,bezel,platform} from './joinery.js'
import {goldFoil,champagne,brass,welt,copper,rosewood,pewter,claret,deepTeal,evergreen,oxblood,holly,milk,railLight,accentLight,pine,sprout,moss,cherry,starPath,weave,gunmetal,ebony,circle} from './interior-finishes.js'
const amber=lit(0xffc450);amber.color.multiplyScalar(1.95)
const porcelain=lit(0xffe5aa)
const face=texture(512,512,(c,w,h)=>{
 c.translate(256,256)
 const g=c.createRadialGradient(0,0,20,0,0,260)
 g.addColorStop(0,'#fff7db');g.addColorStop(.71,'#ffd393');g.addColorStop(1,'#a75b25')
 c.fillStyle=g;c.fillRect(-256,-256,512,512)
 c.fillStyle='#503015';c.strokeStyle='#6e4021';c.lineWidth=4
 for(const r of [169,234,243]){circle(c,0,0,r);c.stroke()}
 c.font='bold 43px Georgia';c.textAlign='center';c.textBaseline='middle'
 for(let j=0;j<60;j++){
  const a=j*tau/60
  c.save();c.rotate(a)
  if(j>20&&j<27)c.fillStyle='#ce3b28'
  c.fillRect(-3,-223,6,j%5?19:42)
  c.restore()
  if(j%5===0)c.fillText(''+(j===0?12:j/5),132*sin(a),-132*cos(a))
 }
 starPath(c,0,0,84,8,.32);c.fillStyle='#9f5d38';c.fill()
})
const dialMat=lit(0xffffff,{map:face})
export function gauge(parent,x,y,z,angle){
 const a=group(parent,x,y,z)
 stud(a,gunmetal,.111,0,0,0,.055,38)
 polarRing(a,brass,.102,.012,0,0,.025,44,8)
 mesh(a,new T.CircleGeometry(.094,52),dialMat,0,0,.031)
 for(const [k,q] of [angle,angle*2.72].entries()){
  const n=group(a,0,0,.035+k*.005);n.rotation.z=q
  rod(n,ebony,v(0,-.018,0),v(0,k?.084:.059,0),k?.003:.006,.0018,6)
 }
 stud(a,brass,.009,0,0,.043,.008,15)
}
export function binnacle(root,fixtures){
 const b=fixtures.beacon=group(root,0,0,.477);b.userData.keep=true;b.name='Lantern • helm'
 lathe(b,ebony,[[0,.018],[.316,.018],[.334,.063],[.288,.126],[.294,.621],[.31,.679],[.342,.716],[.339,.792],[.31,.819],[0,.819]],0,0,0,60)
 for(const [r,y,w] of [[.333,.081,.023],[.303,.132,.013],[.299,.611,.022],[.344,.714,.02],[.347,.784,.011],[.229,.824,.016],[.175,.843,.017]])polarRing(b,brass,r,w,0,y,0,64,7).rotation.x=PI/2
 cyl(b,accentLight,.299,.299,.445,0,.376,0,52)
 for(let i=-16;i<=16;i++){
  const a=i*PI/32,x=.307*sin(a),z=.307*cos(a)
  const rail=box(b,i%4===0?brass:welt,i%4===0?.035:.02,.458,.033,x,.368,z);rail.rotation.y=a
  if(i%4===0){for(let y of [.178,.569])ellipsoid(b,champagne,x*1.052,y,z*1.052,.011,.011,.011,8)}
 }
 for(let j=1;j<12;j++)polarRing(b,welt,.307,.004,0,.145+.038*j,0,52,4).rotation.x=PI/2
 ellipsoid(b,amber,0,.856,0,.147,.077,.147,28)
 combine(b,true)
 glow(b,0xffad34,1.05,0,.916,.017,.54)
 glow(b,0xff8629,1.34,0,.36,.332,.31)
 for(const s of [-1,1]){
  const trim=group(root,.874*s,0,.518)
  panel(trim,rosewood,.984,.614,.152,0,.369,0,.131,.039,10)
  bezel(trim,brass,.896,.513,.095,.022,.029,0,.377,.081,9)
  panel(trim,ebony,.837,.457,.044,0,.371,.066,.067,.014)
  for(const u of [-1,1])stud(trim,copper,.037,.182*u,.459,.109,.066,18)
  rod(trim,brass,v(-.206,.459,.15),v(.206,.459,.15),.019,.019,18)
  platform(trim,brass,1.211,.272,.045,0,.69,-.012,.113,.016)
  platform(trim,rosewood,1.216,.266,.097,0,.747,-.012,.12,.03)
  for(const z of [.001,.068])box(trim,champagne,.872,.011,.026,0,.784,.106-z,.005)
 }
}
const glass=mat(0x87bfff,{transparent:true,opacity:.17,shininess:108,specular:0xf3ffff,depthWrite:false})
export function readingCorner(root){
 const lamp=group(root,-3.328,2.33,-2.603)
 lamp.name='Pleated reading light'
 const arm=group(lamp);arm.rotation.y=PI/2
 stud(arm,copper,.108,0,-.022,0,.063,36)
 stud(arm,brass,.082,0,-.022,.061,.077,36)
 tube(lamp,brass,[v(.045,-.032,0),v(.117,.217,0),v(.21,.287,0),v(.332,.261,0),v(.366,.147,0)],.014,false,40)
 const shade=group(lamp,.366,.031,0)
 grid(shade,porcelain,128,8,(u,t)=>{
  const a=tau*u,r=.203-.115*t+.0095*cos(24*a)-.013*sin(PI*t)
  return [sin(a)*r,t*.181-.093,cos(a)*r]
 }).material.side=T.DoubleSide
 for(const y of [-.102,.091])polarRing(shade,brass,y<0?.21:.091,.009,0,y,0,49,6).rotation.x=PI/2
 for(let i=0;i<16;i++){
  const a=tau*i/16
  rod(shade,brass,v(.205*cos(a),-.1,.205*sin(a)),v(.092*cos(a),.093,.092*sin(a)),.003)
 }
 cyl(shade,brass,.041,.079,.068,0,.126,0)
 ellipsoid(shade,amber,0,-.066,0,.093,.071,.092)
 glow(shade,0xffa832,.863,.062,-.123,.072,.68)
 const a=group(root,-3.472,1.028,-.771);a.name='Miniature winter village'
 const pivot=group(a);pivot.rotation.y=PI/2
 for(const [radius,y,h,m] of [[.19,.022,.045,ebony],[.177,.052,.023,brass],[.159,.075,.031,porcelain]])cyl(pivot,m,radius,radius+.005,h,0,y,0,38)
 ellipsoid(pivot,glass,0,.218,0,.175,.175,.175,38)
 panel(pivot,rosewood,.124,.12,.072,-.032,.147,0,.014,.004,3)
 for(let i of [-1,1]){
  const cover=box(pivot,milk,.106,.012,.099,-.032+.035*i,.234,0);cover.rotation.z=-.81*i
  box(pivot,amber,.019,.028,.008,-.032+.028*i,.166,.037)
 }
 for(let i=0;i<3;i++)cyl(pivot,milk,.002,.049-i*.008,.1,.085,.151+i*.047,.017,12)
 for(let i=0;i<37;i++){
  const a=i*2.4,y=.1+.259*(i/37),r=Math.sqrt(.159**2-(y-.211)**2)*.93
  ellipsoid(pivot,milk,r*sin(a),y,r*cos(a),.003,.003,.003,5)
 }
 glow(pivot,0xffb842,.376,0,.132,.06,.37)
 // Ivy and a hammered candle lantern on the desk.
 const plant=group(root,-3.382,2.279,-.323)
 for(let i=0;i<4;i++){
  const path=[]
  for(let j=0;j<=13;j++){
   const t=j/13,a=v(.073*sin(t*5+i)+.082,.146-t*(.959+i*.087),.009+i*.059+.059*cos(t*5+i))
   path.push(a)
   const leaf=ellipsoid(plant,[moss,pine,sprout][(i+j)%3],a.x,a.y,a.z,.032,.065,.013,10)
   leaf.rotation.set(.593,1.25,.608*(j%2===0?-1:1))
  }
  tube(plant,pine,path,.004,false,22)
 }
 const cup=group(root,-2.74,1.208,1.291)
 lathe(cup,brass,[[0,0],[.113,.003],[.119,.017],[.112,.037],[0,.038]],0,0,0,32)
 cyl(cup,amber,.062,.072,.161,0,.104,0)
 ellipsoid(cup,milk,0,.207,0,.024,.051,.022)
 for(let j=0;j<23;j++){
  const a=j*tau/23
  rod(cup,copper,v(.101*sin(a),.029,.101*cos(a)),v(.105*sin(a+.18),.254,.105*cos(a+.18)),.005,.005,5)
 }
 for(let i=0;i<10;i++)polarRing(cup,brass,.105,.005,0,.031+i*.025,0,24,5).rotation.x=PI/2
 glow(cup,0xff9a2a,.462,0,.182,0,.74)
}
