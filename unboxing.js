import * as T from 'three'
import {PI,clamp,smooth,v,mesh,plane,lit,group,camera as cabin} from './world.js'
import {contentsOf,warmScene,loadPopModel,loadDetail,disposeModel,cardData,portrait,setAttachments} from './popmart.js'
import {automatic,localLibrary,online} from './model-bytes.js'
import {rigPendant,poseHeld,releaseRig} from './pop-rig.js'
import {pendantActor} from './pop-actor.js'
import {pendantAct} from './pop-acts.js'
import {cardArt,showCard,cardOpen} from './card-library.js'
import {discardRig,cabinCard,cabinModel,starPhoto,setGift,restoreGift,giftRibbon,liftGift} from './cabin-box.js'
import {openLid,resetPopBox,tearCarton} from './carton.js'
import {stageLighting,stagePortrait,prepareShaders,prepareWrapping,primeCarton} from './upload.js'
import {showLoop} from './wind-rig.js'
import {openingLight} from './opening-light.js'
import {packContents,preparePouch} from './pouch.js'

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
export function handView(){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(2*Math.atan(1/4)*180/PI,1,.01,50)
 camera.position.z=4;camera.lookAt(0,0,0)
 scene.add(new T.HemisphereLight(0xfff7f0,0xffdfcd,1.43))
 for(const [c,p,i] of [[0xfff6ec,[-3.16,4,5.1],2.12],[0xeceeff,[3,1,3.2],.72],[0xffe6b8,[.7,2.3,-3],2.55]]){
  const light=new T.DirectionalLight(c,i);light.position.set(...p);scene.add(light)
 }
 return {scene,camera}
}
export function makeHands({play,acquire,drop,record,friend,reserve,warmLegacy,revealLegacy}){
 const {scene,camera}=handView()
 const shade=lit(0x100d1c,{transparent:true,opacity:0,depthWrite:false})
 const shadePlane=plane(scene,shade,64,12,0,0,-4)
 shadePlane.renderOrder=-100
 stageLighting({scene,camera})
 const ui=$('inHand'),main=$('ripGuide'),file=$('meshFile'),status=$('handStatus')
 const socket=group(scene),ray=new T.Raycaster(),greeting=openingLight(scene)
 let live=null,aspect=1,pointer=null
 function resize(w,h){
  aspect=w/h;camera.aspect=aspect;camera.updateProjectionMatrix()
 }
 // Lay out the ribbon/tear instructions while the panel is hidden. Nothing
 // here selects a ticket or prints the identity of an unopened figure.
 function caption(id,text){
  const el=$(id)
  if(el.textContent!==text)el.textContent=text
 }
 function header(entry){
  caption('handSeries',entry.series)
  caption('handStamp',entry.id.slice(0,2)+'   /   09')
  $('handStamp').dataset.rare='false'
 }
 function primeHeader(entry){
  if(live||!ui.hidden)return
  header(entry)
  instruction({entry,phase:'sealed'})
 }
 function activate(entry,p=null){
  const a=live={entry,p,age:0,time:0,phase:p?'fetching':'held',caught:false,pull:0,side:0,
    tilt:.07,yaw:-.257,saved:false,hardware:true,accessory:true,props:true,door:0,inside:0,storage:0,
    zoom:1,request:null,moving:false,manual:false,activeTime:0,turnV:0,nodV:0,playing:false,progress:0,retries:0}
  document.body.classList.add('unboxing')
  ui.hidden=false;ui.dataset.step=a.phase
  $('hover').hidden=true;$('toast').style.opacity=0
  header(entry)
  if(!p)caption('handTitle',entry.cn)
  $('handItems').hidden=true;$('handTools').hidden=true
  $('handItems').textContent=''
  $('handQuality').textContent=''
  $('handQuality').classList.remove('hi')
  $('handClose').title=p?'放回原处':'轻放回舱'
  $('handClose').setAttribute('aria-label',$('handClose').title)
  if(!p){
   main.hidden=true
   status.textContent='拖动旋转，滚轮或双指缩放'
  }
  window.dispatchEvent(new Event('noel-hand-open'))
  return a
 }
 function phase(a,name){a.phase=name;ui.dataset.step=name}
 function showProgress(a){
  if(live!==a)return
  const d=a.cabin?.detail
  const q=d?(d.ready?'2,500,000 面':d.loading?('250 万面 · '+(d.progress>=.98?'整理绒毛':Math.floor(d.progress*100)+'%')):automatic?'高清暂未载入':'舱内网格'):a.hi?'2,500,000 面':a.request?'250 万面 · '+(a.progress>=.98?'正在解码':Math.floor(100*a.progress)+'%'):a.error?'高清暂未载入':offFile?'舱内网格':'正在准备…'
  const quality=$('handQuality')
  if(quality.textContent!==q){
   quality.textContent=q
   quality.classList.toggle('hi',!!(a.hi||d?.ready))
   if(d)$('handDetail').hidden=d.loading||d.ready||!automatic
  }
 }
 function labels(a){
  const id=a.entry.id,detail=$('handDetail')
  $('handExtra').hidden=!extraNames[id]
  $('handExtra').textContent=extraNames[id]?.[id==='02-10'?a.storage:a.accessory?0:1]||''
  $('handExtra').disabled=!!a.stowing
  $('handLoop').textContent=(a.hardware?'隐藏':'显示')+(a.entry.wind?'挂环':'挂绳')
  $('handLoop').hidden=!!a.entry.star||['02-11','01-05'].includes(id)&&!a.accessory
  $('handProps').hidden=!a.pack
  $('handProps').textContent=a.props?'收起包装':'展开包装'
  $('handProps').setAttribute('aria-pressed',String(a.props))
  const useFile=offFile||(localLibrary&&a.needFile)
  detail.hidden=a.cabin?!!(a.cabin.detail.loading||a.cabin.detail.ready||!automatic):!!(a.hi||a.request)||automatic&&!a.error
  detail.textContent=useFile?'载入 250 万面':'重试高清'
  detail.disabled=!!a.request
  detail.title=useFile?'选择 detail/'+id+'.glb.gz 或对应的原模 GLB':'重新载入 '+a.entry.cn+' 的 250 万面网格'
  $('handPlay').title='摸摸头、喂食、'+(a.cabin?'表演':pendantAct(a.entry)[0])+'、合演、合影或捉迷藏'
  $('handPlay').disabled=!!a.stowing
  showProgress(a)
  $('handQuality').classList.toggle('hi',!!(a.hi||a.cabin?.detail.ready))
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
  $('handItems').textContent=[details.pouch,details.card||'角色卡',details.sachet?'防护小包':'',details.parts].filter(Boolean).join('  ·  ')
  $('handTools').hidden=false
  $('handClose').title='轻放回舱';$('handClose').setAttribute('aria-label','轻放回舱')
  main.hidden=true
  const family=a.entry.legacyId==null?'七系列':a.entry.series
  a.found=result?(result.fresh?'新发现':'已收集 × '+result.count)+'   ·   '+(result.remaining?family+'还差 '+result.remaining+' 款':family+'已集齐'):''
  status.textContent=a.found||'拖动旋转，滚轮或双指缩放'
  labels(a)
 }
 function instruction(a){
  const bag=a.phase==='bag',cord=bag&&contentsOf(a.entry).cord
  main.hidden=false
  caption('handTitle',bag?(cord?'松开抽绳':'撕开内袋'):a.entry.star?'解开丝带':'撕开纸盒')
  caption('handStatus',bag?(cord?'横向拉开袋口的抽绳':'沿袋口横向滑动撕开'):a.entry.star?'横向拉开蝴蝶结':'沿封条横向滑动撕开')
  main.style.setProperty('--progress','0%')
  main.dataset.side='1';main.setAttribute('aria-valuenow','0')
  ui.dataset.tug='false'
 }
 // A closed bag and the reverse of the card need no figure download.
 // Only the approached box has a prepared kit. Once picked, ownership
 // passes to the live opening so late work cannot alter a different box.
 let staged=null
 const folded=new Map()
 function pouchType(entry){return entry.star?'star':entry.wind?'wind':null}
 function packagingFor(entry){
  if(staged?.entry===entry)return staged
  staged?.dispose()
  const kit=staged={entry,active:true,dispose(){
   if(!kit.active)return
   kit.active=false
   kit.pack?.dispose()
  }}
  const legacy=entry.legacyId!=null
  const desc=legacy?cabinCard(entry):cardData(entry)
  const alive=()=>kit.active
  const cloth=preparePouch(entry),back=cardArt(desc,'back')
  kit.shell=Promise.all([cloth,back]).then(([fabric,art])=>{
   if(!kit.active)return
   const type=pouchType(entry)
   const pack=kit.pack=folded.get(type)||packContents(entry,fabric)
   folded.delete(type)
   pack.back(entry.id,art)
   prepareWrapping(pack,alive).catch(()=>{})
   return pack
  })
  const portraitArt=legacy?(entry.star?starPhoto(entry.legacyId).catch(()=>null):null):portrait(entry)
  const print=Promise.resolve(portraitArt).then(photo=>{
   if(!kit.active)return
   kit.icon=photo
   return cardArt({...desc,photo})
  })
  kit.front=Promise.all([kit.shell,print]).then(([pack,art])=>{
   if(!kit.active)return
   const face=pack.front(art)
   prepareWrapping(pack,alive,[face]).catch(()=>{})
  })
  // A navigation warm-up is speculative. A failed one is retried on pickup.
  kit.front.catch(()=>{if(staged===kit){staged=null;kit.dispose()}})
  return kit
 }
 function placeWrapping(a,pack){
  const {p}=a
  a.pack=pack
  pack.bag.visible=pack.card.visible=pack.packet.visible=false
  p.wrap.add(pack.bag,pack.card,pack.packet)
  pack.bag.position.set(0,p.boxHeight*.49,.025)
  pack.bag.scale.setScalar(a.entry.star?.559:1)
  pack.card.position.set(.035,p.boxHeight*.42,-p.boxDepth*.43)
  pack.card.rotation.y=PI
  pack.packet.position.set(-.249,.176,p.boxDepth*.433)
  if(a.phase==='unfold')status.textContent='正在取出内袋'
 }
 async function prepare(a){
  if(a.preparing)return
  a.preparing=true
  const {entry,p}=a,legacy=entry.legacyId!=null
  const current=()=>live===a&&a.phase!=='failed'
  try{
   a.pull=0;a.side=0;a.time=0;a.yaw=-.24;a.tilt=.055
   phase(a,'sealed');instruction(a)
   if(entry.star){
    giftRibbon(p,0,1)
   }else{openLid(p,0);tearCarton(p,0)}
   const item=legacy?cabinModel(a,current):loadPopModel(entry)
   if(automatic&&!legacy)requestDetail(a)
   // The actor starts loading immediately. For a direct pick without a
   // guided approach, let the first lift draw before printing the card.
   if(legacy&&staged?.entry!==entry){
    item.catch(()=>{})
    await new Promise(resolve=>requestAnimationFrame(()=>setTimeout(resolve,0)))
    if(!current())return
   }
   const kit=a.kit=packagingFor(entry)
   staged=null
   const shell=kit.shell.then(pack=>{if(current())placeWrapping(a,pack)})
   const contents=Promise.all([shell,item]).then(([,model])=>{
    if(!current())return
    a.pack.insert(model)
    // Rigging changes the skinning shader. Prepare the final rig, not
    // just the asset as it came from the scene loader. Keep this work
    // off the critical path of both gestures.
    if(!a.preview){
     a.preview=new AbortController()
     stagePortrait(model,a.preview.signal).catch(()=>{})
    }
    if(a.hi)putInside(a)
   })
   await Promise.all([contents,kit.front])
   if(!current())return
   a.icon=kit.icon
   if(a.phase==='release')status.textContent='取出玩偶与角色卡'
  }catch(error){
   if(live!==a)return
   phase(a,'failed')
   a.unpin?.();a.cabin?.dispose();a.cabin=null
   a.preview?.abort();a.request?.abort();a.request=null
   clearTimeout(a.retryTimer);a.retryTimer=null
   a.kit?.dispose();a.pack=null
   if(a.hi){a.hi.removeFromParent();releaseRig(a.hi);disposeModel(a.hi);a.hi=null}
   if(a.startParts){
    p.wrap.add(p.carton)
    p.carton.position.setScalar(0);p.carton.rotation.set(0,0,0);p.carton.scale.setScalar(1)
    socket.visible=true
   }
   if(entry.star){setGift(p);giftRibbon(p,0,1)}
   else{openLid(p,0);tearCarton(p,0)}
   main.hidden=true
   $('handTitle').textContent='礼物已保留'
   status.textContent='暂未载入，点盒身重试。图鉴未变。'
   console.warn('Cannot unwrap '+p.popSeriesName,error)
  }finally{a.preparing=false}
 }
 // Only the two common cloth patterns are preheated. No ticket, model
 // or card is chosen and the artwork is generated entirely on the device.
 function readyBag(star,example){
  if(example&&!staged)primeHeader(example)
  const type=star?'star':'wind'
  if(live||folded.has(type)||staged&&pouchType(staged.entry)===type)return
  const entry={[type]:true}
  if(star&&!reduce)prepareShaders(greeting.warm())
  preparePouch(entry).then(folds=>{
   if(live||folded.has(type)||staged&&pouchType(staged.entry)===type)return
   // Keep only one blank wrapper of each kind. The individual back and
   // front are printed on selection, including the collector's own photos.
   const pack=packContents(entry,folds)
   folded.set(type,pack)
   return prepareWrapping(pack,()=>folded.get(type)===pack)
  }).catch(()=>{})
 }
 // The folded sleeves use morph target textures, which WebGL creates on
 // the first draw. Prepare those textures separately from the tear gesture.
 function primeBag(star){
  const pack=folded.get(star?'star':'wind')
  if(!live&&pack)primeCarton(pack.bag,pack.card,pack.packet)
 }
 function warm(p){
  const net=navigator.connection
  if(!online||live||document.hidden||navigator.onLine===false||net?.saveData||/2g/.test(net?.effectiveType))return
  if(!p.o.visible||p.popOpening||p.reserved&&staged?.entry===p.reserved)return
  p.reserved??=reserve(p)
  primeHeader(p.reserved)
  packagingFor(p.reserved)
  if(p.star&&!p.gift)setGift(p)
  prepareShaders(p.wrap)
  prepareShaders(shadePlane)
  if(p.pool==='pop'){discardRig();warmScene(p.reserved)}
  else warmLegacy(p)
 }
 function pick(p){
  if(live||!p.o.visible||p.popOpening)return
  p.reserved??=reserve(p)
  if(p.star)setGift(p)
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
 function pull(a,delta,side){
  if(!a||!['sealed','bag'].includes(a.phase)||!delta)return
  if(!a.side)a.side=side
  const bag=a.phase==='bag'
  a.pull=clamp(a.pull+Math.abs(delta))
  const value=Math.round(a.pull*100)
  main.style.setProperty('--progress',value+'%')
  main.dataset.side=String(a.side);main.setAttribute('aria-valuenow',value)
  ui.dataset.tug='true'
  if(!bag){
   if(a.entry.star)giftRibbon(a.p,a.pull,a.side)
   else tearCarton(a.p,a.pull,a.side)
  }
  if(a.pull<.999)return
  a.time=bag?2.62:0
  if(!bag)a.source=snapshot(socket)
  phase(a,bag?'release':'unfold')
  main.hidden=true
  play(bag&&contentsOf(a.entry).cord?'drawer':'tear')
  status.textContent=bag?'取出玩偶与角色卡':a.pack?'正在取出内袋':'正在准备盒内物品'
  $('handTitle').textContent=bag?'与你见面':'打开包装'
  pointer=null;fingers.clear()
 }
 function readyPose(a){
  const star=a.entry.star
  const size=Math.min((star?.871:1.08)/a.p.boxHeight,1.235*aspect)
  return pose(0,.022,0,size,(star?.271:.164)+a.tilt,a.yaw,-a.side*.036*Math.sin(a.pull*PI))
 }
 function layout(a){
  const small=aspect<1.08,spread=small?Math.min(.72,aspect*.704):Math.min(1.08,aspect*.74)
  const f=small?Math.min(.79,aspect*1.08):1
  const low=small?-.347:-.075
  const cardWidth=(small?.415:.375)*f
  return {
   carton:pose(-spread,low-(small?.181:.312),-.51,(small?.534:.631)*f/(a.entry.star?1.48:a.p.boxHeight),.213,-.455,-.049),
   bag:pose(-spread*(small?.637:.695),low-(small?.121:.17),-.155,(small?.342:.388)*f,.09,.22,-.109),
   card:pose(spread,low+.037,-.18,cardWidth/.502,.043,-.18,-.086),
   packet:pose(-spread*1.04,low-(small?.142:.245),.045,.69*f,.03,.09,.052)
  }
 }
 function lift(a,u){
  const {pack,p}=a,h=p.boxHeight
  const up=smooth((u-.759)/.87),zoom=smooth((u-.098)/.622)
  const framing=pose(0,.034-.242*zoom-.195*up,0,Math.min(lerp(p.star?.84:1.136,p.star?.51:.73,zoom)/h,aspect*1.04),
    .216+.074*Math.sin(PI*zoom),-.24-.095*Math.sin(PI*zoom))
  move(socket,a.source,framing,smooth(u/.55))
  if(p.star)liftGift(p,u,a.side)
  else openLid(p,u,a.side)
  if(!pack)return
  pack.bag.visible=pack.card.visible=u>0
  pack.packet.visible=u>0&&!!contentsOf(a.entry).sachet
  pack.bag.position.y=h*(.49+1.073*up)
  pack.bag.rotation.z=.049*Math.sin(PI*up)*a.side
  pack.card.position.y=h*(.42+1.17*smooth((u-.858)/.746))
  pack.packet.position.y=.176+h*1.19*smooth((u-1.063)/.584)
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
  status.textContent='找到袋口'
  play('drawer')
 }
 function unveil(a,t){
  const {p,pack:b,startParts:s}=a
  const goals=layout(a)
  const spread=smooth((t-1.9)/.72)
  const bagScale=Math.min(.85,aspect*1.36)
  const manual=a.phase==='bag',released=a.phase==='release'
  const separation=manual?a.pull:released?1:0
  const amount=contentsOf(a.entry).cord?.93:.755
  const open=separation*amount+(1-amount)*smooth((t-2.62)/.239)
  const out=smooth((t-2.858)/.734),arrive=smooth((t-3.51)/.683)
  move(p.carton,s.carton,goals.carton,spread,-.08)
  // The printed back comes out of the carton first. Slide the card free
  // of the wrapper, turn it edge-on and present the face beside the toy.
  const narrow=aspect<1.08
  const wait=pose(goals.card.position.x*.78,-.14,-.58,goals.card.scale*.84,.08,PI-.21,-.154)
  move(b.card,s.card,wait,spread,.116)
  if(t>2.63){
   const fly=smooth((t-2.63)/.902),show=smooth((t-3.477)/.721)
   const front=pose(goals.card.position.x*(narrow?.874:.91),narrow?-.222:.057,.086,
    goals.card.scale*(narrow?1.186:1.28),.062,-.077,.04)
   move(b.card,wait,front,fly,narrow?.157:.279)
   if(!reduce){
    b.card.position.z+=.152*Math.sin(PI*fly)
    b.card.rotation.z+=.102*Math.sin(2*PI*fly)
   }
   if(show)move(b.card,front,goals.card,show,.019)
  }
  move(b.packet,s.packet,goals.packet,smooth((t-1.91)/.82),.059)
  const middle=pose(0,.046,0,bagScale,.111,-.023,.01)
  move(b.bag,s.bag,middle,spread,.048)
  if(manual){
   b.bag.rotation.z-=a.side*.06*Math.sin(a.pull*PI)
   b.bag.position.x+=a.side*.036*Math.sin(a.pull*PI)
  }
  b.animate(open,arrive,a.side||1,separation,smooth((t-2.62)/.271))
  if(t>2.858){
   const lowered=pose(0,-.423,.06,bagScale*.74,.027,.015,-.07)
   move(b.bag,middle,lowered,out)
   if(!a.free)b.cradle.position.y=-.053+out*.998
   if(!reduce&&!a.free){
    b.cradle.rotation.y=-.286*out
    b.cradle.rotation.z=-a.side*.117*Math.sin(PI*out)
    if(!a.sparkled&&out>.69){
     a.sparkled=true;greeting.launch(a.entry,aspect)
    }
   }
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
 }
 function figurePose(a,model){
  const {height,width}=model.userData
  const narrow=aspect<1.08&&a.props
  const maxW=aspect*(a.props?1.10:1.57)
  const scale=Math.min((narrow?.91:1.158)/height,maxW/width)*a.zoom
  return pose(0,narrow?.218:.044,0,scale,a.tilt,a.yaw)
 }
 function hold(a,b,found){
  a.b=b;a.low=a.cabin?a.pack.model:b.model
  a.yaw=-.225;a.tilt=.032;a.zoom=1
  a.props=!!a.pack
  b.o.visible=false;b.shadow.visible=false
  const obj=a.low
  a.focus=group(scene);a.focus.name='In hand · '+a.entry.cn
  a.focus.add(obj);obj.position.set(0,-obj.userData.middle,0)
  if(!a.cabin){
   if(!a.hi)rigPendant(obj)
   if(a.hi)mountDetail(a)
   else if(automatic&&!a.request&&!a.error)requestDetail(a)
  }
  a.pack?.cradle.removeFromParent()
  phase(a,'held');a.activeTime=0
  revealTitle(a,found)
  focus(a,0)
 }
 function complete(a){
  const {p,pack,entry}=a
  if(a.saved)return
  a.saved=true
  const b=acquire(entry,pack.model,p)
  p.popOpening=null;p.reserved=null
  const result=a.cabin?revealLegacy(entry,b,p):record(p.popSeries,entry)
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
  if(a.cabin){a.cabin.pose(a.activeTime,dt,a.turnV,a.nodV,reduce);showProgress(a)}
  else if(!a.stowing)poseHeld(obj,a.activeTime,dt,a.turnV,a.nodV,reduce)
  const q=figurePose(a,obj)
  if(!a.manual&&!reduce&&!a.stowing){
   const t=a.activeTime,idx=a.entry.index??a.entry.legacyId??1
   const clock=t*(1+(idx%5)*.073),pace=clock+idx*.5
   const hop=clock<1.472?Math.max(0,Math.sin(clock*7.12))*Math.exp(-clock*1.32):0
   const nod=Math.sin(clock*5.25)*Math.exp(-clock*1.095)
   const look=Math.sin(pace*1.082)*.153+.041*Math.sin(2.75*pace)
   q.position.y+=hop*.096+.012*Math.sin(pace*2.45)
   q.position.x+=.019*nod
   q.quaternion.multiply(new T.Quaternion().setFromEuler(new T.Euler(.032*Math.cos(pace*1.94)+.087*nod,look+.21*nod,.034*Math.sin(pace*1.54)+.108*nod)))
  }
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
  greeting.step(dt)
  shade.opacity=.645*smooth(a.age/.409)
  if(a.phase==='held'){focus(a,dt);return}
  if(a.phase==='failed'||a.phase==='sealed'||a.phase==='fetching'){
   move(socket,a.start,readyPose(a),reduce?1:smooth(a.age/.482),reduce?0:.066)
   return
  }
  if(a.phase==='bag'){unveil(a,2.62);return}
  let t=a.time+=dt*(reduce?3.62:1.27)
  // The lid and the seam respond immediately. Only crossing the rim
  // depends on the corresponding contents. On a slow link keep the box
  // or torn sleeve moving gently until the contents can actually emerge.
  const rim=!a.pack&&a.phase==='unfold'?.752:
   a.phase==='release'&&a.preparing?2.71:Infinity
  const waiting=t>rim
  if(waiting){
   t=a.time=rim
   if(!a.waiting)status.textContent=a.phase==='unfold'?'正在展开包装纸':'正在载入这一盒的玩偶和卡片'
  }
  a.waiting=waiting
  a.sway=(a.sway||0)+((waiting&&!reduce?1:0)-(a.sway||0))*(1-Math.exp(-dt*10))
  if(t<=1.9)lift(a,t)
  else{
   if(!a.startParts)takeOut(a)
   if(a.phase==='unfold'&&t>=2.62){
    a.time=t=2.62;a.pull=0;a.side=0
    phase(a,'bag');instruction(a)
   }
   unveil(a,t)
   if(t>=4.2)complete(a)
  }
  if(a.sway>.001){
   const part=t<=1.9?socket:a.pack.bag
   part.rotation.z+=.032*Math.sin(a.age*4.7)*a.sway
   part.position.y+=.018*Math.sin(a.age*5.2)*a.sway
  }
 }
 function inspect(b,detail=null){
  if(live)return false
  const a=activate(b.entry)
  a.hi=detail
  hold(a,b)
  portrait(b.entry).then(x=>{if(live===a)a.icon=x},()=>{})
  return true
 }
 function reset(a,transfer=false){
  if(!a)return
  greeting.clear();a.unpin?.()
  const carry=transfer&&a.b&&(a.hi||a.cabin)?{high:a.hi,cabin:a.cabin,time:a.activeTime,reduce}:null
  a.preview?.abort();a.request?.abort()
  if(a.retryTimer)clearTimeout(a.retryTimer)
  if(a.playing)friend.leave()
  if(a.hi&&!carry){a.hi.removeFromParent();releaseRig(a.hi);disposeModel(a.hi)}
  if(a.cabin){if(!carry)a.cabin.dispose();a.focus?.removeFromParent()}
  if(a.b&&a.cabin){a.b.o.visible=true;a.b.handBox=false}
  if(a.b&&!a.cabin){
   const low=a.low
   low.visible=true;low.position.setScalar(0)
   if(!a.hi)rigPendant(low).pose({},0)
   setAttachments(low)
   a.b.o.add(low);a.b.o.visible=true
   a.focus?.removeFromParent()
  }
  if(a.p){
   a.pack?.cradle.removeFromParent()
   a.kit?.dispose()
   a.p.wrap.add(a.p.carton)
   if(a.p.star)restoreGift(a.p)
   else resetPopBox(a.p)
   a.p.o.visible=a.p.shadow.visible=!a.saved
  }
  socket.visible=false;ui.hidden=true;live=null;pointer=null;fingers.clear()
  document.body.classList.remove('unboxing')
  window.dispatchEvent(new Event('noel-hand-close'))
  return carry
 }
 function close(gentle=true){
  if(!live)return
  if(live.phase==='held')drop(gentle)
  else reset(live)
 }
 function updateAttachments(a){
  const model=a.hi||a.low
  if(a.entry.wind)showLoop(model,a.hardware)
  else if(!a.cabin)setAttachments(model,a)
  model.position.set(0,-model.userData.middle,0)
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
   else if(a.pack?.model)putInside(a)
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
  a.playing=true;greeting.clear()
  if(!a.cabin){
   a.actor=pendantActor(a.entry)
   a.actor.mount(a.hi||a.low)
  }
  pointer=null;fingers.clear()
  document.body.classList.remove('unboxing')
  ui.hidden=true
  window.dispatchEvent(new Event('noel-to-stage'))
  if(a.entry.wind)a.b.loopVisible=a.hardware
  friend.enter(a.b,a.actor,a.cabin)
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
  if(!a||!['held','sealed'].includes(a.phase))return
  const k=5.42/Math.min(innerWidth,innerHeight,780)
  a.turnV=clamp(a.turnV+dx*k*1.7,-1,1);a.nodV=clamp(a.nodV+dy*k*2.1,-1,1)
  a.manual=true;a.yaw+=dx*k;a.tilt=clamp(a.tilt+dy*k,-1.56,1.57)
 }
 function magnify(x){
  if(live?.phase!=='held')return
  live.zoom=clamp(live.zoom*x,.67,2.78);live.manual=true
 }
 function tap(x,y){
  const a=live
  if(!a)return
  if(a.phase==='failed'){const p=a.p;reset(a);pick(p);return}
  if(a.phase!=='held')return
  if(a.props){
   ray.setFromCamera({x:2*x/innerWidth-1,y:1-2*y/innerHeight},camera)
   if(ray.intersectObject(a.pack.card,true).length){viewCard();return}
  }
  if(!a.manual&&Math.abs(x-innerWidth/2)<Math.min(innerHeight*.21,innerWidth*.28)&&y>innerHeight*.24&&y<innerHeight*.51){
   if(beginPlay())friend.pet(x>innerWidth*.5?1:-1)
  }else a.manual=!a.manual
 }
 // Apply a newly imported photo to this physical card as well as to
 // future openings. Ignore a stale decode if the player left or re-edited.
 const cardRevision={front:0,back:0}
 window.addEventListener('noel-card-change',async e=>{
  const a=live,{key,side}=e.detail
  if(!a?.pack||a.phase!=='held')return
  const desc=a.cabin?cabinCard(a.entry,a.icon):cardData(a.entry,a.icon)
  if(desc.key!==key)return
  const version=++cardRevision[side]
  try{
   const art=await cardArt(desc,side)
   if(live!==a||cardRevision[side]!==version)return
   if(side==='back')a.pack.back(a.entry.id,art)
   else a.pack.front(art)
  }catch{}
 })
 async function viewCard(){
  const a=live
  if(a?.phase!=='held')return
  if(a.cabin){showCard(cabinCard(a.entry,a.icon));return}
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
  if(!pointer)pointer={x:e.clientX,y:e.clientY,id:e.pointerId,moved:false,phase:live?.phase}
  if(pointer&&live&&['sealed','bag'].includes(live.phase)){
   // The whole upper half of the package works as the grip zone, avoiding
   // narrow hit targets on a small display. Drag lower down to rotate.
   const p=pointer
   const distance=live.phase==='bag'?Math.min(.851,aspect*1.36)*.87:readyPose(live).scale
   const size=Math.min(innerWidth*.83,Math.max(116,distance*innerHeight*.5))
   p.travel=Math.max(70,Math.min(innerWidth*.47,size*.68))
   // Long mouse drags often begin outside the narrow projected
   // carton on a desktop. Keep the same swipe zone across the stage.
   p.canPull=p.y>innerHeight*.074&&p.y<innerHeight*.568
  }
  if(fingers.size>1)pointer.moved=true
 }
 area.onpointermove=e=>{
  const f=fingers.get(e.pointerId)
  if(!f||!pointer)return
  const dx=e.clientX-f.x,dy=e.clientY-f.y,before=spread()
  f.x=e.clientX;f.y=e.clientY
  if(before>0&&fingers.size===2){magnify(spread()/before);return}
  const x=e.clientX-pointer.x,y=e.clientY-pointer.y
  if(!pointer.moved&&Math.hypot(x,y)>5){
   pointer.moved=true
   pointer.tearing=pointer.canPull&&Math.abs(x)>Math.abs(y)*.72
  }
  if(!pointer.moved||pointer.phase!==live?.phase)return
  if(pointer.tearing){
   const side=Math.sign(x)
   // Count net progress in one direction only. Lifting and re-gripping
   // can continue an interrupted tear without bouncing the seal closed.
   const amount=Math.abs(x)
   if(amount>(pointer.max||0)){
    const delta=amount-(pointer.max||0)
    pointer.max=amount
    pull(live,delta/pointer.travel,side)
   }
  }else rotate(dx,dy)
 }
 area.onpointercancel=area.onpointerup=e=>{
  fingers.delete(e.pointerId)
  if(e.type==='pointerup'&&!pointer?.moved&&pointer?.id===e.pointerId)tap(e.clientX,e.clientY)
  if(!fingers.size){pointer=null;ui.dataset.tug='false'}
 }
 area.onwheel=e=>{e.preventDefault();magnify(Math.exp(-.0016*e.deltaY))}
 $('handClose').onclick=()=>close();$('handDrop').onclick=()=>close(false)
 $('handDetail').onclick=()=>{
  const a=live
  if(!a||a.request||a.hi)return
  if(a.cabin){a.cabin.detail.sync();showProgress(a);return}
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
   if(live.phase==='failed')prepare(live)
  }else if(['sealed','bag'].includes(live.phase)&&['ArrowLeft','ArrowRight'].includes(e.code)){
   pull(live,.125,e.code==='ArrowRight'?1:-1)
  }else if(e.code==='ArrowLeft')rotate(-24,0)
  else if(e.code==='ArrowRight')rotate(24,0)
  else if(e.code==='ArrowUp')rotate(0,-24)
  else if(e.code==='ArrowDown')rotate(0,24)
  else if(e.code==='Equal')magnify(1.15)
  else if(e.code==='Minus')magnify(1/1.15)
  e.preventDefault()
  return true
 }
 return {scene,camera,pick,warm,inspect,step,resize,key,beginPlay,backToHands,readyBag,primeBag,
   get on(){return !!live&&!live.playing},get playing(){return !!live?.playing},
   get quality(){return !live?'':live.cabin?live.cabin.detail.ready?'250 万面':live.cabin.detail.loading?'高清载入中':'高清待重试':live.hi?'250 万面':live.request?'高清 '+(live.progress>.98?'解码中':Math.floor(100*live.progress)+'%'):live.error?'高清待重试':'舱内网格'},
   get precise(){return !!(live?.hi||live?.cabin?.detail.ready)},get phase(){return live?.phase},releaseTouch(){fingers.clear();pointer=null},clear:(transfer=false)=>{fingers.clear();staged?.dispose();staged=null;return reset(live,transfer)}}
}
