import * as T from 'three'
import {v,add,PI,clamp,sin,smooth} from './world.js'
import {figure,crew} from './figures.js'
import {dressParcel,resetParcel,parcelMotion,releaseAt,foldEnd} from './parcel.js'
import {wishes} from './crew-effects.js'
import {detailSlot} from './closeup.js'

import {drawBag} from './draw-bag.js'
import {firstWind,hiddenId} from './wind.js'
export const GIFT_POOL=0,DRAWER_POOL=1
export const seriesNames=['星愿小队','风止之处']
// Reference catalog only. Draw pools, saved IDs and odds remain independent.
export {default as POP_MART_CANDIDATES} from './pop-mart-candidates.json'
// Original 200 tickets and independent 432-ticket Hirono series (6 x 71 regular, 6 secret).
const pools=[[20,19,18,17,16,15,14,13,12,11,6,3,12,10,13,1],[71,71,71,71,71,71,6]]
const totals=pools.map(pool=>pool.reduce((a,b)=>a+b,0))
export const rates=pools.flatMap((pool,s)=>pool.map(t=>+(100*t/totals[s]).toFixed(2)))
if(rates.length!==crew.length||pools[0].length!==firstWind||totals[0]!==200||totals[1]!==432)throw Error('Invalid odds')
export function roll(u,series=GIFT_POOL){
 if(!(u>=0&&u<1))throw Error('Invalid roll')
 let ticket=Math.floor(u*totals[series])
 for(let j=0;j<pools[series].length;j++)if((ticket-=pools[series][j])<0)return j+(series?firstWind:0)
 throw Error('Invalid ticket')
}
export function remainingLabel(n,scope='图鉴'){
 return n>0?(scope?scope+'还差 ':'差 ')+n+' 款':(scope?scope+'已集齐':'已集齐')
}
export function inventory(update=()=>{}){
 const seen=new Set(),counts=crew.map(()=>0),key='noel.orbit.crew.v1'
 // The saved series is a browsing preference. Only the box determines the draw pool.
 let last=-1,preview=0,viewedSeries=GIFT_POOL
 function choose(s){
  if(s!==DRAWER_POOL&&s!==GIFT_POOL)return
  viewedSeries=s
  try{localStorage.setItem(key+'.series',String(s))}catch{}
 }
 try{
 const preference=localStorage.getItem(key+'.series')
 if(preference==='1'||(preference===null&&localStorage.getItem(key)))viewedSeries=DRAWER_POOL
 const saved=JSON.parse(localStorage.getItem(key)||'[]')
 const copies=JSON.parse(localStorage.getItem(key+'.counts')||'[]')
 for(let id of saved)if(Number.isInteger(id)&&crew[id]){
 seen.add(id);counts[id]=Number.isSafeInteger(copies?.[id])?Math.max(1,copies[id]):1
 }
 }catch{}
 function reserve(demo=false,pool=GIFT_POOL){
 if(demo)return pool===DRAWER_POOL?(preview++===0?18:19):(preview++===0?0:3)
 const offset=pool===DRAWER_POOL?firstWind:0
 const ids=pools[pool].map((_,i)=>i+offset)
 return drawBag(ids,i=>counts[i],hiddenId,i=>pools[pool][i-offset])
 }
 function collect(id){
 seen.add(id);counts[id]++;last=id
 try{localStorage.setItem(key,JSON.stringify([...seen]));localStorage.setItem(key+'.counts',JSON.stringify(counts))}catch{}
 update(crew.length-seen.size,id);return id
 }
 update(crew.length-seen.size)
 function draw(demo=false,pool=GIFT_POOL){
  const id=reserve(demo,pool)
  return demo?id:collect(id)
 }
 return {seen,counts,draw,reserve,collect,choose,get remaining(){return crew.length-seen.size},get series(){return viewedSeries},get last(){return last},nextRound(){preview=0}}
}

export function stage(canvas,size=660){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true})
 renderer.setSize(size,size,false)
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(28,1,.1,10)
 camera.position.set(0,.16,1.98);camera.lookAt(0,.076,0)
 scene.add(new T.HemisphereLight(0xfffbf4,0xffd8d8,1.5))
 add(scene,new T.DirectionalLight(0xfff3e1,1.59),-3,5,4)
 add(scene,new T.DirectionalLight(0xbceaff,1.84),4,2,-2)
 add(scene,new T.DirectionalLight(0xffbe8b,1.03),-4,-.1,-3)
 let item,id,detail,show=0,fx,parcel,previous=0,launched=false
 function stop(){
  if(item){item.position.setScalar(0);item.scale.setScalar(1);item.visible=true}
  if(parcel)parcel.o.visible=false
  fx?.clear()
  show=0;camera.position.set(0,.16,1.98);camera.lookAt(0,.076,0)
 }
 function play(){
  if(!item||id>=firstWind)return
  stop()
  if(!parcel){
   const o=add(scene,new T.Group(),0,-.342,0),s=.535
   o.rotation.y=-.28
   parcel={o,s,...dressParcel(o,s,0)}
   fx=wishes(scene,true)
  }
  resetParcel(parcel)
  show=1e-4;previous=performance.now()
  parcel.o.visible=true;item.visible=false;launched=false
 }
 function release(){stop();detail?.dispose();detail=null;item?.removeFromParent();item=null}
 return {display(index){release();id=index;item=figure(id);scene.add(item);detail=detailSlot(item,id)},play,stop,release,get showing(){return show>0},render(angle,tilt=0){
  if(!item)return
  // The seated doll is wider, so centre it vertically in the album.
  if(!show&&id===0){
   const s=item.userData.flower?1.045:1.29
   item.scale.setScalar(s)
   item.position.y=.076-((item.userData.height*.5)-.278)*s
  }
  item.rotation.set(tilt,angle,0,'YXZ')
  if(show){
   const now=performance.now(),dt=Math.min(.055,(now-previous)/1000);previous=now
   show+=dt
   const t=show-releaseAt,dur=id===11||id===15?3.3:2.45
   const u=smooth(t/.69),back=smooth((t-dur+.41)/.77)
   camera.position.set(0,.54-.38*back,2.94-.96*back);camera.lookAt(0,.076,0)
   if(parcel.o.visible)parcelMotion(parcel,show)
   if(show>=foldEnd)parcel.o.visible=false
   if(t>=0){
    if(!launched){
     launched=item.visible=true
     fx.launch(id,item,new T.Vector3(0,-.08,0),.72)
    }
    const height=.245*Math.sin(Math.PI*clamp(t/.73))
    const restScale=id===0?(item.userData.flower?1.045:1.29):1
    const restY=id===0?.076-(item.userData.height*.5-.278)*restScale:0
    item.position.y=-.081*(1-u)+height+.026*Math.sin(t*5)*(1-back)+restY*back
    item.rotation.y+=-2.44*(1-smooth(t/.62))
    item.rotation.z=.18*Math.sin(t*9)*(1-u)
    item.scale.setScalar(.06+.94*smooth(t/.415)+.095*Math.sin(Math.PI*clamp((t-.302)/.35))+(restScale-1)*back)
    fx.step(dt)
   }
   if(t>dur+.4)stop()
  }
  renderer.render(scene,camera)
 }}

}
