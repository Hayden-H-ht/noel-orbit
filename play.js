import * as T from 'three'
import {camera,v,clamp,smooth,PI,sin,cos} from './world.js'
import {primePrograms} from './upload.js'
import {completeSky} from './sky-stream.js'
import {collectionUI} from './album.js'
import {friendUI} from './friend-ui.js'
import {automatic,online} from './model-bytes.js'
import {logbook} from './navigation.js'
import {movePlayer,bedHeight} from './contact.js'
import {fixtures} from './cabin.js'
import {remainingLabel} from './collection.js'
import {crew,prepareFigure} from './figures.js'
import {targets,hit,presents,drawers as pantry} from './holiday.js'
import {create} from './game.js'
import {showCard,cardOpen} from './card-library.js'
import {onboard,onboardDuration} from './tour.js'
import mp3 from './music.mp3'
const $=s=>document.getElementById(s),canvas=$('room'),body=document.body
let muted=true,preference=false,audio,track=new Audio(),recital=false
window.addEventListener('noel-stage-song',e=>{
 recital=e.detail
 if(recital)track.pause()
 else if(!muted&&!document.hidden)track.play().catch(()=>{})
})
track.preload='none'
track.loop=true;track.volume=.57
function chime(key,manual=false){
 const instrument=manual&&typeof key==='number'&&!preference
 if(instrument&&!audio&&window.AudioContext){audio=new AudioContext();audio.resume()}
 if((muted&&!instrument)||!audio)return
 if(key==='crunch'){
  const t=audio.currentTime,n=audio.sampleRate,b=audio.createBuffer(1,Math.ceil(n*.184),n),a=b.getChannelData(0)
  for(let i=0;i<a.length;i++){
   const k=i/n
   a[i]=(Math.random()-.5)*.19*(Math.exp(-k*54)+.7*Math.exp(-Math.abs(k-.045)*97)+.48*Math.exp(-Math.abs(k-.091)*59))
  }
  const sound=audio.createBufferSource(),tone=audio.createBiquadFilter()
  sound.buffer=b;tone.type='lowpass';tone.frequency.value=3200
  sound.connect(tone).connect(audio.destination);sound.start(t);return
 }
 if(key==='crackle'){
  const t=audio.currentTime,n=audio.sampleRate,buf=audio.createBuffer(1,Math.ceil(n*.85),n),samples=buf.getChannelData(0)
  for(let i=0;i<28;i++){
   const offset=Math.floor(Math.random()*.69*n),gain=.091*(1-offset/n)
   for(let j=0;j<.043*n;j++)samples[offset+j]+=(Math.random()*2-1)*gain*Math.exp(-178*j/n)
  }
  const s=audio.createBufferSource();s.buffer=buf;s.connect(audio.destination);s.start(t);return
 }
 if(key==='boom'||key==='rise'){
 const boom=key==='boom',t=audio.currentTime
 const envelope=audio.createGain(),length=boom?.94:.67
 const source=boom?audio.createBufferSource():audio.createOscillator()
 if(boom){
 const buf=audio.createBuffer(1,Math.ceil(audio.sampleRate*length),audio.sampleRate),samples=buf.getChannelData(0)
 for(let j=0;j<samples.length;j++)samples[j]=Math.random()*2-1
 source.buffer=buf
 const low=audio.createBiquadFilter();low.type='lowpass';low.frequency.setValueAtTime(1900,t);low.frequency.exponentialRampToValueAtTime(116,t+.14)
 source.connect(low);low.connect(envelope)
 }else{
 source.frequency.setValueAtTime(470,t);source.frequency.exponentialRampToValueAtTime(1420,t+.48);source.connect(envelope)
 }
 envelope.gain.setValueAtTime(.0001,t);envelope.gain.exponentialRampToValueAtTime(boom?.67:.024,t+(boom?.008:.137))
 envelope.gain.exponentialRampToValueAtTime(.0001,t+length)
 envelope.connect(audio.destination);source.start(t);source.stop(t+length)
 return
 }
 let scale=typeof key==='number'?[key]:{dream:[659,880,988,1319,1175,988,880],music:[392,494,587,740,880,740,587,494,523,784,1047],gift:[523,659,784,1047,1318],heart:[784,988,1175,1568],bell:[1318,1568,2093,1568,1976,1318],drawer:[147,98],bed:[392,494],gravity:[262,392,523,659,784]}[key]
 scale?.forEach((f,i)=>{
 let osc=audio.createOscillator(),amp=audio.createGain(),t=audio.currentTime+i*(key==='drawer'?.34:.084)
 osc.type=key==='drawer'?'triangle':'sine';osc.frequency.value=f
 amp.gain.setValueAtTime(.00001,t);amp.gain.exponentialRampToValueAtTime(.057,t+.009);amp.gain.exponentialRampToValueAtTime(.00001,t+(key==='drawer'?.16:1.04))
 osc.connect(amp);amp.connect(audio.destination);osc.start(t);osc.stop(t+1.12)
 })
}
function sound(){
 muted=!muted
 if(!muted){if(!track.src)track.src=mp3;audio??=new AudioContext();audio.resume();if(!recital)track.play().catch(()=>{})}else track.pause()
 $('sound').classList.toggle('on',!muted);$('waves').setAttribute('d',muted?'M16 9l6 6m0-6-6 6':'M16 8q4 4 0 8m3-11q7 7 0 14')
}
let messageTimer
function notify(text,prize,overTray=false){
 const t=$('toast')
 t.classList.toggle('over-tray',overTray)
 t.classList.toggle('found',!!prize);t.classList.toggle('rare',!!prize?.rare)
 t.dataset.kind=prize?.fresh?'新发现':''
 if(!text){clearTimeout(messageTimer);t.style.opacity=0;return}
 clearTimeout(messageTimer);$('toast').textContent=text;$('toast').style.opacity=1
 messageTimer=setTimeout(()=>$('toast').style.opacity=0,2400)
}
// Registration is optional. It cannot hold up the first playable
// frame or a user's first interaction. Never claim local library pages.
let registered=false
function keepBoardingPass(){
 if(registered||!online||!globalThis.isSecureContext||!('serviceWorker'in navigator))return
 registered=true
 const start=async()=>{
  const packs=window.noelPacks
  delete window.noelPacks
  if(packs?.size)try{
   const cache=await caches.open('noel-orbit:'+new URL('./',location.href).pathname+':handoff')
   // The five application blocks are unchanged after parsing. Reuse
   // only those bytes, never any player state or dynamic DOM markup.
   const nodes=[...document.querySelectorAll('script:not([src]),head > style:first-of-type')]
   if(nodes.length===5&&nodes[4].dataset.build&&nodes[2].tagName==='STYLE'){
    const content=nodes.map(n=>n.textContent)
    if(['startCabin','loadMaps',null,'prepareCamera'].every((name,i)=>!name||content[i].startsWith('(function '+name+'('))){
     await cache.put(new URL('./',location.href),new Response(new Blob(content)))
    }
   }
   for(const [url,body] of packs)await cache.put(url,new Response(body,{headers:{'Content-Type':'application/octet-stream'}}))
  }catch{}finally{packs.clear()}
  try{await navigator.serviceWorker.register('./boarding-sw.js',{scope:'./',updateViaCache:'none'})}catch{}
 }
 setTimeout(()=>{
  if(window.requestIdleCallback)requestIdleCallback(start,{timeout:3000})
  else start()
 },1500)
}
function boarding(n){
 const root=$('boot'),meter=$('boarding')
 if(root.hidden||root.dataset.error)return
 meter.hidden=false
 if(n<=meter.value)return
 meter.value=n
 const title=n<49?'正在准备船舱':n<61?'正在点亮圣诞树':n<73?'正在摆放礼物':n<90?'正在展开星图':'正在点亮星夜号'
 const label=root.querySelector('span')
 if(label.textContent!==title)label.textContent=title
 root.querySelector('small').textContent=n+'%'
 // Initial assembly jobs yield to the browser. After this point the
 // texture and shader completions already arrive on separate tasks.
 if(n<73)return globalThis.scheduler?.yield?.()??new Promise(resolve=>setTimeout(resolve,0))
}
function cabinView(){
 camera.position.set(0,1.53,3.43);camera.rotation.set(-.032,0,0,'YXZ')
}
async function main(){
 let initial='high'
 try{
  const saved=localStorage.getItem('noel.quality')
  if(['ultra','high','low'].includes(saved))initial=saved
 }catch{}
 boarding.quality=initial
 await boarding(4)
 cabinView()
 let renderer=new T.WebGLRenderer({canvas,powerPreference:'high-performance'})
 const game=await create(renderer,notify,chime,n=>{
  $('total').textContent=n?'还差 '+n+' 款':'已集齐'
  $('book').setAttribute('aria-label','玩偶'+remainingLabel(n))
 },showCard,boarding)
 const showAlbum=collectionUI(game,notify,chime)
 let keys=new Set(),joy=v(),motion=v(),pos=camera.position
 let auto=null,flight=null,time=0,out=false,drag=null,pointer=null,hover=null,stick=null,sway=0
 let hiddenAt=0
 const ray=new T.Raycaster()
 const mobile=matchMedia('(pointer:coarse)').matches
 let bearing=null,viewShip=false
 let ay=0,jump=0,zoom=1,softLook=false,pending=false,edgeX=0,edgeY=0
 const locked=()=>document.pointerLockElement===canvas,aiming=()=>locked()||softLook
 const dialog=()=>$('cabinNote').open||$('christmasFilm').open||$('help').open||$('album').open||$('postcard').open||cardOpen()
 let pausedGuide=null,returnLook='',expectedExit=false
 function pauseLook(){
  if(locked()||pending||softLook)returnLook=softLook?'soft':'lock'
  release(true)
 }
 function resumeLook(){
  if(!returnLook||game.hands.on||game.friend.on||dialog()||flight||auto||document.hidden)return
  const wanted=returnLook
  returnLook=''
  if(locked()&&!expectedExit)return
  if(wanted==='soft'||expectedExit){
   softLook=true;mode();return
  }
  look(true)
 }
 window.addEventListener('noel-drop',resumeLook)
 window.addEventListener('noel-taste-open',()=>{pauseLook();clear();$('hover').hidden=true})
 window.addEventListener('noel-taste-close',()=>{clear();resumeLook()})
 window.addEventListener('noel-hand-open',()=>{
  pauseLook();clear();jump=ay=0
  if(!pausedGuide)return
  trackSeries=pausedGuide.index
  if(pos.distanceTo(pausedGuide.from)<.12)zoom=pausedGuide.zoom
  pausedGuide=null
  document.body.classList.add('tracking')
  $('boxTrail').hidden=false
  refreshGuide()
 })
 window.addEventListener('noel-hand-close',()=>{
  pausedGuide=null;clear();if(trackSeries>=0)refreshGuide();resumeLook()
 })
 const pal=friendUI({game,renderer,play:chime,release(){pauseLook();clear()},aiming,unavailable:()=>!!(out||flight||auto)})
 const sensitivity=$('sensitivity'),quality=$('quality')
 // Start at the balanced 1440p profile on desktop. Ultra remains available
 // from the settings dialog for machines with extra GPU headroom.
 quality.value=initial
 if(automatic)await boarding(98)
 try{
 const q=localStorage.getItem('noel.quality')
 if(['ultra','high','low'].includes(q))quality.value=q
 sensitivity.value=localStorage.getItem('noel.mouse')||100
 }catch{}
 quality.onchange=()=>{try{localStorage.setItem('noel.quality',quality.value)}catch{}resize()}
 sensitivity.oninput=()=>{try{localStorage.setItem('noel.mouse',sensitivity.value)}catch{}}
 function mode(){
 body.classList.toggle('aiming',aiming())
 pointer=null;drag=null;edgeX=edgeY=0
 $('hover').hidden=true
 $('reticle').classList.remove('hot')
 }
 function release(temporary=false){
 if(!temporary)returnLook=''
 pending=softLook=false
 if(locked()){expectedExit=true;document.exitPointerLock()}
 mode()
 }
 function fallback(){
 if(!pending||dialog()||auto)return
 pending=false;softLook=true;mode()
 notify('已开启跟随 · 移到边缘持续转向，Esc 退出')
 }
 function look(restoring=false){
 if(aiming()){release();return}
 if(auto||flight||pending||dialog())return
 pending=true;clear()
 if(restoring===true){softLook=true;mode()}
 try{
 if(!canvas.requestPointerLock){fallback();return}
 const task=canvas.requestPointerLock()
 task?.catch(fallback)
 }catch{fallback()}
 }
 document.addEventListener('pointerlockchange',()=>{
 if(!locked()&&expectedExit){expectedExit=false;mode();clear();return}
 if(locked()&&(auto||flight||dialog()||game.hands.on)){release(true);return}
 if(!locked()&&pending&&softLook)return
 expectedExit=false;pending=softLook=false;mode();clear()
 })
 document.addEventListener('pointerlockerror',fallback)
 function rotate(dx,dy){
 if(dx||dy)bearing=null
 const s=.00178*Number(sensitivity.value)/100/camera.zoom
 camera.rotation.y-=dx*s
 camera.rotation.x=clamp(camera.rotation.x-dy*s,-1.54,1.54)
 }
 document.addEventListener('mousemove',e=>{
 if(!aiming()||auto||flight||dialog()||game.hands.on)return
 rotate(e.movementX,e.movementY)
 if(softLook){
 edgeX=clamp((e.clientX-innerWidth/2)/(innerWidth/2),-1,1)
 edgeY=clamp((e.clientY-innerHeight/2)/(innerHeight/2),-1,1)
 }
 })
 document.addEventListener('mousedown',e=>{
 if(e.target===canvas&&aiming()&&e.button===0&&!auto&&!flight&&!dialog())find(innerWidth/2,innerHeight/2)?.fn()
 })
 canvas.oncontextmenu=e=>{e.preventDefault()}
 canvas.onwheel=e=>{
 if(auto||flight||dialog())return
 e.preventDefault()
 zoom=clamp(zoom*Math.exp(-e.deltaY*(e.deltaMode===1?.05:.0012)),1,2.45)
 }
 $('look').onclick=look
 function album(){
 if(auto||flight)return
 release();clear();showAlbum()
 }
 $('book').onclick=album
 function resize(){
 const [maxPixels,ratio]=quality.value==='ultra'?[mobile?3600000:8294400,Math.max(devicePixelRatio,1.36)]:quality.value==='high'?[mobile?1900000:3145728,Math.min(devicePixelRatio,1.25)]:[mobile?1050000:1843200,Math.min(devicePixelRatio,.85)]
 let scale=Math.min(ratio,Math.sqrt(maxPixels/(innerWidth*innerHeight)),renderer.capabilities.maxTextureSize/Math.max(innerWidth,innerHeight))
 game.fireworks.quality(quality.value);game.wish.quality(quality.value);game.friend.quality(quality.value);fixtures.lights.quality(quality.value)
 game.resize(Math.round(innerWidth*scale),Math.round(innerHeight*scale))
 }
 function clear(){
 edgeX=edgeY=0;keys.clear();joy.set(0,0,0);if(!out)motion.set(0,0,0);drag=null;stick=null;$('knob').style.transform=''
 }
 function state(){
 let flying=game.zero||out
 $('gravity').classList.toggle('on',game.zero)
 $('gravity').disabled=out
 $('gravity').style.opacity=out?.47:1
 $('zone').querySelector('span').textContent=out?'地月空间':'生活舱'
 $('zone').querySelector('em').textContent=flying?'0.0 G':'1.0 G'
 $('rescue').hidden=!out
 $('findBoxes').hidden=out
 $('bearing').hidden=!out
 if(!out){viewShip=false;bearing=null}
 bearingTitle()
 $('exit').textContent=out?'刹车':'找出舱键'
 for(const id of ['tour','reset','gravity'])$(id).hidden=out
 $('up').hidden=$('down').hidden=!flying
 $('hints').lastElementChild.innerHTML=out?'<kbd>C</kbd> 刹车':(flying?'<kbd>空格 / Q</kbd> 升降　':'')+'<kbd>E</kbd> 找出舱键'
 }
 function home(reset=false){
 if(out||flight)return
 endGuide()
 clear();jump=ay=0;camera.zoom=zoom=1;camera.updateProjectionMatrix();auto=flight=null;out=false;body.classList.remove('tour','hide');$('auto').hidden=true
 cabinView()
 if(reset)game.reset()
 state();$('hints').style.opacity=1;hiddenAt=performance.now()+11000
 }
 function toggle(){
 if(out||auto||flight)return
 endGuide();game.gravity();state()
 }
 function locate(){
 if(flight||auto)return
 game.toss()
 if(out){release();body.classList.remove('hide');notify('点击下方「请求接应」返回生活舱');return}
 home();camera.lookAt(0,1.06,-3.3)
 notify('点击正中仪表盘上亮起的「出舱」')
 }
 function bearingTitle(){
 const title=viewShip?'望向地球':'回望飞船',btn=$('bearing')
 btn.title=title+' O';btn.setAttribute('aria-label',title);btn.querySelector('span').textContent=title
 }
 function turnBack(){
 if(!out||flight||auto||dialog())return
 viewShip=!viewShip
 const target=viewShip?v(0,1.91,0):v(-12.3,-4,-96)
 const dir=target.clone().sub(pos).normalize()
 const yaw=Math.atan2(-dir.x,-dir.z)-camera.rotation.y
 bearing={time:0,x:camera.rotation.x,y:camera.rotation.y,
  dx:Math.asin(dir.y)-camera.rotation.x,dy:Math.atan2(Math.sin(yaw),Math.cos(yaw))}
 zoom=1;bearingTitle()
 }
 $('bearing').onclick=turnBack
 function transit(returning){
 if(auto||flight||returning!==out||dialog())return
 bearing=null
 game.hunt.cancel();game.toss();release();clear();motion.set(0,0,0)
 body.classList.remove('hide');$('hover').hidden=true
 $('iris').hidden=false;$('iris').style.opacity=0
 $('iris').textContent=returning?'接应已确认　·　正在对接':'气闸已密封　·　舱外准备'
 flight={returning,age:0,cut:false};chime('gravity')
 }
 hit(fixtures.airlock,'出舱 · 进入地月空间',()=>transit(false))
 $('rescue').onclick=()=>transit(true)
 function tour(){
 if(out||flight)return
 release();home()
 // These two gifts have scheduled cues at 6.2 s and 10.08 s.
 game.actions.prepareBurst()
 for(const id of [0,3])prepareFigure(id).catch(()=>{})
 auto=onboard(game);time=0;body.classList.add('tour')
 if(muted&&!preference)sound()
 if(!muted)track.currentTime=0
 $('auto').hidden=false;$('auto').style.opacity='1';hiddenAt=performance.now()+2600
 }
 function stop(){
 home(true);notify('漫游结束 · 现在可以自由探索')
 }
 function fullscreen(){
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>notify('请使用系统手势退出全屏'))
 else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>notify('当前窗口无法进入全屏'))
 else notify('可从浏览器菜单添加到主屏幕，展开游玩')
 }
 function help(){
  if(flight)return
  release();clear()
  const target=trackSeries>=0?trackSeries:game.friend.pendant?Number(game.friend.pendant.id.slice(0,2))-1:-1
  // Only share a destination. Inventory and custom cards stay local.
  const tray=target<0&&pantry.find(d=>d.open&&pos.distanceTo(d.o.position)<2.5)
  const url=new URL('https://hayden-h-ht.github.io/noel-orbit/')
  if(target>=0)url.searchParams.set('boxes',target+1)
  else if(tray)url.searchParams.set('snacks',pantry.indexOf(tray)+1)
  $('inviteUrl').value=url.href
  $('inviteUrl').hidden=true
  $('inviteHint').textContent=target>=0?'和朋友一起找「'+packages[target].popSeriesName+'」的纸盒。':tray?'打开链接，直接到「'+tray.label+'」抽屉。':'把星夜号发给朋友，各自保存收集进度。'
  $('invite').textContent=target>=0?'复制本系列网址':tray?'复制抽屉网址':'复制网址'
  $('help').showModal()
  $('help').scrollTop=0
 }
 $('invite').onclick=async()=>{
  const field=$('inviteUrl')
  try{
   await navigator.clipboard.writeText(field.value)
   $('inviteHint').textContent='网址已复制，发给朋友就能一起探索。'
  }catch{
   $('inviteHint').textContent='请长按下方网址或按 Ctrl+C 复制。'
   field.hidden=false;field.focus();field.select()
  }
 }
 $('helpClose').onclick=$('ok').onclick=()=>$('help').close()
 $('guide').onclick=help;$('reset').onclick=()=>{if(out||flight)return;home(true);notify('礼盒已重新装好')}
 $('tour').onclick=tour;$('auto').onclick=stop;$('exit').onclick=()=>out?motion.set(0,0,0):locate();$('gravity').onclick=toggle
 $('sound').onclick=()=>{preference=true;sound()};$('full').onclick=fullscreen
 const families=[...Array.from({length:8},(_,i)=>presents.filter(p=>p.popSeries===i)),presents.filter(p=>p.star)]
 const packages=families.map(f=>f[0])
 function available(index,cycle){
  const f=families[index]
  const start=cycle?(f.indexOf(packages[index])+1)%f.length:0
  for(let n=0;n<f.length;n++){
   const p=f[(start+n)%f.length]
   if(p.o.visible)return packages[index]=p
  }
  return packages[index]=f[0]
 }
 let trackSeries=-1,follow=null
 const route=logbook({game,track,notify,paused:()=>muted,
  allowed:()=>!auto&&!flight&&!out&&!game.hands.on&&!game.friend.taste.active,
  prepare(){
   if(game.held)game.toss(true)
   pauseLook();clear();endGuide();jump=ay=0;zoom=1
   game.hunt.cancel()
   if(game.zero){game.gravity(false);state();game.step(0)}
  },
  fly(to,target,level){
   const end=camera.clone()
   end.position.copy(to);end.lookAt(target)
   zoom=level;follow={from:pos.clone(),rot:camera.quaternion.clone(),to,q:end.quaternion.clone(),t:0}
   document.body.classList.remove('hide')
  },restore:resumeLook})
 function endGuide(){
  trackSeries=-1;follow=null;document.body.classList.remove('tracking')
  $('boxTrail').hidden=true
 }
 function refreshGuide(){
  const p=packages[trackSeries]
  if(!p)return
  $('trailName').textContent='0'+(trackSeries+1)+'   '+p.popSeriesName
  const f=families[trackSeries],left=f.filter(o=>o.o.visible).length
  $('trailHint').textContent=p.o.visible?(p.star?'点礼盒解开丝带':'点纸盒捧起拆封')+(f.length>1?' · 余 '+left+' 盒':''):left?'再按当前系列可换一盒':'已开盒 · 在图鉴中补充礼盒'
 }
 function findBoxes(index=0,cycle=false){
  if(auto||flight||out||game.hands.on)return
  if(game.held)game.toss(true)
  game.hunt.cancel();pauseLook();clear();jump=ay=0
  if(game.zero){game.gravity(false);state();game.step(0)}
  trackSeries=(index+families.length)%families.length
  const p=available(trackSeries,cycle),base=p.base
  const yaw=p.approach??p.angle,height=p.s*(p.boxHeight+(p.star?.15:0))
  const center=base.clone().add(v(0,height*.5,0))
  const reach=p.star?1.23:1.059
  const to=v(clamp(base.x+Math.sin(yaw)*reach,-3.14,3.14),center.y+(p.star?1.069:.815),clamp(base.z+Math.cos(yaw)*reach,-2.744,3.405))
  const end=camera.clone()
  end.zoom=1;end.updateProjectionMatrix()
  end.position.copy(to);end.lookAt(center);end.updateMatrixWorld()
  // Measure all eight corners with the real screen aspect. The carton
  // depths and heights vary by series and the camera may be near a wall.
  let w=0,h=0
  for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1]){
   const corner=v(x*p.s*.5,y*height*.5,z*p.s*p.boxDepth*.5)
    .applyAxisAngle(v(0,1,0),p.angle).add(center).project(end)
   w=Math.max(w,Math.abs(corner.x));h=Math.max(h,Math.abs(corner.y))
  }
  zoom=clamp(Math.min(.675/w,.573/h),.73,2.45)
  game.hands.warm(p)
  follow={from:pos.clone(),rot:camera.quaternion.clone(),to,q:end.quaternion.clone(),t:0}
  document.body.classList.remove('hide')
  document.body.classList.add('tracking');$('boxTrail').hidden=false;$('toast').style.opacity='0'
  refreshGuide()
 }
 window.addEventListener('noel-to-stage',()=>{
  pausedGuide=trackSeries<0?null:{index:trackSeries,zoom,from:pos.clone()}
  endGuide();pauseLook();clear();zoom=1;pointer=null
 })
 $('findBoxes').onclick=()=>findBoxes(Math.max(0,families.findIndex(f=>f.some(x=>x.o.visible))))
 $('trailName').onclick=$('trailHint').onclick=()=>findBoxes(trackSeries,true)
 $('trailPrev').onclick=()=>findBoxes(trackSeries-1)
 $('trailNext').onclick=()=>findBoxes(trackSeries+1)
 $('trailExit').onclick=()=>{endGuide();zoom=1}
 window.addEventListener('noel-find-package',e=>findBoxes(e.detail))
 window.addEventListener('noel-refill',()=>{$('meetSanta').hidden=true;if(trackSeries>=0)refreshGuide()})
 function find(x,y){
 if(out||auto||flight||game.hands.on||game.friend.taste.active)return null
 const buddy=game.friend.pick(2*x/innerWidth-1,1-2*y/innerHeight)
 if(buddy)return buddy
 camera.updateMatrixWorld()
 ray.setFromCamera({x:2*x/innerWidth-1,y:1-2*y/innerHeight},camera)
 // The guide already knows the highlighted physical carton. Its oriented
 // hit volume is enough for a direct tap. Retain ordinary selection when
 // reaching around it, walking, or looking for a different object.
 if(trackSeries>=0&&!follow&&!game.held&&Math.abs(x/innerWidth-.5)<.24&&Math.abs(y/innerHeight-.5)<.24){
  const box=packages[trackSeries]?.o
  if(box?.visible&&ray.intersectObject(box,false).length)return box.userData.hot
 }
 const onStage=game.visiting()?.o
 const list=ray.intersectObjects(targets.filter(o=>o.visible&&o!==onStage),true)
 for(let {object} of list){
 if(object.isSprite)continue
 let o=object;while(o&&!o.userData.hot)o=o.parent
 let hidden=false
 for(let a=object;a;a=a.parent)if(!a.visible)hidden=true
 if(hidden)continue
 if(o&&o.visible){
 if(o===fixtures.sleeper&&!o.userData.uncovered)continue
 if(o.userData.blocked?.())continue
 return o.userData.hot
 }
 }
 return null
 }
 function updateHover(){
 if(game.hands.on||(!pointer&&!aiming())||auto||flight||out||drag||dialog()){$('hover').hidden=true;$('reticle').classList.remove('hot');canvas.style.cursor='';return}
 let {x,y}=aiming()?{x:innerWidth/2,y:innerHeight/2}:pointer
 hover=find(x,y);body.classList.toggle('holding',!!game.held);$('reticle').classList.toggle('hot',!!hover);$('hover').hidden=!hover;canvas.style.cursor=hover?'pointer':''
 if(hover){
 let el=$('hover');el.textContent=typeof hover.label==='function'?hover.label():hover.label
 el.style.left=clamp(x+15,4,innerWidth-el.offsetWidth-6)+'px';el.style.top=Math.max(4,y-46)+'px'
 }
 }
 function reveal(){
 if(auto){$('auto').style.opacity=1;hiddenAt=performance.now()+2200}
 }
 // A press gives the selected carton one gesture's head start. Only
 // prepare its paper, card and cabin rig. Release still performs the full
 // hit test, and only a real pick can start the large portrait download.
 const parcelAt=new Map(presents.map(p=>[p.o,p]))
 function anticipate(x,y){
  if(out||follow||game.held||game.friend.on||game.friend.taste.active||trackSeries>=0)return
  camera.updateMatrixWorld()
  ray.setFromCamera({x:2*x/innerWidth-1,y:1-2*y/innerHeight},camera)
  const hit=ray.intersectObjects(presents.filter(p=>p.o.visible).map(p=>p.o),false)[0]
  if(hit)game.hands.warm(parcelAt.get(hit.object))
 }
 canvas.onpointerdown=e=>{
 if(game.hands.on)return
 if(auto){stop();return}
 if(e.button===2){e.preventDefault();look();return}
 if(aiming()||flight||drag||e.button!==0)return
 if(pal.dismiss())return
 const here=game.friend.pick(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight)
 canvas.setPointerCapture(e.pointerId)
 if(!here)anticipate(e.clientX,e.clientY)
 const plush=game.held?.stocking&&find(e.clientX,e.clientY)===game.held.o.userData.hot?game.held:null
 drag={id:e.pointerId,here,plush,x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,moved:false}
 }
 canvas.onpointermove=e=>{
 reveal()
 if(aiming())return
 if(e.pointerType==='mouse')pointer={x:e.clientX,y:e.clientY}
 const x=e.clientX,y=e.clientY
 game.friend.look(2*x/innerWidth-1,1-2*y/innerHeight)
 if(!drag||drag.id!==e.pointerId)return
 if(Math.hypot(x-drag.startX,y-drag.startY)>5)drag.moved=true
 if(drag.moved){
 if(drag.plush&&game.held===drag.plush){
  const b=drag.plush,s=5.6/Math.min(innerWidth,innerHeight,820)
  b.turn=(b.turn??b.handYaw??0)+(x-drag.x)*s
  b.tilt=clamp(b.tilt+(y-drag.y)*s,-1.27,1.27)
 }
 else if(drag.here?.rub)game.friend.pet(Math.sign(x-drag.x))
 else if(drag.here?.turn!=null)game.friend.twist(x-drag.x,y-drag.y,drag.here.turn)
 else if(drag.here?.star==null){
 let s=1.68/Math.min(innerHeight,880)*Number(sensitivity.value)/100/camera.zoom
 camera.rotation.y-=(x-drag.x)*s;camera.rotation.x=clamp(camera.rotation.x-(y-drag.y)*s,-1.48,1.48)
 pointer=null
 }
 }
 drag.x=x;drag.y=y
 }
 canvas.onpointerup=e=>{
 if(drag?.id!==e.pointerId)return
 if(!drag.moved){
 if(drag.here?.star!=null)drag.here.fn()
 else find(e.clientX,e.clientY)?.fn()
 }
 drag=null
 }
 canvas.onpointercancel=()=>{drag=null};canvas.onpointerleave=()=>{pointer=null}
 const pad=$('stick')
 pad.onpointerdown=e=>{if(auto)return;pad.setPointerCapture(e.pointerId);stick=e.pointerId;pad.onpointermove(e)}
 pad.onpointermove=e=>{
 if(stick!==e.pointerId)return
 let a=pad.getBoundingClientRect(),x=e.clientX-a.left-a.width/2,y=e.clientY-a.top-a.height/2,s=Math.max(30,Math.hypot(x,y))
 joy.set(x/s,0,y/s);$('knob').style.transform='translate('+joy.x*30+'px,'+joy.z*30+'px)'
 }
 pad.onpointercancel=pad.onpointerup=e=>{if(stick===e.pointerId){stick=null;joy.set(0,0,0);$('knob').style.transform=''}}
 for(let [id,code] of [['up','Space'],['down','KeyQ']]){
 let b=$(id);b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys.add(code)}
 b.onpointerup=b.onpointercancel=()=>keys.delete(code)
 }
 const shortcuts={KeyX:()=>findBoxes(trackSeries+1),KeyL:look,KeyB:album,KeyT:game.toss,KeyN:game.events.snowfall,KeyK:game.events.meteor,KeyU:game.display,KeyJ:()=>game.events.light(),KeyG:toggle,KeyE:locate,KeyO:turnBack,KeyF:fullscreen,KeyR:()=>home(),KeyH:()=>body.classList.toggle('hide'),KeyM:()=>$('sound').click(),KeyP:tour,Slash:help}
 window.onkeydown=e=>{
 if(flight||e.ctrlKey||e.altKey||e.metaKey)return
 if(e.target.closest?.('#concertPanel')&&(e.target.matches('select,input')||['Space','Enter'].includes(e.code)))return
 if(dialog()){if(!cardOpen()&&e.code==='KeyB'&&$('album').open)$('album').close();return}
 if(game.friend.taste.key(e))return
 if(game.hands.key(e))return
 if(e.code==='Escape'&&aiming()){release();return}
 if(trackSeries>=0&&e.code==='Escape'){endGuide();zoom=1;return}
 if(trackSeries>=0&&['ArrowLeft','ArrowRight'].includes(e.code)){e.preventDefault();findBoxes(trackSeries+(e.code==='ArrowLeft'?-1:1));return}
 if(e.code==='Space'||e.code.startsWith('Arrow'))e.preventDefault()
 if(e.repeat)return
 if(auto){stop();return}
 if(pal.key(e.code)){e.preventDefault();return}
 if(e.code==='Space'&&!game.zero&&!out&&!flight&&jump===0)ay=3.35
 keys.add(e.code);shortcuts[e.code]?.()
 }
 window.onkeyup=e=>keys.delete(e.code)
 window.onblur=()=>{clear();if(softLook)release()}
 // Mobile browser bars can emit a stream of resize events. Coalesce
 // changes before reallocating the color, depth and MSAA buffers.
 let resizeAt=0
 window.onresize=()=>{resizeAt=performance.now()+85}
 let msTime=0
 function walk(dt){
 msTime+=dt
 if(flight){
 const f=flight,t=f.age+=dt
 $('iris').style.opacity=Math.min(smooth(t/.46),1-smooth((t-.82)/.73))
 if(t>=.61&&!f.cut){
 f.cut=true;out=!f.returning;zoom=camera.zoom=1;camera.updateProjectionMatrix()
 jump=ay=0;state()
 camera.rotation.set(out?-.056:-.084,out?.081:0,0,'YXZ')
 pos.set(0,out?2.13:1.53,out?-6.64:3.36)
 }
 if(f.cut&&out){pos.z=-6.64-2.47*(t-.61);pos.y=2.13+.19*(t-.61)}
 if(t>=1.58){
 flight=null;clear();$('iris').hidden=true
 if(out)motion.set(0,.19,-2.47)
 notify(out?'空格上升 · Q 下降 · C 刹车':'已接应 · 欢迎回到星夜号')
 }
 return
 }
 if(out&&bearing){
 const k=smooth((bearing.time+=dt)/.86)
 camera.rotation.x=bearing.x+k*bearing.dx
 camera.rotation.y=bearing.y+k*bearing.dy
 if(k===1)bearing=null
 }
 if(softLook){
 const edge=x=>Math.sign(x)*Math.max(0,Math.abs(x)-.89)*9*dt*750
 rotate(edge(edgeX),edge(edgeY))
 }
 if(follow){
  const a=follow,t=smooth((a.t+=dt)/.51)
  pos.lerpVectors(a.from,a.to,t);camera.quaternion.slerpQuaternions(a.rot,a.q,t)
  if(t===1){
   follow=null
  }
  return
 }
 let press=(...c)=>Number(c.some(k=>keys.has(k)))
 let fly=game.zero||out
 let dir=v(press('KeyD','ArrowRight')-press('KeyA','ArrowLeft')+joy.x,0,press('KeyS','ArrowDown')-press('KeyW','ArrowUp')+joy.z)
 if(trackSeries>=0&&(dir.lengthSq()||ay)){endGuide();zoom=1}
 if(trackSeries>=0&&!fly){motion.setScalar(0);return}
 if(fly)jump=ay=0
 if(fly)dir.applyQuaternion(camera.quaternion);else dir.applyAxisAngle(v(0,1,0),camera.rotation.y)
 if(fly)dir.y+=press('Space')-press('KeyQ')
 const boost=press('ShiftLeft','ShiftRight')
 dir.clampLength(0,1)
 if(out){
 motion.addScaledVector(dir,dt*(boost?7.8:3.6)).multiplyScalar(Math.exp(-dt*(press('KeyC')?6.8:.065))).clampLength(0,boost?14:9)
 pos.addScaledVector(motion,dt)
 const roll=.037*sin(msTime*.63)-.072*dir.x
 camera.rotation.z+=(roll-camera.rotation.z)*(1-Math.exp(-dt*2))
 for(let [axis,min,max] of [['x',-54,54],['y',-31,38],['z',-51,-6]]){
 const b=clamp(pos[axis],min,max)
 if(b!==pos[axis]){pos[axis]=b;motion[axis]*=-.23}
 }
 const radial=pos.clone().sub(v(-20,-35,-96))
 if(radial.length()<53){
 radial.normalize();pos.copy(v(-20,-37,-96)).addScaledVector(radial,53)
 motion.addScaledVector(radial,-Math.min(0,motion.dot(radial)))
 }
 $('speed').textContent=motion.length().toFixed(1)+' m/s'
 }else{
 motion.lerp(dir.multiplyScalar(2.05*(boost?1.79:1)),1-Math.exp(-dt*(fly?5:13)))
 movePlayer(pos,motion,dt,fly)
 if(!fly){
 sway+=dt*8
 if(ay||jump){ay-=dt*9.4;jump=Math.max(0,jump+ay*dt);if(!jump)ay=0}
 const level=1.53+bedHeight(pos)
 if(jump)pos.y=level+jump
 else pos.y+=(level+.021*Math.min(1,motion.length())*sin(sway)-pos.y)*Math.min(1,dt*9)
 }
 pos.y=clamp(pos.y,1.04,3.26)
 }
 }
 let last=performance.now(),hoverClock=0,firstDraw=true,raf=0,lost=false,hideBoot=0,restoreTimer=0
 function schedule(){
  if(!raf&&!lost&&!document.hidden)raf=requestAnimationFrame(tick)
 }
 function suspend(){
  if(raf)cancelAnimationFrame(raf)
  raf=0
  clear();release();game.hands.releaseTouch();game.friend.band.suspend()
 }
 function resume(){
  game.friend.band.resume()
  last=performance.now()
  resizeAt=last
  schedule()
 }
 document.addEventListener('visibilitychange',()=>document.hidden?suspend():resume())
 window.addEventListener('pageshow',event=>{if(event.persisted)resume()})
 // On memory pressure the OS may reclaim the graphics context of a
 // background tab. Three rebuilds the GPU resources from the same meshes.
 // Keep the current figure, its animation, and its collection entry alive.
 canvas.addEventListener('webglcontextlost',e=>{
  e.preventDefault()
  lost=true
  suspend()
  clearTimeout(hideBoot)
  const boot=$('boot')
  boot.hidden=false;boot.style.opacity=1
  boot.querySelector('span').textContent='正在恢复星夜号'
  boot.querySelector('small').textContent='正在重新连接图形设备，已收集的款式会保留'
  $('boarding').hidden=true
  restoreTimer=setTimeout(()=>{if(lost)boot.querySelector('a').hidden=false},8500)
 })
 canvas.addEventListener('webglcontextrestored',()=>{
  clearTimeout(restoreTimer)
  $('boot').querySelector('a').hidden=true
  lost=false;firstDraw=true
  resume()
 })
 function tick(ms){
 raf=0
 if(lost||document.hidden)return
 primePrograms()
 if(resizeAt&&ms>=resizeAt){resizeAt=0;resize()}
 let dt=clamp((ms-last)*.001,0,.085);last=ms
 if(!dialog()){
 if(Math.abs(camera.zoom-zoom)>.0001){camera.zoom+=(zoom-camera.zoom)*(1-Math.exp(-16*dt));camera.updateProjectionMatrix()}
 if(auto){time+=dt;auto(time);if(time>=onboardDuration)stop()}
 else if(!game.hands.on&&!game.friend.taste.active)walk(dt)
 let steps=Math.max(1,Math.ceil(dt*60));for(let i=0;i<steps;i++)game.step(dt/steps)
 game.draw(pal.photoPending,ms)
 pal.refresh()
 if((hoverClock+=dt)>.06){updateHover();hoverClock=0}
 if(ms>hiddenAt)(auto?$('auto'):$('hints')).style.opacity='0'
 }
 if(!lost&&firstDraw){
  firstDraw=false
  boarding(100);$('boot').style.opacity=0
  completeSky(renderer,()=>game.hands.on||game.friend.on||game.friend.taste.active||
   trackSeries>=0||follow||drag||stick||motion.lengthSq()>.001,()=>out||flight||auto)
  hideBoot=setTimeout(()=>{
   if(lost)return
   $('boot').hidden=true
   keepBoardingPass()
   requestAnimationFrame(game.idleFabrics)
  },164)
 }
 schedule()
 }
 resize();home()
 const requested=new URLSearchParams(location.search).get('boxes')
 if(requested!==null)findBoxes(clamp((Number(requested)||1)-1,0,families.length-1)|0)
 else{
  // A shared snack link opens the real drawer without taking a serving,
  // changing the visitor's collection or switching into a separate viewer.
  const params=new URLSearchParams(location.search)
  if(['socks','globe','bed','tree','sky','concert'].includes(params.get('place')))route.navigate(params.get('place'))
  const number=params.get('snacks')
  if(/^[1-3]$/.test(number)){
   const tray=pantry[Number(number)-1],front=tray.o.position
   pos.set(front.x+(camera.aspect<.85?1.60:1.27),1.53,front.z)
   camera.lookAt(front.x+.376,front.y+.075,front.z)
   game.actions.drawer(tray)
  }
 }
 schedule()
}
main().catch(e=>{
 console.error(e)
 const boot=$('boot')
 boot.dataset.error='1'
 boot.querySelector('a').hidden=false
 boot.querySelector('small').hidden=true
 $('boarding').hidden=true
 boot.querySelector('span').textContent=e.boarding?'船舱资源尚未加载完成，请检查网络后再试。':'无法载入 3D 场景，请在启用硬件加速的 Chrome 或 Edge 中打开。'
})
