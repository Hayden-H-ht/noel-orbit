import {camera,v,smooth,clamp,PI} from './world.js'
import {fixtures} from './cabin.js'
import {presents,drawers} from './holiday.js'
export const duration=56
export function cruise(game){
 game.reset(true)
 let prev=-1,heart=null
 const events=[
 [6.2,()=>game.actions.open(presents[0])],
 [10.08,()=>game.actions.open(presents[1])],
 [12.91,()=>{let b=game.active.find(x=>x.type==='ball');heart=b.o.position.clone();game.actions.pop(b)}],
 [16.22,game.events.snowfall],[17.31,game.actions.shake],[20.91,game.events.snowfall],
 [22.44,()=>game.actions.drawer(drawers[2])],[23.52,()=>game.actions.drawer(drawers[1])],[25.06,()=>game.actions.drawer(drawers[0])],
 [27.65,game.actions.bed],[29.04,()=>fixtures.sleeper.userData.hot.fn()],[30.64,game.actions.bed],
 [32.78,()=>game.events.light(1)],[33,()=>game.gravity(true)],[38.96,()=>game.events.light(0)],[41.15,game.events.meteor],[39.19,()=>game.gravity(false)]]
 const shots=[
 [0,[-.36,1.68,3.45,.03,1.31,-1.1],[.32,1.48,2.94,.08,1.24,-1.1]],
 [4.72,[-.24,1.37,2.23,.71,.46,.05],[.33,1.14,2.59,.69,.96,.21]],
 [8.96,[.36,1.55,1.62,-.09,.36,-1.01],[-.6,1.31,1.69,-.08,.79,-.85]],
 [12.06,[-.49,1.15,2.76,.23,.19,.68],[.54,1.32,2.96,.23,1.23,.68]],
 [15.68,[-.04,1.81,1.63,1.89,1.87,-1.24],[.56,1.19,2.52,1.86,.31,-.76]],
 [20.98,[-.6,1.32,2.02,-2.5,.97,.98],[-.97,1.87,1.15,-2.31,.71,.95]],
 [26.03,[-.5,1.69,.84,-2.44,.84,-1.51],[-.98,1.98,-.61,-2.39,.88,-1.64]],
 [31.91,[.14,1.04,3.45,.17,1.12,-.94],[-.27,1.34,3.45,.06,1.87,-1.52]],
 [37.2,[-.78,1.63,2.48,1.54,1.69,-.55],[-.58,1.83,1.14,.33,1.58,-2.02]],
 [40.34,[-.58,1.83,1.14,.33,1.58,-2.02],[0,1.46,-1.7,0,1.07,-3.32]],
 [43.29,[.05,2.13,-6.5,-2.27,.54,-36],[.37,2.21,-8.28,-2.27,.54,-36]],
 [47.2,[.37,2.21,-8.28,-2.27,.54,-36],[4.19,3.12,-17.38,-2.49,1.41,-45.9]],
 [56]]
 return time=>{
 for(let [t,fn] of events)if(prev<t&&time>=t)fn()
 prev=time
 const j=shots.findIndex(a=>a[0]>time)-1,i=j<0?shots.length-2:j
 let [start,a,b]=shots[i],q=clamp((time-start)/(shots[i+1][0]-start))
 let k=i===8?q**1.55:i===9?1-(1-q)**2:smooth(q)
 let [x,y,z,tx,ty,tz]=a.map((f,j)=>f+(b[j]-f)*k)
 if(i===3&&heart){tx=heart.x;tz=heart.z;ty=heart.y +1.22*smooth((time-12.92)/1.07)}
 camera.position.set(x,y,z);camera.lookAt(tx,ty,tz)
 camera.rotation.z=i>=8?-.095*smooth((time-42)/8):0
 }
}
// The interactive tour pauses its original flight timeline for a visit to the new observatory.
// Keeping cruise() independent preserves all of the existing film-render timestamps.
const visitAt=31.91,visitLength=11.94
const passAt=47.2,passLength=6.15
export const onboardDuration=duration+visitLength+passLength
export function onboard(game){
 const flight=cruise(game)
 let last=-1
 const cues=[
  [.31,()=>fixtures.doorStar.userData.hot.fn()],
  [2.04,()=>fixtures.doorStar.userData.hot.fn()],
  [4.86,()=>fixtures.orrery.userData.hot.fn()],
  [7.58,()=>game.events.light(3,true)],
  [11.86,()=>game.events.light(0,true)]
 ]
 return time=>{
  const local=time-visitAt
  if(local<0){flight(time);return}
  if(last<0)flight(visitAt-.001)
  for(const [t,fn] of cues)if(last<t&&local>=t)fn()
  last=local
  if(local>=visitLength){
   const t=time-visitLength
   if(t<passAt){flight(t);return}
   if(t>=passAt+passLength){flight(t-passLength);return}
   const u=(t-passAt)/passLength
   const k=smooth(u)
   camera.position.set(-8.77+12.799*k,5.23+2.51*Math.sin(u*2.38),-14.7-3.689*k)
   camera.lookAt(0,1.98,0);camera.rotation.z=.066-.10*k
   return
  }
  const rear=local<4.18,desk=local<7.58
  const k=smooth(rear?local/4.18:desk?(local-4.18)/3.4:(local-7.58)/(visitLength-7.58))
  if(rear){
   camera.position.set(-.426+.645*k,1.64+.26*k,-1.672+1.476*k)
   camera.lookAt(0,1.579+.178*k,3.9)
  }else if(desk){
   camera.position.set(1.152+.72*k,1.543+.36*k,1.92-.538*k)
   camera.lookAt(3.57,1.79+.178*k,1.618)
  }else{
   camera.position.set(-.112+.196*k,1.436-.057*k,.376-.564*k)
   // At the zenith the inverse look-at yaw is undefined. Keep a continuous horizon.
   camera.rotation.set(1.229+.306*k,.019-.049*k,-.096+.14*k,'YXZ')
  }
 }
}
