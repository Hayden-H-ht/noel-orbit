import * as T from 'three'
import {PI,tau,scene,camera,v,group,add,lit,mat,mesh,texture,rand,clamp,smooth,sin,cos,glow,tube} from './world.js'
import {fixtures} from './cabin.js'
import {hit,tree} from './holiday.js'
import {garland,meteorVeil} from './celestial.js'
import {stockingTypes,stockingNames,prepareStockings,hasStocking} from './surprises.js'

export function magic({spawn,remove,active,prepareBurst,inHand,play,notify,explode,burst}){
 const {socks,panels,shade,bulb,shine,star,bear}=fixtures
 let litMode=0,snowing=false,time=0,rain=0,hug=0,flurryTime=0
 const modes=[
 ['暖冬',0xffd28b,0xffaa53,2.25],
 ['极光',0x7ef8ff,0x60eaff,5.3],
 ['莓果',0xff9ead,0xff3671,4.5],
 ['熄灯',0x705038,0,0]]
 function light(i=(litMode+1)%modes.length,quiet=false){
 litMode=i
 const [name,shell,tint,power]=modes[i]
 shade.material.color.setHex(shell);bulb.color.setHex(tint);bulb.intensity=power
 shine.material.color.setHex(shell);shine.visible=!!power
 fixtures.lights.mode(i,tint)
 if(!quiet){notify('舱灯 · '+name);play('bed')}
 }
 shine.material=shine.material.clone()
 hit(fixtures.readingLamp,'切换舱灯',()=>light())
 shade.userData.hot=fixtures.readingLamp.userData.hot
 let fast=0,chart=0
 const {blinds,clock,orrery,orreryButton}=fixtures
 hit(fixtures.doorStar,()=>blinds.open?'合上观景窗百叶':'打开观景窗百叶',()=>{
  const opened=blinds.flip()
  play('drawer');notify(opened?'观景窗已打开 · 晚安，银河':'百叶已合上 · 再点星徽打开')
 })
 const boost=()=>{
  const on=fast<=.85
  fast=on?26:.85*chart
  play('dream');notify(on?'行星仪 · 抬头看天窗里的星座':'行星仪 · 收起星图')
 }
 const label=()=>fast>.85?'收起天窗星图':'行星仪 · 点亮天窗星图'
 hit(fixtures.gimbal,label,boost);hit(orrery,label,boost);hit(orreryButton,label,boost)
 const sprite=texture(96,96,c=>{
 c.translate(48,48);c.lineWidth=5;c.strokeStyle='white';c.lineCap='round'
 for(let j=0;j<6;j++){c.rotate(PI/3);c.beginPath();c.moveTo(0,0);c.lineTo(0,39);c.moveTo(-10,26);c.lineTo(0,18);c.lineTo(10,26);c.stroke()}
 })
 const n=630,snowGeo=new T.BufferGeometry(),seeds=[]
 snowGeo.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3))
 for(let i=0;i<n;i++)seeds.push([rand()*6.84-3.42,rand()*3.75,rand()*6.84-3.42,.26+rand()*.4])
 const snow=add(scene,new T.Points(snowGeo,new T.PointsMaterial({color:0xe5f7ff,size:.038,map:sprite,transparent:true,depthWrite:false,opacity:.82})))
 snow.frustumCulled=false;snow.visible=false
 function snowfall(){snowing=!snowing;flurryTime=0;snow.visible=snowing;play('heart');notify(snowing?'舱内开始飘雪':'雪停了')}
 hit(star,()=>snowing?'停雪':'让舱内飘雪',snowfall)
 hit(bear,'抱抱床头熊',()=>{hug=1.95;play('heart');explode(bear.getWorldPosition(v()).add(v(0,.5,.18)),true)})
 const sky=meteorVeil(camera),lights=garland(tree)
 let polar=0,jingle=0,globeReady=false
 const {crystal,chimes,orbitCharm}=fixtures
 const nav=(detail)=>window.dispatchEvent(new CustomEvent('noel-destination',{detail}))
 function meteor(look=false){
  rain=11;play('gravity')
  notify('星雨已出发 · 望向前窗和月球')
  if(look)nav('sky')
 }
 function aurora(){
  polar=22;crystal.start()
  flurryTime=6;lights.light(1);play('dream')
  notify('水晶球醒了 · 再点一次去看窗外的极光')
 }
 hit(crystal.o,()=>globeReady&&polar>0?'去前窗看极光':'摇一摇 · 水晶球',()=>{
  if(globeReady&&polar>0){globeReady=false;nav('sky');polar=22;rain=11;crystal.start()}
  else{aurora();globeReady=true}
 })
 hit(chimes,'风铃 · 呼唤一场星雨',()=>{jingle=3;meteor(true)})
 hit(orbitCharm,'土星吊坠 · 点亮星图',()=>{boost();lights.light(3)})
 hit(fixtures.socksNote,'读一读 · 红袜子上的留言',()=>nav('leftNote'))
 hit(fixtures.globeNote,'读一读 · 从北极寄来的信',()=>nav('rightNote'))
 for(const panel of panels)hit(panel,'召唤流星雨',()=>meteor())
 const countKey='noel.orbit.stockings.v2'
 let previous=0
 try{previous=Math.max(0,Number(localStorage.getItem(countKey))||0)%30|0}catch{}
 const bonus=stockingTypes.slice(0,-1),names=stockingNames
 let clicks=previous,draw=clicks-Math.floor(clicks/5),loading=null
 let queued=[],santaRound=0
 function santa(){
  const effect=santaRound++%4
  if(effect===0)nav('screen')
  else if(effect===1){aurora();nav('sky');notify('圣诞老人把北极光带上了飞船')}
  else if(effect===2){flurryTime=9;lights.light(2);play('heart');notify('雪花落满了生活舱')}
  return effect
 }
 function resetQueue(){queued=[];loading=null}
 function press(o,i){
  if(loading){
   if(queued.length<12)queued.push([o,i])
   return
  }
  collect(o,i).finally(()=>{
   if(!loading&&queued.length)press(...queued.shift())
  })
 }
 socks.forEach((o,i)=>hit(o,()=> '翻翻圣诞袜 · '+(clicks%5)+' / 5',()=>press(o,i)))
 async function collect(o,i){
 const type=(clicks+1)%5===0?'santa':bonus[draw%bonus.length]
 if(!hasStocking(type)){
  const task=loading={}
  notify('正在打开圣诞袜…',null,true)
  try{await Promise.all([prepareStockings(type),prepareBurst()])}
  catch{
   if(task===loading){loading=null;notify('圣诞袜暂未载入，请再点一次',null,true)}
   return
  }
  if(loading!==task)return
  loading=null
 }
 o.userData.k=.48
 const at=o.getWorldPosition(v()),s=Math.sign(at.x),special=++clicks%5===0
 try{localStorage.setItem(countKey,String(clicks%30))}catch{}
 const prev=active.find(b=>special?b.type==='santa':b.sock===i)
 // Keep one toy in hand without letting the same stocking fill the whole room.
 if(prev&&prev===inHand()){
  const spare=active.find(b=>b.sock===-1)
  if(spare)remove(spare)
  prev.sock=-1
 }else if(prev)remove(prev)
 const j=draw%bonus.length
 at.x-=s*.39
 if(special){
 // Keep the take-off at the chosen stocking. Arc into the space in
 // front of the row so both outer stockings work in portrait, too.
 const middle=(socks[0].getWorldPosition(v()).z+socks[socks.length-1].getWorldPosition(v()).z)*.5
 const santaToy=spawn('santa',at,v(-s*1.34,1.35,1.85*(middle-at.z)))
 santaToy.arrival={x:at.x-s*.65,z:middle}
 burst(at,0)
 santaRound=0
 nav('santaReady')
 notify('圣诞老人来了 · 点他看一段圣诞短片',null,true)
 }else{
 draw++
 let b=spawn(bonus[j],at,v(-s*1.37,.74,.16));b.sock=i
 b.o.userData.blocked=()=>b.age<.71
 notify('圣诞袜 · '+names[j]+'　'+(clicks%5)+' / 5　点玩偶捧起',null,true)
 }
 explode(at);play('gift')
 }
 function step(dt,k){
 time+=dt
 blinds.animate(dt)
 const date=new Date(),secs=date.getSeconds()+date.getMilliseconds()*.001
 const mins=date.getMinutes()+secs/60,hours=date.getHours()+mins/60
 clock[0].rotation.z=-tau*hours/12;clock[1].rotation.z=-tau*mins/60;clock[2].rotation.z=-tau*secs/60
 fast=Math.max(0,fast-dt)
 chart=smooth((26-fast)/.82)*smooth(fast/.85)
 fixtures.gimbal.rotation.z+=dt*(.077+1.878*chart)
 orrery.rotation.y+=dt*(.206+chart*.69+smooth((fast-19)/7)*2.3)
 fixtures.orbLight.visible=chart>.01
 fixtures.orbLight.scale.setScalar(.789*chart+.34+.049*cos(time*3))
 flurryTime=Math.max(0,flurryTime-dt)
 snow.visible=snowing||flurryTime>0
 if(snow.visible){
 const a=snowGeo.attributes.position
 seeds.forEach(([x,y,z,s],i)=>a.setXYZ(i,x+.29*sin(time*.77+i),3.79-(y+time*s)%3.75,z+.23*cos(time*.5+i)))
 a.needsUpdate=true
 }
 polar=Math.max(0,polar-dt);rain=Math.max(0,rain-dt)
 if(!polar)globeReady=false
 sky.step(time,rain,smooth((22-polar)/1.58)*smooth(polar/3.85))
 crystal.step(time,dt);lights.step(dt)
 jingle=Math.max(0,jingle-dt)
 chimes.rotation.z=.025*sin(time)+.25*sin(time*11)*jingle/3
 orbitCharm.rotation.y=.46*sin(time*.83)+.2*chart
 if(hug>0){
 hug=Math.max(0,hug-dt)
 const pulse=sin(PI*hug/1.95)
 bear.position.y+=pulse*.4;bear.rotation.z+=pulse*sin(time*8)*.38;bear.scale.setScalar(1.295+.29*pulse)
 }
 for(let o of socks)if(o.userData.k>0){let a=o.userData.k=Math.max(0,o.userData.k-dt);o.rotation.z=-.16+sin(a*21)*a*.73}
 }
 function reset(){
 resetQueue();santaRound=0;polar=jingle=0;globeReady=false
 blinds.animate(0,true);fast=chart=0;fixtures.gimbal.rotation.z=0;orrery.rotation.y=0;fixtures.orbLight.visible=false
 light(0,true);snowing=snow.visible=false;rain=hug=flurryTime=0;bear.scale.setScalar(1.295)
 for(let o of socks){o.userData.k=0;o.rotation.z=-.16}
 }
 return {cancelStocking:resetQueue,santa,aurora,twinkle:i=>lights.light(i),get stockings(){return clicks%5},get moving(){return hug>0||crystal.busy||socks.some(o=>o.userData.k>0)},get chart(){return chart},step,reset,light,snowfall,meteor,flurry(){flurryTime=6},shower(){if(rain<=0)rain=11}}
}
