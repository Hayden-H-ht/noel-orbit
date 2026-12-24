import * as T from 'three'
import {camera} from './world.js'
import {fixtures} from './cabin.js'
import {movePlayer} from './contact.js'
import {rates,roll} from './collection.js'
import {presents,drawers} from './holiday.js'
import {create} from './game.js'
import {highlights} from './highlights.js'
import {cruise} from './tour.js'
async function run(){
 const {w,h,fps,start,end,mode}=options
 const renderer=new T.WebGLRenderer({preserveDrawingBuffer:true})
 let game=await create(renderer)
 game.resize(w,h)
 if(mode==='check'){
 const step=n=>{for(let j=0;j<n;j++)game.step(1/60)}
 async function shot(i,from,to){
 camera.position.set(...from);camera.lookAt(...to);game.draw()
 const data=await new Promise(r=>renderer.domElement.toBlob(r,'image/jpeg',.96))
 await fetch('/'+i,{method:'POST',body:data})
 }
 if(presents.length!==20)throw Error('presents')
 await shot(0,[0,1.53,3.43],[0,1.03,-3.29])
 game.actions.open(presents[7]);step(190)
 for(let n=0;n<5;n++){fixtures.socks[0].userData.hot.fn();step(34)}
 step(42)
 const santa=game.active.find(a=>a.type==='santa')
 if(!santa)throw Error('missing Santa')
 const p=santa.o.position
 await shot(1,[p.x+1.7,1.64,p.z+.31],p.toArray())
 santa.o.userData.hot.fn()
 if(!presents[7].o.visible)throw Error('Santa did not restock bed gift')
 const distribution=rates.map(()=>0)
 for(let [series,n] of [[0,200],[1,432]])for(let i=0;i<n;i++)distribution[roll((i+.5)/n,series)]++
 const weights=[20,19,18,17,16,15,14,13,12,11,6,3,12,10,13,1,71,71,71,71,71,71,6]
 if(!distribution.every((count,i)=>count===weights[i])||distribution.length!==weights.length)throw Error('lottery')
 await report('All 632 tickets: '+distribution.join(','))
 game.refill();step(5)
 const eye=new T.Vector3(presents[0].o.position.x,1.53,presents[0].o.position.z+1.24),forward=new T.Vector3(0,0,-3),giftCenter=presents[0].o.position.clone()
 let contacts=0
 for(let i=0;i<150;i++){
 forward.set(0,0,-3);movePlayer(eye,forward,.02,false)
 if(Math.hypot(eye.x-giftCenter.x,eye.z-giftCenter.z)<.52)throw Error('walked through gift')
 if(Math.abs(eye.x)>.001)contacts++
 }
 if(!contacts||eye.z<-2.721)throw Error('No wall or box contact')
 await report('Walk and slide around gift: '+eye.toArray())
 await shot(2,[.38,1.57,2.49],[.75,.87,.05])
 const reveal=i=>shot(i,[.38,1.57,2.49],[.75,.87,.05])
 game.actions.open(presents[0]);step(16);await reveal(12);step(18);await reveal(13);step(22);await reveal(14)
 game.refill();step(5)
 const popBox=presents.find(x=>x.pool==='pop');if(!popBox)throw Error('missing physical POP MART box')
 game.actions.open(popBox);step(58);await new Promise(r=>setTimeout(r,260));step(20)
 if(game.popAlbum.remaining!==52)throw Error('POP MART collection progress')
 if(!game.active.some(x=>x.type==='popToy'))throw Error('POP MART model did not emerge')
 await report('Physical POP MART box flow OK: '+game.active.filter(x=>x.type==='popToy').length)
 game.reset();step(60)
 const bedShot=i=>shot(i,[-.79,2.04,.1],[-2.48,.86,-1.33])
 await bedShot(3);game.actions.bed();step(34);await bedShot(4);step(62);await bedShot(5)
 fixtures.sleeper.userData.hot.fn();step(71)
 await bedShot(15)
 game.actions.bed();step(39);await bedShot(16);step(40);await bedShot(6)
 for(let j=0;j<3;j++){
 const d=drawers[j];game.actions.drawer(d);step(50)
 await shot(17+j,[-1.26,d.o.position.y+.91,1.1],[-2.11,d.o.position.y,.94])
 d.items[0].o.userData.hot.fn()
 if(d.items[0].o.visible)throw Error('drawer failed')
 }
 if(drawers.some(d=>d.items.some(item=>!item.name||!Number.isInteger(item.flavor))))throw Error('invalid pantry item')
 await report('all drawers OK')
 game.reset();step(5)
 for(let j=0;j<4;j++){
 const b=game.active.find(a=>a.type==='ball')
 game.actions.pop(b);step(26)
 if(!j)await shot(20,[0,1.3,2.9],[0,1.21,.58])
 step(43)
 await shot(7+j,[0,1.3,2.9],[0,1.21,.58])
 step(35);if(!j)await shot(21,[0,1.3,2.9],[0,1.21,.58])
 step(98)
 }
 game.events.meteor();step(177)
 await shot(11,[.3,2.52,-10.35],[-2.3,.54,-36])
 game.reset()
 for(let p of presents)game.actions.open(p)
 step(55);game.gravity(true);step(177);game.gravity(false);step(371)
 let invalid=0,overlap=0,max=0
 for(let [i,a] of game.active.entries()){
 const p=a.o.position
 if(!Number.isFinite(p.length())||p.y<a.radius||Math.abs(p.x)>3.46||Math.abs(p.z)>3.46)invalid++
 for(let b of game.active.slice(0,i)){
 const pen=a.radius+b.radius-p.distanceTo(b.o.position)
 if(pen>.009)overlap++
 max=Math.max(max,pen)
 }
 }
 await report('Stress '+game.active.length+' objects. Invalid '+invalid+', overlap '+overlap+', max penetration '+max)
 if(invalid||max>.06)throw Error('contacts failed')
 await shot(22,[0,1.53,3.35],[0,.65,-1])
 await report('done')
 return
 }
 const tour=mode==='reel'?highlights(game):cruise(game)
 await report('SparkJS '+game.spark)
 const samples=[0,5.8,6.68,8.1,11.2,13.81,18,24.4,29.33,35.57,38.5,43,47,55.98]
 let t=0
 for(let i=0;i<(mode==='test'?samples.length:Math.round((end-start)*fps));i++){
 const goal=mode==='test'?samples[i]:i/fps+start
 while(t+.000001<goal){let dt=Math.min(goal-t,1/60);t+=dt;tour(t);game.step(dt)}
 tour(goal);game.draw()
 if(mode==='test'){await new Promise(r=>setTimeout(r,95));game.draw()}
 let data=await new Promise(r=>renderer.domElement.toBlob(r,'image/jpeg',.958));await fetch('/'+(i+Math.round(start*fps)),{method:'POST',body:data})}
 await report('done')
}
run().catch(e=>report('ERROR '+e.stack))
