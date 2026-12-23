import {T,PI,tau,sin,cos,abs,rand,pick,v,add,group,box,mesh,ball,cyl,ring,tube,plane,mat,lit,shiny,glow,patch,point,texture,ivory,bronze,dark,red,wood,gold,lamp,mint,candy,teal,brass,scene,combine,clamp,smooth} from './world.js'
import {teddy,bedstead,sideboard,drawerParts,quiltCloth,binding,fringe} from './berth.js'
import {polestar} from './planetarium.js'
import {treeJewels} from './yuletide.js'
import {batchGlows} from './joinery.js'
import {treeFoot,treeRibbons} from './yuletide.js'
import {wrappedGift} from './parcel.js'
import {drawerContents,dreamBear} from './keepsakes.js'
import {floating,star,stringLights,fixtures} from './cabin.js'
import {POP_MART_SERIES} from './popmart.js'
import {makePopBox} from './carton.js'
export const targets=[],presents=[],drawers=[],shadows=[]
export function hit(o,label,fn){o.userData.hot={label,fn};targets.push(o);return o}
// One oriented hit volume per parcel. The lid, printed edges, bow and
// paper layers are visual details, never separate hit targets.
function packageHit(p){
 const s=p.s,half=s*(p.star?.53:.503)
 const depth=half*p.boxDepth
 const bounds=new T.Box3(v(-half,0,-depth),v(half,s*p.boxHeight,depth))
 const bow=p.star?new T.Box3(v(-s*.31,.86*s,-s*.184),v(s*.31,1.132*s,s*.184)):null
 const ray=new T.Ray(),hit=new T.Vector3(),inv=new T.Matrix4()
 p.o.raycast=function(input,list){
  if(p.opening||p.popOpening)return false
  ray.copy(input.ray).applyMatrix4(inv.copy(this.matrixWorld).invert())
  if(ray.intersectBox(bounds,hit)||bow&&ray.intersectBox(bow,hit)){
   hit.applyMatrix4(this.matrixWorld)
   const distance=hit.distanceTo(input.ray.origin)
   if(distance>=input.near&&distance<=input.far)list.push({object:this,point:hit.clone(),distance})
  }
  return false
 }
}
export const tree=group(scene,2.214,.014,-1.05)
const spruce=texture(1024,1024,c=>{
 c.scale(2,2)
 c.lineCap='round'
 function line(x,y,X,Y,color,w){c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
 function twig(x,y,angle,len){
 const dx=sin(angle)*len,dy=-cos(angle)*len
 line(x,y,x+dx,y+dy,'#495123',4)
 for(let j=0;j<112;j++){
 let t=rand(),a=angle+(rand()>.5?1:-1)*(.25+rand()*.88),l=(18+rand()*27)*(1-.46*t)
 line(x+t*dx,y+t*dy,x+t*dx+sin(a)*l,y+t*dy-cos(a)*l,pick(['#0c3021','#0c4c2d','#2f6939','#376237','#739248','#688247','#174428']),2+rand()*2)
 }}
 line(256,512,256,44,'#644b29',9)
 for(let j=0;j<38;j++)twig(256,493-j*11.6,(j%2?-1:1)*(.45+rand()*.61),216-j*4.95)
})
function branches(){
 let leaves=mat(0xfffdeb,{map:spruce,alphaTest:.34,side:T.DoubleSide,specular:0x080b02})
 let geo=new T.PlaneGeometry(1,1,3,5),attr=geo.attributes.position
 for(let i=0;i<attr.count;i++){let y=attr.getY(i)+.5;attr.setXYZ(i,attr.getX(i),y,.38*attr.getX(i)**2-.10*sin(y*PI))}
 geo.computeVertexNormals()
 for(let j=0;j<24;j++){
 let u=j/24,r=1.055*(1-u)+.085,n=6+Math.floor(15*(1-u))
 for(let k=0;k<n;k++){
 let a=tau*(k/n+j*.381)+rand()*.14,y=.41+u*2.276,off=.06+rand()*.22
 let base=group(tree,0,y,0);base.rotation.y=a
 let len=r*(.87+rand()*.19)
 const b=mesh(base,geo,leaves,0,.2,off*len)
 b.scale.set(.14+len*.46,len*(1-off)+.11,1)
 b.rotation.x=PI*.5+.25-u*.91+rand()*.23;b.rotation.y=rand()-.5
 let twig=mesh(base,geo,leaves,0,.14,len*.45)
 twig.scale.set(.16+len*.26,.24+len*.29,1);twig.rotation.x=PI*.36-u*.5+rand()*.3;twig.rotation.y=(k%2?1:-1)*.88
 }}
}
export function makeTree(shake){
 tree.name='11 • Evergreen'
 tree.scale.x=tree.scale.z=.958
 treeFoot(tree)
 cyl(tree,wood,.056,.12,2.64,0,1.32,0)
 branches()
 const radial=(u,offset=0)=>1.08-u*.955+offset
 stringLights(tree,u=>v(sin(u*40)*radial(u),.48+2.347*u,cos(u*40)*radial(u)),134)
 const ornaments=[]
 for(let i=0;i<87;i++){
 let u=(i+.5)/87,a=i*2.4,r=radial(u,.012),x=sin(a)*r,y=.47+u*2.29,z=cos(a)*r
 ornaments.push(v(x,y,z))
 let b=group(tree,x,y,z);b.rotation.y=a
 if(i%9===2){
 let pts=[v(0,-.136),v(0,.08),v(.026,.126),v(.075,.125),v(.1,.078)]
 tube(b,ivory,pts,.022);b.rotation.z=-.39
 for(let j=0;j<7;j++){let band=cyl(b,red,.023,.023,.017,0,-.12+j*.034,0,12);band.rotation.z=.35}
 }else if(i%7===0){
 for(let j=0;j<6;j++){let g=group(b);g.rotation.z=j*PI/3;box(g,ivory,.012,.086,.014,0,.04,0)
 for(let s of [-1,1])box(g,ivory,.01,.04,.01,.013*s,.056,0).rotation.z=-s*.87}
 }else{
 let rad=(.058+rand()*.046)*(1-u*.31)
 ball(b,pick([candy,brass,candy,teal,brass,ivory]),rad,0,0,0)
 cyl(b,gold,.021,.023,.027,0,rad,0,10)
 ring(b,bronze,.018,.004,0,rad+.026,0)
 }}
 treeRibbons(tree,ornaments)
 let topper=group(tree,0,3.146,.014);topper.rotation.y=-.31;topper.userData.keep=true;fixtures.star=topper
 cyl(tree,brass,.014,.019,.261,0,2.943,.013,12)
 polestar(topper,.278,8)
 combine(topper,true)
 treeJewels(tree,radial)
 glow(topper,0xffb331,1.56,0,0,.12,.88)
 for(let i=0;i<8;i++){const ray=glow(topper,0xffd589,.81,0,0,.12,.45);ray.material=ray.material.clone();ray.material.rotation=i*PI/4;ray.scale.y=.028}
 patch(scene,2.214,-1.05,3.4,2.85)
 batchGlows(tree);combine(tree,true);hit(tree,'摇一摇圣诞树',shake)
}
export function gifts(open){
 for(let [x,z,s,k,a,y=.016] of [[1.012,.092,.821,0,-.146],[-.942,-1.061,.554,1,.071],[2.19,.33,.67,3,.29],[1.584,.82,.457,4,-.18],[-1.132,.406,.53,2,.215],[3.058,-2.13,.55,0,-.25],[1.36,-2.433,.51,4,.42],[-2.946,-1.895,.552,0,.09,.666],[-2.89,2.34,.76,3,.16],[-2.1,2.43,.48,1,-.16],[2.362,1.296,.61,2,.23],[2.838,2.27,.73,4,-.3],[-.985,-2.337,.608,3,-.12]]){
 const o=group(scene,x,y,z);o.name='Parcel '+(presents.length+1);o.rotation.y=a;floating(o,y>.5?.96:1.12+rand()*.89)
 const parts=wrappedGift(o,s,k)
 let shadow=patch(scene,x,z,s*2.18,s*1.96,0x090308,.88,y-.004)
 let item={o,s,...parts,shadow,base:o.position.clone(),angle:a,star:true,boxHeight:.86,boxDepth:1,popSeries:8,popSeriesName:"星愿小队"};presents.push(item);shadows.push(shadow)
 packageHit(item)
 hit(o,'拆开圣诞礼盒',()=>open(item))
 }
}
// Photograph-mapped POP MART boxes share one display area. Each box has a
// series-specific sleeve, a sealed inner bag and a collector-card reveal.
export function popmartGifts(open){
 const slots=[[-.67,1.18,.448,.19],[-1.28,1.42,.416,.30],[-.768,1.921,.411,.06],[.695,1.368,.437,-.26],[1.261,1.556,.458,-.23],[1.812,1.981,.42,-.46],[1.105,2.263,.391,-.236]]
 // Two trios flank the aisle. Leave a clear view of the boxes just behind them.
 for(const side of [-1,1])for(let col=0;col<3;col++)
  slots.push([side*(1.062+.482*(col===0?0:col===1?1:-1)),2.884-(col===1?.086:col===2?.024:0),.391,-side*(col===1?.225:col===2?.048:.117)])
 const drift=[
  [.02,.06,-.015,-.025],[-.05,-.03,.018,.02],[.06,.025,-.012,-.018],
  [-.035,.07,.014,.025],[.045,-.055,-.02,-.015],[-.07,.018,.016,.02],
  [.055,.08,-.018,-.028],[-.025,-.04,.012,.016],[.07,.035,-.015,-.02],
  [-.06,.075,.018,.024],[.028,-.065,-.012,-.018],[-.045,.03,.014,.022],
  [.035,-.025,-.01,-.02]
 ]
 for(const [i,raw] of slots.entries()){
  let [x,z,s,a]=raw
  const [dx,dz,ds,da]=drift[i]
  x+=dx;z+=dz;s*=1+ds;a+=da
  const series=Math.min(7,i),wind=series===7
  const label=wind?'风止之处':POP_MART_SERIES[series].name,y=.016,o=group(scene,x,y,z);o.name='实体盲盒 · '+label;o.rotation.y=a;floating(o,1.02+rand()*.18)
  const parts=makePopBox(o,series,s),shadow=patch(scene,x,z,s*1.86,s*1.72,0x090308,.88,y-.004)
  const item={o,s,...parts,shadow,base:o.position.clone(),angle:a,wind,pool:wind?'wind':'pop',popSeries:series,popSeriesName:label,popOpening:null}
  packageHit(item);presents.push(item);shadows.push(shadow);hit(o,()=>o.visible?'撕开 '+label+' 实体盲盒':'',()=>open(item))
 }
}
export const duvet=group(scene,-2.48,0,-1.31)
export let fold=false
let blanketGeo,hemStep,knotStep
export function closeBed(){fold=false}
export function bend(k){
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
 blanketGeo.computeBoundingSphere();blanketGeo.computeVertexNormals();a.needsUpdate=true;hemStep?.();knotStep?.(k)
}
// Maximum support under a loose object's footprint, including the moving doubled hem.
export function mattress(p,r){
 const a=blanketGeo.attributes.position,x=p.x-duvet.position.x,z=p.z-duvet.position.z
 let h=p.z<-1.98?1.037:.658
 const i=Math.round(34+clamp(x/1.30,-.761,.761)*34)
 const radius=r+.016
 for(let j=i;j<a.count;j+=69){
 const dz=Math.abs(z-a.getZ(j))
 if(dz<radius)h=Math.max(h,a.getY(j)+Math.sqrt(radius*radius-dz*dz)-r)
 }
 if(Math.abs(x)<.16+r&&Math.abs(z)<.22+r)h=Math.max(h,1.003)
 return h
}
export function bedroom(clickBed,clickDrawer,play,notify,pantry){
 let b=group(scene,-2.48,0,-1.31)
 fixtures.berth=b;bedstead(b)
 fixtures.bear=teddy(scene,-1.94,.675,-1.86,1.295);fixtures.bear.rotation.y=.37;floating(fixtures.bear,.98)
 const hidden=teddy(b,0,0,.24,.84,true);hidden.rotation.x=-1.48
 hidden.userData.keep=true;fixtures.sleeper=hidden
 fixtures.sleepStep=dreamBear(hidden,hit,play,notify)
 fixtures.sleepStep(0,0,true)
 patch(scene,-2.48,-1.29,.6,.85,0x090308,.57,.662)
 patch(scene,-1.94,-1.81,.79,.65,0x090308,.42,.662)
 patch(scene,-2.46,-1.14,3.75,4.55)
 combine(b,true)
 blanketGeo=new T.PlaneGeometry(1,1,68,84)
 duvet.name='Quilt • moving Fair Isle hem'
 mesh(duvet,blanketGeo,quiltCloth());hemStep=binding(duvet,blanketGeo,69,85);knotStep=fringe(duvet,blanketGeo);bend(0)
 hit(duvet,()=>fold?'盖好被子':'掀开被子',()=>{fold=!fold;clickBed()})
 let cabinet=group(scene,-3.052,0,.94)
 fixtures.cabinet=cabinet;Object.assign(fixtures,sideboard(cabinet))
 for(let j=0;j<3;j++){
 let d=group(scene,-2.496,.26+j*.33,.94)
 d.name=['Pastries','Fruit sweets','Chocolate'][j]
 drawerParts(d,j)
 const data={o:d,open:false,k:0,items:drawerContents(d,j,pantry),label:['什锦点心','什锦糖果','手工巧克力'][j]}
 drawers.push(data);combine(d,true);hit(d,()=>data.open?'关上抽屉':'拉开抽屉 · '+data.label,()=>clickDrawer(data))
 }
 combine(cabinet,true)
}
