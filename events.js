import {T,PI,tau,scene,camera,v,group,add,lit,mat,mesh,texture,rand,clamp,smooth,sin,cos,glow,tube} from './world.js'
import {fixtures} from './cabin.js'
import {hit} from './holiday.js'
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
 const streaks=group(scene)
 const trail=texture(768,96,c=>{
 const img=c.createImageData(768,96)
 for(let j=0;j<96;j++)for(let i=0;i<768;i++){
 const t=i/768,r=Math.abs(j-47.5)/(1+6*t)
 img.data.set([255,255,255,255*(1-t)**1.85*Math.min(1,1.55*Math.exp(-r*r)+.24*Math.exp(-r*.29))],4*(j*768+i))
 }
 c.putImageData(img,0,0)
 })
 const ribbon=new T.PlaneGeometry(1,1);ribbon.translate(.5,0,0)
 const hues=[0x8bdfff,0xffcb84,0xd7bfff,0x7daeff,0xffb7ad]
 for(let i=0;i<58;i++){
 const close=i%11===0
 const g=group(streaks),size=close?1.21:.29+.69*rand()**2
 const len=close?16:5+rand()*8
 const material=lit(hues[i%5],{map:trail,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide})
 const tail=mesh(g,ribbon,material)
 tail.scale.set(len,2,1)
 const halo=glow(g,hues[i%5],2.34,0,0,0,.96)
 glow(g,0xffffff,.49,0,0,0,.99)
 const embers=new T.BufferGeometry(),points=[]
 for(let j=0;j<(close?150:40);j++){
 const x=rand()**2*len*.7;points.push(x,(rand()-.5)*x*.062,0)
 }
 embers.setAttribute('position',new T.Float32BufferAttribute(points,3))
 const grit=new T.Points(embers,new T.PointsMaterial({color:hues[i%5],size:.062,transparent:true,opacity:.7,blending:T.AdditiveBlending,depthWrite:false}))
 g.add(grit)
 if(close)for(let j=0;j<3;j++){
 const spark=group(g,1+j*.76,(j-1)*.097,0)
 spark.rotation.z=(j-1)*.045
 mesh(spark,ribbon,material).scale.set(3+j,.51,1)
 glow(spark,hues[i%5],.29,0,0,0,.78)
 }
 const x=rand()*68-24,y=10+rand()*18,angle=Math.atan2(39-y,72-x)+.04*rand()
 if(close){
  for(let j of [-1,1]){
   const ember=mesh(g,ribbon,material)
   ember.rotation.z=j*.095
   ember.position.set(.12,0,.03)
   ember.scale.set(j===1?1.8:2.92,.42,1)
  }
 }
 g.rotation.z=angle
 g.userData={x,y,z:close?-33:-44-rand()*16,delay:i===0?.22:rand()*7.44,duration:close?1.97:1.19+rand()*1.22,speed:close?25:21+rand()*17,angle,size,tail,halo,grit,len}
 }
 // Cross the main viewport at staggered times, never popping at the glass.
 for(const [i,x,y,d] of [[11,24,14,0],[22,19,16,1.98],[33,27,13,4.81],[44,14,15,5.81],[55,21,14,7.26]]){
  Object.assign(streaks.children[i].userData,{x,y,delay:d,angle:.371+(i%3)*.043,speed:23.6,duration:2.18,size:1.38})
 }
 streaks.visible=false
 function meteor(){rain=10;notify(camera.position.z<-5?'流星雨 · 望向月球':'流星雨 · 看向前方舷窗');play('gravity')}
 for(let p of panels)hit(p,'召唤流星雨',meteor)
 const bonus=stockingTypes.slice(0,-1),names=stockingNames
 let clicks=0,draw=Math.floor(rand()*bonus.length),loading=null
 socks.forEach((o,i)=>hit(o,()=> '翻翻圣诞袜 · '+(clicks%5)+' / 5',async()=>{
 if(o.userData.k>0||loading)return
 const type=(clicks+1)%5===0?'santa':bonus[draw%bonus.length]
 if(!hasStocking(type)){
  const task=loading={}
  notify('正在打开圣诞袜…')
  try{await Promise.all([prepareStockings(type),prepareBurst()])}
  catch{
   if(task===loading){loading=null;notify('圣诞袜暂未载入，请再点一次')}
   return
  }
  if(loading!==task)return
  loading=null
 }
 o.userData.k=.48
 const at=o.getWorldPosition(v()),s=Math.sign(at.x),special=++clicks%5===0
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
 spawn('santa',at,v(-s*3.29,1.1,.12));burst(at,0)
 notify('圣诞老人来了！点他再领一份礼物')
 }else{
 draw++
 let b=spawn(bonus[j],at,v(-s*1.95,1.4,.23));b.sock=i
 notify('圣诞袜 · '+names[j]+'　'+(clicks%5)+' / 5　点玩偶捧起')
 }
 explode(at);play('gift')
 }))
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
 if(rain>0||streaks.visible||time%26<10){
 rain=Math.max(0,rain-dt);streaks.visible=rain>0||time%26<10
 let i=0
 for(let g of streaks.children){
 const {x,y,z,delay,duration,speed,angle,size,tail,halo,grit,len}=g.userData,t=(rain?10-rain:time%26)-delay
 g.visible=t>=0&&t<duration&&(rain>0||i<11);i++
 if(g.visible){
 const f=t/duration,hot=smooth(f*5)*smooth((1-f)*3.6),s=speed*t*(1-.09*f)
 g.position.set(x-s*cos(angle),y-s*sin(angle)-.54*t*t,z+2*t+Math.min(0,camera.position.z+19)*.85)
 g.rotation.z=angle+.059*t
 g.scale.setScalar(size*(.28+.72*hot))
 tail.scale.x=len*(.19+.81*smooth(f*3.5))
 tail.material.opacity=hot*(1.1+.22*sin(t*19))
 halo.scale.setScalar(2.9+.47*sin(t*14)+1.74*Math.exp(-((f-.67)**2)/.002))
 grit.position.x=(t*1.78)%1
 grit.material.opacity=hot*(.58+.28*sin(32*t))
 }
 }
 }
 if(hug>0){
 hug=Math.max(0,hug-dt)
 const pulse=sin(PI*hug/1.95)
 bear.position.y+=pulse*.4;bear.rotation.z+=pulse*sin(time*8)*.38;bear.scale.setScalar(1.295+.29*pulse)
 }
 for(let o of socks)if(o.userData.k>0){let a=o.userData.k=Math.max(0,o.userData.k-dt);o.rotation.z=-.16+sin(a*21)*a*.73}
 }
 function reset(){
 loading=null
 blinds.animate(0,true);fast=chart=0;fixtures.gimbal.rotation.z=0;orrery.rotation.y=0;fixtures.orbLight.visible=false
 light(0,true);snowing=snow.visible=streaks.visible=false;clicks=rain=hug=flurryTime=0;bear.scale.setScalar(1.295)
 for(let o of socks){o.userData.k=0;o.rotation.z=-.16}
 }
 return {cancelStocking(){loading=null},get moving(){return hug>0||socks.some(o=>o.userData.k>0)},get chart(){return chart},step,reset,light,snowfall,meteor,flurry(){flurryTime=6},shower(){if(rain<=0)rain=10}}
}