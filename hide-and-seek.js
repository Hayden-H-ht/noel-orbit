import * as T from 'three'
import {PI,clamp,smooth,v,scene,camera,group,glow,ring,lit,cos,sin,rand} from './world.js'
import {star} from './cabin.js'
import {crew} from './figures.js'

const key='noel.orbit.seek.v1'
const tint=b=>b.entry?0xffd779:crew[b.id][2]
// Off the floor, clear of the quilt, control surfaces, moving drawers and stocking props.
// A round visits three different parts of the cabin. No location needs zero gravity or jumping.
const spots=[
 [-1.34,1.456,-3.19,'我在看舷窗外的地球'],
 [-2.589,1.461,1.414,'我闻到床头柜里的糖果了'],
 [.772,1.853,3.175,'背后的舱门上有一颗星'],
 [3.159,1.477,1.153,'我在圣诞树这一边看书'],
 [.989,2.135,-1.25,'我的耳边有叮叮当当的铃声'],
 [-3.125,2.124,-.92,'从书架上能看到软软的被子'],
 [-3.134,1.796,2.551,'我在床头柜这边的圣诞袜旁'],
 [-2.096,1.34,-.427,'我想在小熊的床尾打个盹'],
 [2.307,1.649,3.134,'我在舱门边的百叶窗旁']
]
export function hideAndSeek({play,notify,fireworks,events,onWin}){
 let b=null,stepNo=0,age=0,elapsed=0,pulse=0,score=0,spot,previous=-1,last=-1
 try{score=Math.max(0,parseInt(localStorage.getItem(key),10)||0)}catch{}
 const beacon=group(scene);beacon.visible=false
 const edge=ring(beacon,lit(0xffdd7c),.18,.006,0,0,0)
 edge.rotation.x=-PI/2
 const halo=glow(beacon,0xffa865,.72,0,.026,0,.48)
 const marker=group(beacon)
 const spark=star(marker,lit(0xffeea2),.081,0,0,0)
 glow(marker,0xffd160,.58,0,0,0,.82)
 const distance=()=>b?b.o.position.distanceTo(camera.position):0
 function next(){
  const possible=spots.map(([x,y,z],i)=>{
   const q=v(x,y,z),range=camera.position.distanceTo(q),travel=q.distanceTo(b.o.position)
   const side=q.clone().sub(camera.position).normalize().dot(camera.getWorldDirection(v()))
   // Prefer a visible first hint. Later rounds favour turning or walking to another corner.
   return {i,value:i===last||i===previous?-1000:(range<2.34?-8:0)+(travel<2?-6:0)+
    (stepNo===0?side*1.45:Math.min(travel,4)*.36)+rand()*2.42}
  }).sort((a,c)=>c.value-a.value)
  previous=last;last=possible[0].i
  spot=spots[last];age=pulse=0
  b.vel.setScalar(0);b.o.position.set(spot[0],spot[1],spot[2]);b.o.scale.setScalar(.001)
  b.o.visible=true;b.shadow.visible=false;beacon.visible=true
 }
 function start(body){
  if(!body||!['toy','popToy'].includes(body.type)||b)return
  b=body;stepNo=0;elapsed=0;previous=-1
  fireworks.reveal(b.o.position.clone(),tint(b),true)
  next();play('dream')
  notify('循着线索找到我三次 · 靠近后点我')
 }
 function cancel(){
  if(!b)return
  b.o.scale.setScalar(1);b.shadow.visible=true;b.vel.setScalar(0);beacon.visible=false
  b=null
 }
 function ping(){
  if(!b)return
  pulse=4.6;play('bell')
 }
 function found(){
  if(!b||age<.48)return
  if(distance()>2.36){
   ping()
   notify('我在这里！再靠近一点就能找到我了')
   return
  }
  const pos=b.o.position.clone()
  fireworks.reveal(pos,tint(b),true)
  if(++stepNo<3){
   play('heart');next()
   notify('找到啦 · 还有 '+(3-stepNo)+' 次')
   return
  }
  const id=b.id,first=score===0,body=b
  score++
  try{localStorage.setItem(key,String(score))}catch{}
  cancel()
  events.shower();play('gift')
  onWin(id,first,elapsed,body)
 }
 function step(dt){
  if(!b)return
  age+=dt;elapsed+=dt;pulse=Math.max(0,pulse-dt)
  const s=smooth((age-.065)/.385),p=b.o.position
  p.set(spot[0],spot[1]+.043*sin(age*3.66),spot[2])
  b.o.scale.setScalar(.682*s+.042*sin(PI*s))
  b.o.rotation.set(-.4*Math.atan2(camera.position.y-p.y,Math.hypot(camera.position.z-p.z,camera.position.x-p.x)),
   Math.atan2(camera.position.x-p.x,camera.position.z-p.z)-1.99*(1-s),.082*sin(age*3.8),'YXZ')
  b.shadow.visible=false;b.vel.setScalar(0)
 }
 function light(){
  if(!b)return
  const help=pulse>0||age>17
  beacon.visible=age>.22
  beacon.position.copy(b.o.position);beacon.position.y-=.171
  marker.visible=help||distance()<2.36
  marker.position.y=.532+.047*sin(age*5)
  spark.rotation.y=age*2.8
  marker.scale.setScalar(help?1.27:.76)
  edge.scale.setScalar(1+.16*sin(age*4.7)+(help?.31:0))
  halo.scale.setScalar(help?.95+.3*sin(age*6):.49)
 }
 function message(){
  if(!b)return ''
  if(pulse>0||age>17){
   const p=b.o.position,q=p.clone().sub(camera.position),d=q.length(),to=q.applyQuaternion(camera.quaternion.clone().invert())
   const horizontal=to.z>=0&&Math.abs(to.x)<.44?'转身':to.x<-.156*d?'往左':to.x>.156*d?'往右':''
   const vertical=to.y>.15*d?'抬头':to.y<-.15*d?'低头':''
   return (horizontal||vertical?horizontal+vertical:'就在前面')+' · '+distance().toFixed(1)+' m'
  }
  return spot[3]
 }
 return {start,step,light,cancel,ping,found,message,
  get body(){return b},get progress(){return stepNo},get helped(){return pulse>0||age>17},
  get close(){return b&&distance()<=2.36},get score(){return score},
  get label(){return b?'找'+(b.entry?.cn||crew[b.id][0]):''}}
}

