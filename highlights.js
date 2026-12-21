import {camera,smooth,clamp,sin,PI} from './world.js'
import {presents,drawers} from './holiday.js'
import {fixtures} from './cabin.js'
export function highlights(game){
 game.reset(true)
 let previous=-1
 const cue=[
 [.81,()=>game.actions.open(presents[0])],
 [3.05,()=>game.actions.drawer(drawers[2])],
 [4.35,()=>game.actions.drawer(drawers[1])],
 [5.63,()=>game.actions.drawer(drawers[0])],
 [7.57,game.actions.bed],
 [8.95,()=>fixtures.sleeper.userData.hot.fn()],
 [10.41,game.actions.bed],
 [11.87,()=>game.actions.pop(game.active.find(b=>b.type==='ball'))],
 [12.73,()=>game.actions.pop(game.active.find(b=>b.type==='ball'))],
 [13.26,()=>game.actions.pop(game.active.find(b=>b.type==='ball'))],
 [14.04,()=>game.actions.pop(game.active.find(b=>b.type==='ball'))],
 [14.38,game.events.meteor]]
 return t=>{
 for(const [at,fn] of cue)if(previous<at&&t>=at)fn()
 previous=t
 if(t<3){
 const k=smooth(t/3),look=smooth((t-.93)/.68)-.58*smooth((t-2.37)/.62)
 camera.position.set(.01+k*.45,1.18+.26*k,2.82-.86*k)
 camera.lookAt(.76,.67+.55*look,.09)
 }else if(t<7.35){
 const k=smooth((t-3)/4.35),y=.92-.33*smooth((t-4.32)/.61)-.33*smooth((t-5.63)/.61)
 camera.position.set(-1.29-k*.22,y+1.04-.36*k,1.32-.55*k);camera.lookAt(-2.13,y+.06,.94)
 }else if(t<11.72){
 const k=sin(PI*(t-7.35)/4.37)
 camera.position.set(-.62-k*.61,2.08-.36*k,.26-1.0*k)
 camera.lookAt(-2.48,.84,-1.26)
 }else if(t<15.94){
 const k=smooth((t-11.72)/4.22)
 camera.position.set(-.16+.91*k,1.34+.08*k,3.23)
 camera.lookAt(.17+.49*k,.96+.34*smooth((t-11.85)/.87),.35)
 }else{
 const k=smooth((t-15.94)/4.06)
 camera.position.set(.19+3.12*k,2.2+k,-8.7-k*6.2)
 camera.lookAt(-2.31,1.78+k,-38)
 camera.rotation.z=-.071*k
 }
 }
}