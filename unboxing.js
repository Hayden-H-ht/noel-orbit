import {T,PI,clamp,smooth,v,mesh,plane,lit,group,camera as cabin} from './world.js'
import {chooseInBox,contentsOf,warmScene,loadPopModel,loadDetail,disposeModel,cardData,portrait,setAttachments} from './popmart.js'
import {automatic,localLibrary,online} from './model-bytes.js'
import {rigPendant,poseHeld,releaseRig} from './pop-rig.js'
import {pendantActor} from './pop-actor.js'
import {pendantAct} from './pop-acts.js'
import {cardArt,showCard,cardOpen} from './card-library.js'
import {openLid,resetPopBox} from './carton.js'
import {packContents} from './pouch.js'

const $=id=>document.getElementById(id)
const lerp=(a,b,t)=>a+(b-a)*t
const pose=(x,y,z,scale,rx=0,ry=0,rz=0)=>({
 position:v(x,y,z),quaternion:new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'XYZ')),scale
})
function snapshot(o){return {position:o.position.clone(),quaternion:o.quaternion.clone(),scale:o.scale.x}}
function move(o,a,b,t,arc=0){
 o.position.lerpVectors(a.position,b.position,t);o.position.y+=Math.sin(PI*t)*arc
 o.quaternion.slerpQuaternions(a.quaternion,b.quaternion,t)
 o.scale.setScalar(lerp(a.scale,b.scale,t))
}
const extraNames={
 '01-05':['取下头套','戴上头套'],'01-07':['卸下飞行翼','装上飞行翼'],
 '02-10':['收进花环门','合上小门','取出小挂件'],'02-11':['摘下松树帽','戴上松树帽']
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const offFile=!automatic
// A hand layer shares the ship's framebuffer. We transfer the selected physical
// package intact and return its very same pendant to cabin physics on release.
export function makeHands({play,acquire,drop,record,friend}){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(2*Math.atan(1/4)*180/PI,1,.01,50)
 camera.position.z=4;camera.lookAt(0,0,0)
 const shade=lit(0x100d1c,{transparent:true,opacity:0,depthWrite:false})
 const shadePlane=plane(scene,shade,64,12,0,0,-4)
 shadePlane.renderOrder=-100
 scene.add(new T.HemisphereLight(0xfff7f0,0xffdfcd,1.43))
 for(const [c,p,i] of [[0xfff6ec,[-3.16,4,5.1],2.12],[0xeceeff,[3,1,3.2],.72],[0xffe6b8,[.7,2.3,-3],2.55]]){
  const light=new T.DirectionalLight(c,i);light.position.set(...p);scene.add(light)
 }
 const ui=$('inHand'),main=$('tearOpen'),file=$('meshFile'),status=$('handStatus')
 const socket=group(scene),ray=new T.Raycaster()
 let live=null,aspect=1,pointer=null
 function resize(w,h){
  aspect=w/h;camera.aspect=aspect;camera.updateProjectionMatrix()
 }
 function activate(entry,p=null){
  const a=live={entry,p,age:0,time:0,phase:p?'fetching':'held',caught:false,auto:true,
    tilt:.07,yaw:-.257,saved:false,hardware:true,accessory:true,props:true,door:0,inside:0,storage:0,
    zoom:1,request:null,moving:false,manual:false,activeTime:0,turnV:0,nodV:0,playing:false,progress:0,retries:0}
  document.body.classList.add('unboxing')
  ui.hidden=false;ui.dataset.step=a.phase
  $('hover').hidden=true;$('toast').style.opacity=0
  $('handSeries').textContent=entry.series
  $('handTitle').textContent=p?'拆开盲盒':entry.cn
  $('handItems').hidden=true;$('handTools').hidden=true
  $('handStamp').textContent='0'+entry.id.slice(1,2)+'   /   07'
  $('handStamp').dataset.rare='false'
  $('handItems').textContent=''
  $('handQuality').textContent=''
  $('handQuality').classList.remove('hi')
  $('handClose').title=p?'放回原处':'轻放回舱'
  $('handClose').setAttribute('aria-label',$('handClose').title)
  main.hidden=!p;main.disabled=!!p
  main.textContent='正在捧起…'
  status.textContent=p?'拖动可以转动盒身':'拖动旋转，滚轮或双指缩放'
  window.dispatchEvent(new Event('noel-hand-open'))
  return a
 }
 function phase(a,name){a.phase=name;ui.dataset.step=name}
 function showProgress(a){
  if(live!==a)return
  $('handQuality').textContent=a.hi?'2,000,000 面':a.request?'200 万面 · '+(a.progress>=.98?'正在解码':Math.floor(100*a.progress)+'%'):a.error?'高清暂未载入':offFile?'舱内网格':'正在准备…'
 }
 function labels(a){
  const id=a.entry.id,detail=$('handDetail')
  $('handExtra').hidden=!extraNames[id]
  $('handExtra').textContent=extraNames[id]?.[id==='02-10'?a.storage:a.accessory?0:1]||''
  $('handExtra').disabled=!!a.stowing
  $('handLoop').textContent=a.hardware?'隐藏挂绳':'显示挂绳'
  $('handLoop').hidden=['02-11','01-05'].includes(id)&&!a.accessory
  $('handProps').hidden=!a.pack
  $('handProps').textContent=a.props?'收起包装':'展开包装'
  $('handProps').setAttribute('aria-pressed',String(a.props))
  const useFile=offFile||(localLibrary&&a.needFile)
  detail.hidden=!!(a.hi||a.request)||automatic&&!a.error
  detail.textContent=useFile?'载入 200 万面':'重试高清'
  detail.disabled=!!a.request
  detail.title=useFile?'选择 detail/'+id+'.glb.gz 或对应的原模 GLB':'重新载入 '+a.entry.cn+' 的 200 万面网格'
  $('handPlay').title='摸摸头、喂食、'+pendantAct(a.entry)[0]+'、合演、合影或捉迷藏'
  $('handPlay').disabled=!!a.stowing
  showProgress(a)
  $('handQuality').classList.toggle('hi',!!a.hi)
  $('handItems').hidden=!a.props
  if(a.pack)for(const o of [a.p.carton,a.pack.bag,a.pack.card,a.pack.packet]){
   o.visible=a.props&&(o!==a.pack.packet||contentsOf(a.entry).sachet)
  }
 }
 function revealTitle(a,result){
  const {entry}=a,details=contentsOf(entry)
  $('handTitle').textContent=entry.cn
  $('handSeries').textContent=entry.series
  const stamp=$('handStamp')
  stamp.textContent=(entry.type===2?'隐藏款  ·  ':'')+entry.id
  stamp.dataset.rare=String(entry.type===2)
  $('handItems').textContent=[details.pouch,'角色卡',details.sachet?'防护小包':'',details.parts].filter(Boolean).join('  ·  ')
  $('handTools').hidden=false
  $('handClose').title='轻放回舱';$('handClose').setAttribute('aria-label','轻放回舱')
  main.hidden=true
  a.found=result?(result.fresh?'新发现':'已收集 × '+result.count)+'   ·   '+(result.remaining?'七系列还差 '+result.remaining+' 款':'七系列已集齐'):''
  status.textContent=a.found||'拖动旋转，滚轮或双指缩放'
  labels(a)
 }
 async function prepare(a){
  try{
   phase(a,'fetching');main.disabled=true;main.textContent='正在捧起…'
   const entry=a.entry,p=a.p
   const contents=Promise.all([loadPopModel(entry),portrait(entry)])
   // Start the selected mesh alongside the scene model and card. Both
   // completion orders attach the same model to exactly one cradle.
   if(automatic)requestDetail(a)
   const [model,icon]=await contents
   if(live!==a)return
   const desc=cardData(entry,icon)
   const faces=await Promise.all([cardArt(desc),cardArt(desc,'back')])
   if(live!==a)return
   const pack=a.pack=packContents(entry,model,faces)
   a.icon=icon
   if(a.hi)putInside(a)
   else if(automatic&&!a.request&&!a.retryTimer)requestDetail(a)
   // These are placed between the side walls, beneath the two retaining flaps.
   p.wrap.add(pack.bag,pack.card,pack.packet)
   pack.bag.position.set(0,p.boxHeight*.49,.025)
   pack.card.position.set(.035,p.boxHeight*.42,-p.boxDepth*.43)
   pack.card.rotation.y=PI
   pack.packet.position.set(-.249,.176,p.boxDepth*.433)
   phase(a,'sealed');a.loaded=a.age
   main.disabled=false;main.textContent='撕开纸盒'
   status.textContent='拖动看盒身，轻点拆开'
  }catch(error){
   if(live!==a)return
   // Keep a completed detail mesh for this exact reservation. Stop
   // incomplete downloads and backoff timers until the player retries.
   a.request?.abort();a.request=null
   clearTimeout(a.retryTimer);a.retryTimer=null
   a.retries=0;a.error=false
   phase(a,'failed');main.disabled=false;main.textContent='重新载入'
   status.textContent='盒子还在，图鉴未变。请检查网络后重试。'
   console.warn('Cannot unwrap '+a.p.popSeriesName,error)
  }
 }
 function warm(p){
  const net=navigator.connection
  if(!online||live||document.hidden||navigator.onLine===false||net?.saveData||/2g/.test(net?.effectiveType))return
  if(p.o.visible&&!p.popOpening)warmScene(p.reserved??=chooseInBox(p.popSeries))
 }
 function pick(p){
  if(live||!p.o.visible||p.popOpening)return
  p.reserved??=chooseInBox(p.popSeries)
  const a=activate(p.reserved,p)
  p.popOpening=a
  const center=p.o.localToWorld(v(0,p.s*p.boxHeight/2,0)).project(cabin)
  const distance=cabin.position.distanceTo(p.o.position)
  const startScale=clamp(p.s*cabin.zoom/(distance*Math.tan(cabin.fov*PI/360)),.025,.78)
  a.start=pose(clamp(center.x,-1,1)*aspect,clamp(center.y,-1,1),0,startScale)
  a.start.quaternion.copy(cabin.quaternion).invert().multiply(p.o.getWorldQuaternion(new T.Quaternion()))
  p.o.visible=p.shadow.visible=false
  socket.add(p.wrap)
  p.wrap.scale.setScalar(1);p.wrap.position.set(0,-p.boxHeight/2,0)
  socket.visible=true
  step(0)
  play('drawer');prepare(a)
 }
 function unseal(a){
  if(a.phase!=='sealed')return
  a.auto=false
  a.source=snapshot(socket)
  a.time=0;phase(a,'unfold')
  main.textContent='取出挂件'
  status.textContent='封条已撕开'
  play('tear')
 }
 function readyPose(a){
  return pose(0,.035,0,Math.min(1.18/a.p.boxHeight,1.24*aspect),.178+a.tilt,a.yaw)
 }
 function advance(){
  const a=live
  if(!a)return
  if(a.phase==='failed')prepare(a)
  else if(a.phase==='sealed')unseal(a)
  else if(a.phase==='unfold')a.fast=true
 }
 function layout(a){
  const small=aspect<1.08,spread=small?Math.min(.72,aspect*.704):Math.min(1.08,aspect*.74)
  const f=small?Math.min(.79,aspect*1.08):1
  const low=small?-.347:-.075
  const cardWidth=(small?.415:.375)*f
  return {
   carton:pose(-spread,low-(small?.181:.312),-.51,(small?.534:.631)*f/a.p.boxHeight,.213,-.455,-.049),
   bag:pose(-spread*(small?.637:.695),low-(small?.121:.17),-.155,(small?.342:.388)*f,.09,.22,-.109),
   card:pose(spread,low+.037,-.18,cardWidth/.502,.043,-.18,-.086),
   packet:pose(-spread*1.04,low-(small?.142:.245),.045,.69*f,.03,.09,.052)
  }
 }
 function lift(a,u){
  const {pack,p}=a,h=p.boxHeight
  const up=smooth((u-.949)/.93),zoom=smooth((u-.161)/.612)
  const framing=pose(0,.034-.242*zoom-.195*up,0,Math.min(lerp(1.16,.731,zoom)/h,aspect*1.04),
    .21+.069*Math.sin(PI*zoom),-.267-.083*Math.sin(PI*zoom))
  move(socket,a.source,framing,smooth(u/.55))
  openLid(p,u)
  // Wait until the flaps clear the mouth before lifting the real inner items out.
  pack.bag.position.y=h*(.49+1.073*up)
  pack.card.position.y=h*(.42+1.17*smooth((u-1.11)/.76))
  pack.packet.position.y=.176+h*1.19*smooth((u-1.225)/.662)
 }
 function takeOut(a){
  const {p,pack}=a
  lift(a,1.9)
  socket.updateWorldMatrix(true,true)
  a.startParts={}
  for(const [k,o] of Object.entries({carton:p.carton,bag:pack.bag,card:pack.card,packet:pack.packet})){
   scene.attach(o);a.startParts[k]=snapshot(o)
  }
  socket.visible=false
  status.textContent=contentsOf(a.entry).cord?'松开抽绳':'撕开内袋'
  play('drawer')
 }
 function unveil(a,t){
  const {p,pack:b,startParts:s}=a
  const goals=layout(a)
  const spread=smooth((t-1.9)/.72)
  const bagScale=Math.min(.85,aspect*1.36)
  const open=smooth((t-2.51)/.52),out=smooth((t-2.934)/.72),arrive=smooth((t-3.51)/.683)
  move(p.carton,s.carton,goals.carton,spread,-.08)
  const wait=pose(goals.card.position.x*.79,-.162,-.58,goals.card.scale*.75,0,PI-.21,-.16)
  move(b.card,s.card,wait,spread,.072)
  if(t>2.72)move(b.card,wait,goals.card,smooth((t-2.72)/1.079),.101)
  move(b.packet,s.packet,goals.packet,smooth((t-1.91)/.82),.059)
  const middle=pose(0,.046,0,bagScale,.111,-.023,.01)
  move(b.bag,s.bag,middle,spread,.048)
  b.animate(open,arrive)
  if(t>2.93){
   const lowered=pose(0,-.423,.06,bagScale*.74,.027,.015,-.07)
   move(b.bag,middle,lowered,out)
   b.cradle.position.y=-.053+out*.998
   if(t>3.51){
    if(!a.free){
     // Transfer the pendant only after its centre has passed the bag rim.
     scene.attach(b.cradle);a.free=snapshot(b.cradle)
    }
    move(b.bag,lowered,goals.bag,arrive,-.05)
    const target=figurePose(a,b.model)
    move(b.cradle,a.free,target,arrive,.105)
   }
  }
  if(t>2.58&&!a.loose){
   a.loose=true;play('tear')
   status.textContent='取出挂件和角色卡'
  }
 }
 function figurePose(a,model){
  const {height,width}=model.userData
  const narrow=aspect<1.08&&a.props
  const maxW=aspect*(a.props?1.10:1.57)
  const scale=Math.min((narrow?.91:1.158)/height,maxW/width)*a.zoom
  return pose(0,narrow?.218:.044,0,scale,a.tilt,a.yaw)
 }
 function hold(a,b,found){
  a.b=b;a.low=b.model
  a.yaw=-.225;a.tilt=.032;a.zoom=1
  a.props=!!a.pack
  b.o.visible=false;b.shadow.visible=false
  const obj=b.model
  a.focus=group(scene);a.focus.name='In hand · '+a.entry.cn
  a.focus.add(obj);obj.position.set(0,-obj.userData.middle,0)
  if(!a.hi)rigPendant(obj)
  if(a.hi)mountDetail(a)
  else if(automatic&&!a.request&&!a.error)requestDetail(a)
  a.pack?.cradle.removeFromParent()
  phase(a,'held');a.activeTime=0
  revealTitle(a,found)
  focus(a,0)
 }
 function complete(a){
  const {p,pack,entry}=a
  if(a.saved)return
  a.saved=true
  const b=acquire(entry,pack.model)
  p.popOpening=null;p.reserved=null
  const result=record(p.popSeries,entry)
  play(entry.type===2?'dream':'gift')
  hold(a,b,result)
 }
 function focus(a,dt){
  const obj=a.hi||a.low
  if(a.stowing){
   const m=a.stowing,t=m.dt+=dt
   if(a.storage===1){
    a.yaw=lerp(m.yaw,-3.2,smooth(t/.45));a.tilt=lerp(m.tilt,.046,smooth(t/.45))
    a.door=smooth((t-.21)/.374);a.inside=smooth((t-.55)/.68)
   }else if(a.storage===2)a.door=1-smooth(t/.43)
   else{
    a.door=smooth(t/.34)*(1-smooth((t-1)/.34))
    a.inside=1-smooth((t-.328)/.681)
    a.yaw=lerp(m.yaw,-.28,smooth((t-.584)/.724))
   }
   setAttachments(obj,a)
   obj.position.set(0,-obj.userData.middle,0)
   if(t>=(a.storage===2?.44:1.35)){
    a.stowing=null
    status.textContent=['小挂件已取出','小挂件已放入背后的口袋','小挂件已收在花环门里'][a.storage]
    labels(a)
   }
  }
  a.activeTime+=dt
  a.turnV*=Math.exp(-dt*7);a.nodV*=Math.exp(-dt*8)
  if(!a.stowing)poseHeld(obj,a.activeTime,dt,a.turnV,a.nodV,reduce)
  const q=figurePose(a,obj)
  if(!a.manual&&!reduce)q.quaternion.multiply(new T.Quaternion().setFromAxisAngle(v(0,1,0),Math.sin(a.activeTime*1.08)*.188))
  const k=dt?1-Math.exp(-dt*19):1
  move(a.focus,snapshot(a.focus),q,k)
  if(a.props){
   const {p,pack:b}=a,target=layout(a)
   for(const [name,o] of [['carton',p.carton],['bag',b.bag],['card',b.card],['packet',b.packet]])move(o,snapshot(o),target[name],k)
  }
  if(a.found&&a.activeTime>3.7){a.found='';status.textContent='拖动旋转，滚轮或双指缩放'}
 }
 function step(dt){
  const a=live;if(!a||a.playing)return
  a.age+=dt
  shade.opacity=.645*smooth(a.age/.409)
  if(a.phase==='held'){focus(a,dt);return}
  if(a.phase!=='unfold'){
   move(socket,a.start,readyPose(a),reduce?1:smooth(a.age/.53),reduce?0:.066)
   const auto=a.auto&&!reduce&&!pointer&&a.phase==='sealed'
   const progress=auto?clamp((a.age-Math.max(.49,a.loaded))/2.15):0
   main.style.setProperty('--progress',(100*progress).toFixed(2)+'%')
   if(progress>=1)unseal(a)
   return
  }
  main.style.setProperty('--progress','0%')
  const t=a.time+=dt*(a.fast||reduce?3.81:1)
  if(t<=1.9)lift(a,t)
  else{
   if(!a.startParts)takeOut(a)
   unveil(a,t)
   if(t>=4.2)complete(a)
  }
 }
 function inspect(b){
  if(live)return false
  const a=activate(b.entry)
  hold(a,b)
  portrait(b.entry).then(x=>{if(live===a)a.icon=x},()=>{})
  return true
 }
 function reset(a){
  if(!a)return
  a.request?.abort()
  if(a.retryTimer)clearTimeout(a.retryTimer)
  if(a.playing)friend.leave()
  if(a.hi){a.hi.removeFromParent();releaseRig(a.hi);disposeModel(a.hi)}
  if(a.b){
   const low=a.low
   low.visible=true;low.position.setScalar(0)
   if(!a.hi)rigPendant(low).pose({},0)
   setAttachments(low)
   a.b.o.add(low);a.b.o.visible=true
   a.focus?.removeFromParent()
  }
  if(a.p){
   a.pack?.cradle.removeFromParent()
   a.pack?.dispose()
   a.p.wrap.add(a.p.carton)
   resetPopBox(a.p)
   a.p.o.visible=a.p.shadow.visible=!a.saved
  }
  socket.visible=false;ui.hidden=true;live=null;pointer=null;fingers.clear()
  document.body.classList.remove('unboxing')
  window.dispatchEvent(new Event('noel-hand-close'))
 }
 function close(gentle=true){
  if(!live)return
  if(live.phase==='held')drop(gentle)
  else reset(live)
 }
 function updateAttachments(a){
  const model=a.hi||a.low
  setAttachments(model,a);model.position.set(0,-model.userData.middle,0)
  labels(a)
 }
 function putInside(a){
  a.pack.model.visible=false
  a.hi.position.set(0,-a.hi.userData.middle,0)
  a.pack.cradle.add(a.hi)
 }
 function mountDetail(a){
  const fine=a.hi
  if(!fine||!a.focus)return
  if(a.low){a.low.visible=false;rigPendant(a.low).pose({},0)}
  setAttachments(fine,a)
  if(a.playing){
   a.actor.mount(fine)
  }else{
   a.focus.add(fine)
   fine.position.set(0,-fine.userData.middle,0)
  }
 }
 async function requestDetail(a,local=null){
  if(live!==a||a.request||a.hi)return
  clearTimeout(a.retryTimer);a.retryTimer=null
  const ticket=a.request=new AbortController()
  a.error=false;a.progress=0
  if(a.phase==='held')labels(a)
  let mesh
  try{
   mesh=await loadDetail(a.entry,local,ticket.signal,n=>{
    if(a.request!==ticket)return
    const changed=Math.floor(100*a.progress)!==Math.floor(100*n)
    a.progress=n;if(changed&&a.phase==='held')showProgress(a)
   })
   if(live!==a||a.request!==ticket){disposeModel(mesh);return}
   rigPendant(mesh)
   a.hi=mesh
   if(a.phase==='held')mountDetail(a)
   else if(a.pack)putInside(a)
  }catch(error){
   if(live!==a||a.request!==ticket)return
   if(mesh){mesh.removeFromParent();releaseRig(mesh);disposeModel(mesh)}
   a.hi=null;a.error=true
   if(a.low){a.low.visible=true;if(a.playing)a.actor.mount(a.low)}
   if(localLibrary)a.needFile=true
   if(online&&a.retries<2){
    a.retryTimer=setTimeout(()=>requestDetail(a),1250*2**a.retries++)
   }
   console.warn('精细网格暂时无法载入',a.entry.id,error)
  }finally{
   if(live===a&&a.request===ticket){
    a.request=null
    if(a.phase==='held'){
     labels(a)
     if(a.error){
      a.found=''
      status.textContent=online?'网络暂未载入精细网格，可以继续玩或重试':'请确认文件属于 '+a.entry.cn+'，当前挂件仍可用'
     }else if(!a.found&&!a.playing)status.textContent='拖动旋转，双指缩放，点「一起玩」互动'
    }
   }
  }
 }
 function beginPlay(){
  const a=live
  if(!a||a.phase!=='held'||a.stowing)return false
  if(a.playing)return true
  a.playing=true
  a.actor=pendantActor(a.entry)
  const model=a.hi||a.low
  a.actor.mount(model)
  pointer=null;fingers.clear()
  document.body.classList.remove('unboxing')
  ui.hidden=true
  window.dispatchEvent(new Event('noel-to-stage'))
  friend.enter(a.b,a.actor)
  return true
 }
 function backToHands(){
  const a=live
  if(!a?.playing)return false
  friend.leave()
  a.b.o.visible=a.b.shadow.visible=false
  a.actor=null;a.playing=false
  const model=a.hi||a.low
  a.focus.add(model)
  a.focus.visible=true
  updateAttachments(a)
  a.manual=false;a.zoom=1;a.yaw=-.24;a.tilt=.04
  a.found=''
  status.textContent='拖动旋转，滚轮或双指缩放'
  document.body.classList.add('unboxing')
  ui.hidden=false
  window.dispatchEvent(new Event('noel-hand-open'))
  focus(a,0)
  return true
 }
 function rotate(dx,dy){
  const a=live
  if(!a||a.phase==='unfold')return
  const k=5.42/Math.min(innerWidth,innerHeight,780)
  a.turnV=clamp(a.turnV+dx*k*1.7,-1,1);a.nodV=clamp(a.nodV+dy*k*2.1,-1,1)
  a.manual=true;a.auto=false;a.yaw+=dx*k;a.tilt=clamp(a.tilt+dy*k,-1.56,1.57)
 }
 function magnify(x){
  if(live?.phase!=='held')return
  live.zoom=clamp(live.zoom*x,.67,2.78);live.manual=true
 }
 function tap(x,y){
  const a=live
  if(!a)return
  if(a.phase!=='held'){advance();return}
  if(a.props){
   ray.setFromCamera({x:2*x/innerWidth-1,y:1-2*y/innerHeight},camera)
   if(ray.intersectObject(a.pack.card,true).length){viewCard();return}
  }
  if(!a.manual&&Math.abs(x-innerWidth/2)<Math.min(innerHeight*.21,innerWidth*.28)&&y>innerHeight*.24&&y<innerHeight*.51){
   if(beginPlay())friend.pet(x>innerWidth*.5?1:-1)
  }else a.manual=!a.manual
 }
 async function viewCard(){
  const a=live
  if(a?.phase!=='held')return
  if(!a.icon)try{a.icon=await portrait(a.entry)}catch{}
  if(live===a)showCard(cardData(a.entry,a.icon))
 }
 const fingers=new Map()
 const spread=()=>{const [a,b]=[...fingers.values()];return a&&b?Math.hypot(a.x-b.x,a.y-b.y):0}
 const area=$('handArea')
 area.onpointerdown=e=>{
  if(e.button!==0)return
  area.setPointerCapture(e.pointerId)
  fingers.set(e.pointerId,{x:e.clientX,y:e.clientY})
  if(!pointer)pointer={x:e.clientX,y:e.clientY,id:e.pointerId,moved:false}
  if(fingers.size>1)pointer.moved=true
 }
 area.onpointermove=e=>{
  const f=fingers.get(e.pointerId)
  if(!f||!pointer)return
  const dx=e.clientX-f.x,dy=e.clientY-f.y,before=spread()
  f.x=e.clientX;f.y=e.clientY
  if(before>0&&fingers.size===2){magnify(spread()/before);return}
  if(Math.hypot(e.clientX-pointer.x,e.clientY-pointer.y)>4)pointer.moved=true
  if(pointer.moved)rotate(dx,dy)
 }
 area.onpointercancel=area.onpointerup=e=>{
  fingers.delete(e.pointerId)
  if(e.type==='pointerup'&&!pointer?.moved&&pointer?.id===e.pointerId)tap(e.clientX,e.clientY)
  if(!fingers.size)pointer=null
 }
 area.onwheel=e=>{e.preventDefault();magnify(Math.exp(-.0016*e.deltaY))}
 main.onclick=advance;$('handClose').onclick=()=>close();$('handDrop').onclick=()=>close(false)
 $('handDetail').onclick=()=>{
  const a=live
  if(!a||a.request||a.hi)return
  if(offFile||localLibrary&&a.needFile){
   file.value='';file.click();status.textContent='选择 detail/'+a.entry.id+'.glb.gz 或同款原模 GLB'
  }else requestDetail(a)
 }
 if(file)file.onchange=()=>{if(live&&file.files?.length)requestDetail(live,file.files[0])}
 $('handPlay').onclick=beginPlay
 $('palReturn').onclick=backToHands
 $('handProps').onclick=()=>{const a=live;a.props=!a.props;labels(a)}
 $('handCard').onclick=viewCard
 $('handLoop').onclick=()=>{live.hardware=!live.hardware;updateAttachments(live)}
 $('handExtra').onclick=()=>{
  const a=live;a.manual=true;a.found=''
  if(a.entry.id==='02-10'){
   if(a.stowing)return
   a.storage=(a.storage+1)%3
   a.stowing={dt:0,yaw:a.yaw,tilt:a.tilt}
   a.zoom=1
   labels(a);play('drawer');return
  }
  a.accessory=!a.accessory
  updateAttachments(a)
  if(a.entry.id==='01-07')a.yaw=a.accessory?-.23:-2.72
 }
 $('handHome').onclick=()=>{
  if(!live)return
  live.manual=false;live.yaw=-.245;live.tilt=.041;live.zoom=1
 }
 function key(e){
  if(!live||cardOpen())return false
  if(live.playing){
   if(e.code==='Escape'&&!$('snacks').hidden)return false
   if(e.code==='Escape'||e.code==='KeyI'){e.preventDefault();backToHands();return true}
   return false
  }
  if(live.b&&/^Digit[1-7]$/.test(e.code)){
   if(!beginPlay())return true
   return false
  }
  if(e.code==='Escape')close()
  else if(e.code==='KeyT'&&live.b)close(false)
  else if(e.code==='KeyC')viewCard()
  else if(e.code==='KeyI')beginPlay()
  else if(e.code==='Enter'||e.code==='Space'){
   if(e.target?.tagName==='BUTTON')return true
   advance()
  }else if(e.code==='ArrowLeft')rotate(-24,0)
  else if(e.code==='ArrowRight')rotate(24,0)
  else if(e.code==='ArrowUp')rotate(0,-24)
  else if(e.code==='ArrowDown')rotate(0,24)
  else if(e.code==='Equal')magnify(1.15)
  else if(e.code==='Minus')magnify(1/1.15)
  e.preventDefault()
  return true
 }
 return {scene,camera,pick,warm,inspect,step,resize,key,beginPlay,backToHands,
   get on(){return !!live&&!live.playing},get playing(){return !!live?.playing},
   get quality(){return !live?'':live.hi?'200 万面':live.request?'高清 '+(live.progress>.98?'解码中':Math.floor(100*live.progress)+'%'):live.error?'高清待重试':'舱内网格'},
   get precise(){return !!live?.hi},get phase(){return live?.phase},releaseTouch(){fingers.clear();pointer=null},clear:()=>{fingers.clear();reset(live)}}
}
