import * as T from 'three'
import {PI,tau,sin,cos,abs,rand,pick,v,add,group,box,mesh,ball,cyl,ring,tube,plane,mat,lit,shiny,glow,patch,point,texture,ivory,bronze,dark,red,wood,gold,lamp,mint,candy,teal,brass,scene,combine,clamp,smooth} from './world.js'
import {surface} from './surface.js'
import {furniture,binding,fringe,shapeQuilt,newQuilt} from './berth.js'
import {starGifts,cartons,ribbonViews} from './gift-layout.js'
import {wrappedGift} from './parcel.js'
import {drawerContents,dreamBear} from './keepsakes.js'
import {treePlan,treePosition,assembleTree} from './evergreen.js'
import {floating,fixtures} from './cabin.js'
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
export const tree=group(scene,...treePosition)
// Reserve every draw before the asynchronously painted needles. The
// following branches, light strings and gifts keep their original seed.
const spruce=surface('spruce',1024,1024,rand.state())
rand.skip(38*(1+112*6))
export function makeTree(shake,worker){
 const plan=treePlan()
 const finish=star=>{fixtures.star=star||assembleTree(tree,spruce,plan)}
 let pending
 if(worker)pending=worker(tree,spruce,plan).then(finish,()=>finish())
 else finish()
 patch(scene,2.214,-1.05,3.4,2.85)
 hit(tree,'摇一摇圣诞树',shake)
 return pending
}
export function gifts(open){
 for(const [i,[x,z,s,k,a,y=.016]] of starGifts.entries()){
 const o=group(scene,x,y,z);o.name='Parcel '+(presents.length+1);o.rotation.y=a;floating(o,y>.5?.96:1.12+rand()*.89)
 const parts=wrappedGift(o,s,k)
 let shadow=patch(scene,x,z,s*2.18,s*1.96,0x090308,.88,y-.004)
 let item={o,s,...parts,shadow,base:o.position.clone(),angle:a,approach:ribbonViews[i],star:true,boxHeight:.86,boxDepth:1,popSeries:8,popSeriesName:"星愿小队"};presents.push(item);shadows.push(shadow)
 packageHit(item)
 hit(o,'拆开圣诞礼盒',()=>open(item))
 }
}
// The last six cartons share one series. Each keeps its own ticket,
// position and remaining contents when the guide moves between boxes.
export function popmartGifts(open){
 for(const [i,[x,z,s,a]] of cartons.entries()){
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
let lastFold
export function bend(k){
 if(k===lastFold)return
 lastFold=k
 shapeQuilt(blanketGeo,k);hemStep?.();knotStep?.(k)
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
 const {frames,quilt,cloth,fringe:tied,berth,bear,sleeper:hidden,cabinet,readingLamp,shade,bulb,shine}=fixtures.furniture||furniture()
 delete fixtures.furniture
 scene.add(berth,bear);floating(bear,.98)
 Object.assign(fixtures,{berth,bear,sleeper:hidden,cabinet,readingLamp,shade,bulb,shine})
 fixtures.sleepStep=dreamBear(hidden,hit,play,notify)
 fixtures.sleepStep(0,0,true)
 patch(scene,-2.48,-1.29,.6,.85,0x090308,.57,.662)
 patch(scene,-1.94,-1.81,.79,.65,0x090308,.42,.662)
 patch(scene,-2.46,-1.14,3.75,4.55)
 lastFold=0
 blanketGeo=cloth||newQuilt()
 duvet.name='Quilt • moving Fair Isle hem'
 mesh(duvet,blanketGeo,quilt);hemStep=binding(duvet,blanketGeo,69,85);knotStep=fringe(duvet,blanketGeo,tied)
 hemStep()
 hit(duvet,()=>fold?'盖好被子':'掀开被子',()=>{fold=!fold;clickBed()})
 scene.add(cabinet)
 for(const [j,d]of frames.entries()){
 scene.add(d)
 const data={o:d,open:false,k:0,items:drawerContents(d,j,pantry),label:['什锦点心','什锦糖果','手工巧克力'][j]}
 drawers.push(data);hit(d,()=>data.open?'关上抽屉':'拉开抽屉 · '+data.label,()=>clickDrawer(data))
 }
}
