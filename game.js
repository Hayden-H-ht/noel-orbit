import * as T from 'three'
import {PI,tau,sin,cos,abs,rand,pick,v,add,group,box,mesh,ball,cyl,ring,tube,plane,mat,lit,shiny,glow,patch,point,texture,ivory,bronze,dark,red,wood,gold,lamp,mint,candy,teal,brass,scene,camera,combine,clamp,smooth,cosmos,ready,releaseForms} from './world.js'
import {clipLocal} from './hull-view.js'
import {parcelShades,fixedTransforms} from './cabin-pass.js'
import {batchGlows} from './joinery.js'
import {giftSparks} from './gift-sparks.js'
import {cabinEntry,setGift,primeCabinPaint,warmRig,discardRig} from './cabin-box.js'
import {preparePantry} from './keepsakes.js'
import {contactLight} from './lighting.js'
import {buildCabin,floatAll,star,fixtures} from './cabin.js'
import {hit,targets,presents,drawers,tree,duvet,fold,bend,mattress,closeBed,bedroom,makeTree,gifts,popmartGifts} from './holiday.js'
import {figure,crew,prepareFigures,prepareFigure,figureReady} from './figures.js'
import {hiddenId,firstWind} from './wind.js'
import {inventory,rates,GIFT_POOL,DRAWER_POOL,seriesNames,remainingLabel} from './collection.js'
import {startWrapping} from './parcel.js'
import {prepareStockings,stockingToy,isStocking,focusStockings} from './surprises.js'
import {festival} from './sparkles.js'
import {colliders,resolve} from './contact.js'
import {magic} from './events.js'
import {useUploads,prepareShaders,queuePrograms,primePrograms,primeTransfer,primeCarton} from './upload.js'
import {pipeline} from './finish.js'
import {adoptCabin} from './cabin-loader.js'
import {parcelMotion,resetParcel,releaseAt,foldEnd} from './parcel.js'
import {wishes} from './crew-effects.js'
import {friendship} from './friendship.js'
import {hideAndSeek} from './hide-and-seek.js'
import {greeting,followThrow} from './welcome.js'
import {popmartInventory,loadPopModel,clearModelCache,portrait} from './popmart.js'
import {resetPopBox} from './carton.js'
import {firstPendant,pendantOf} from './pop-acts.js'
import {poseHeld,releaseRig} from './pop-rig.js'
import {makeHands,handView} from './unboxing.js'

const shell=[0xd31538,0x008c91,0x632caa,0xd78a1c,0x086348].map(shiny)
const inlay=mat(0xffdc83,{alphaTest:.38,map:texture(768,384,c=>{
 c.fillStyle='#fff'
 for(let j=-1;j<=1;j++)for(let i=0;i<12;i++){
  const x=32+64*i+16*j,y=192+68*j
  c.beginPath()
  for(let k=0;k<16;k++){
   const a=k*PI/8,r=(k%2?6:k%4?15:26)*(j?.59:1)
   c.lineTo(x+r*cos(a),y+r*sin(a))
  }
  c.closePath();c.fill()
 }
 for(let h of [82,90,291,299])c.fillRect(0,h,768,3)
})})
const stopper=new T.CylinderGeometry(.021,.025,.024,20),loop=new T.TorusGeometry(.019,.004,8,26)
const golds=[0xffd035,0xff6924,0xffee90,0xffefdd,0xe93219]
const sparkMap=texture(64,64,c=>{
 let a=c.createRadialGradient(32,32,0,32,32,32)
 a.addColorStop(0,'white');a.addColorStop(.19,'#ffffffc0');a.addColorStop(.47,'#ffffff35');a.addColorStop(1,'#ffffff00')
 c.fillStyle=a;c.fillRect(0,0,64,64)
})
function dustCloud(n,r,cols){
 let a=new Float32Array(n*3),c=[]
 for(let i=0;i<n;i++)c.push(...new T.Color(pick(cols)).toArray())
 let g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3))
 const m=new T.PointsMaterial({vertexColors:true,map:sparkMap,blending:T.AdditiveBlending,size:r,transparent:true,depthWrite:false})
 let o=add(scene,new T.Points(g,m));o.frustumCulled=false;return o
}
function disposeCloud(o){o.removeFromParent();o.geometry.dispose();o.material.dispose()}
export async function create(renderer,notify=()=>{},play=()=>{},update=()=>{},showCard=()=>{},boarding=null){
 useUploads(renderer)
 // Interactive visitors only fetch a figure when its gift is picked. Headless
 // rendering and export tools still prepare the full inventory synchronously.
 const models=boarding?null:Promise.all([prepareFigures(),prepareStockings()])
 const pantry=preparePantry()
 if(boarding)startWrapping()
 const film=pipeline(renderer,1,1)
 const finishFabrics=boarding&&film.startFabrics(handView),space=cosmos(boarding&&batchGlows)
 // Start uploads for the four sky maps as soon as each image is
 // decoded. Spread them over the existing construction passes.
 const staged=new WeakSet()
 function initMap(tex){
  if(boarding&&tex?.isTexture&&!staged.has(tex)&&!renderer.getContext().isContextLost()){
   renderer.initTexture(tex);staged.add(tex)
  }
 }
 let queued=0
 function stageImages(){
  if(boarding)while(queued<ready.length)ready[queued++].then(initMap).catch(()=>{})
 }
 stageImages()
 if(boarding)await boarding(10)
 if(finishFabrics)finishFabrics()
 const assembleTree=boarding&&await adoptCabin(renderer)
 if(!assembleTree){
  for(const amount of buildCabin(renderer))if(boarding)await boarding(amount)
  if(boarding)clipLocal(fixtures.hull)
 }
 if(boarding)await boarding(49)
 const treeBuilt=makeTree(shake,assembleTree)
 if(boarding)await boarding(55)
 gifts(open);popmartGifts(open)
 const updateShades=boarding&&parcelShades(scene,presents)
 stageImages()
 if(boarding)await boarding(61)
 bedroom(()=>play('bed'),drawer,play,notify,await pantry)
 if(treeBuilt)await treeBuilt
 if(boarding&&!assembleTree)clipLocal(tree)
 stageImages()
 releaseForms()
 if(boarding)await boarding(66)
 for(const root of [tree,duvet,fixtures.berth,fixtures.cabinet,fixtures.bear,...drawers.map(d=>d.o),...presents.map(p=>p.o)])contactLight(root)
 // Keep animated decorations, toys, particles, fabric and lights live.
 if(boarding)film.fixed([fixtures.hull,tree,fixtures.berth,fixtures.cabinet,...presents.map(p=>p.o)],
  [fixtures.skin,fixtures.gimbal,fixtures.orrery,fixtures.chimes,fixtures.orbitCharm,fixtures.crystal.o,
   fixtures.sleeper,fixtures.star,...fixtures.clock,...fixtures.socks,...fixtures.blinds.shutters.map(x=>x.g)])
 let spark=null,burst=null,age=10,smallBurst=false
 const seed=Float64Array.from({length:1400*6},rand)
 function prepareBurst(){
  if(!burst){
   burst=spark=giftSparks(seed,golds)
   scene.add(burst)
  }
  return Promise.resolve()
 }
 if(!boarding)await prepareBurst()
 let zero=false,mix=0,now=0,quilt=0,jolt=2,active=[],clouds=[],initial=[],count=0
 let popAlbum
 const album=inventory((n,id)=>update(n+(popAlbum?.remaining??53),id))
 popAlbum=popmartInventory((n)=>update(album.remaining+n))
 for(const p of presents)p.o.userData.hot.label=()=>p.pool?(p.o.visible?'撕开 '+p.popSeriesName+' 实体盲盒':''):(demo?'拆开圣诞礼盒':'拆盒 · '+seriesNames[GIFT_POOL])
 let buddy=null,buddyId=-1,held=null,demo=false,buddyJob=0,lastPendant=null
 let sequence=0,welcome=null
 function finishWelcome(b,reuse=false){
  if(welcome&&(!b||b===welcome.b)){
   const previous=welcome;welcome=null
   return previous.dispose(reuse)
  }
 }
 const fireworks=festival(play),wish=wishes(scene)
 for(const d of drawers)for(const item of d.items){
  item.o.userData.hot={
   label:()=>friend.on?'喂给'+friend.name+' · '+item.name:'拿起 · '+item.name,
   fn:()=>{
    if(!d.open||d.k<.93||!item.o.visible)return
    if(friend.on)friend.feed(item)
    else friend.taste.pick(item)
   }
  }
 }
 function display(){
  if(fireworks.show())notify('星夜焰火 · 望向驾驶台上方的舷窗')
 }
 hit(fixtures.beacon,()=>fireworks.playing?'焰火演出中 · 望向舷窗':'点灯 · 舷窗焰火秀  U',display)
 const events=magic({spawn,remove,active,prepareBurst,inHand:()=>held,play,notify,explode,burst:fireworks.burst})
 const friend=friendship({album,popAlbum,pantry:drawers.flatMap(d=>d.items),bear:fixtures.bear,getBuddy:()=>buddyId,notify,play,events})
 const hunt=hideAndSeek({play,notify,fireworks,events,onWin(id,first,t,body){
  if(body?.type==='popToy'){
   body.o.userData.hot.fn()
   hands.beginPlay()
  }else recall(id)
  friend.reward(first,t)
 }})
 function hide(){
  if(!friend.on||!held||held.invited||demo)return
  const toy=held
  toss(true);hunt.start(toy)
 }
 const dust=dustCloud(222,.023,[0xffc56a,0xffefcb,0xf4b459])
 for(let i=0;i<222;i++)initial.push(v(rand()*7.4-3.7,rand()*3.6,rand()*7-3.5))
 dust.material.opacity=.46
 function explode(pos,heart=false){
 const n=heart?900:432,o=dustCloud(n,heart?.054:.043,heart?[0xff4090,0xff265c,0xffb499,0xff5784]:golds)
 o.position.copy(pos)
 let paths=[]
 for(let i=0;i<n;i++){
 let a=rand()*tau,dir=v(cos(a),rand()*1.9-.37,sin(a)).multiplyScalar(.18+rand()*1.33)
 let b=i*tau/n,f=.021+rand()*.002
 paths.push({dir,to:v(f*16*sin(b)**3,f*(13*cos(b)-5*cos(2*b)-2*cos(3*b)-cos(4*b)),(rand()-.5)*.083)})
 }
 if(!heart&&spark){smallBurst=false;age=0;burst.position.copy(pos);spark.visible=burst.visible=true}
 clouds.push({o,heart,age:0,paths})
 }
 function effect(dt){
 age+=dt
 if(spark&&age<1.45){
 burst.scale.setScalar(.18+(smallBurst?.79:1.34)*(1-Math.exp(-age*2.88)))
 burst.rotation.y+=dt*.59;burst.position.y+=dt*(1-age*1.68);burst.opacity=(smallBurst?.42:.62)*(1-smooth((age-.12)/(smallBurst?.503:.78)))
 }else if(spark)spark.visible=burst.visible=false
 for(let e of [...clouds]){
 const {o,heart,paths}=e,t=e.age+=dt
 if(t>(heart?2.32:1.6)){disposeCloud(o);clouds.splice(clouds.indexOf(e),1);continue}
 const a=o.geometry.attributes.position
 if(heart){
 o.quaternion.copy(camera.quaternion);o.position.y+=dt*(.23+1.29*Math.exp(-t*6));o.material.opacity=1-smooth((t-1.48)/.8)
 o.scale.setScalar(1+sin(t*12)*.066)
 }else o.material.opacity=.65*(1-smooth((t-.21)/1.04))
 paths.forEach(({dir:d,to:l},i)=>{
 let r=1-Math.exp(-t*3)
 if(heart){
 let k=smooth(t*2.07),f=(1-k)*r*.41+smooth((t-1.46)*.99)*.69
 a.setXYZ(i,l.x*k+d.x*f,l.y*k+d.y*f,l.z*k+d.z*f)
 }else a.setXYZ(i,d.x*r,d.y*r-.78*t*t,d.z*r)
 })
 a.needsUpdate=true
 }
 }
 const staticModels=new Map()
 function spawn(type,pos,vel,color,id=-1,template=null){
 const o=group(scene,...pos.toArray())
 const stocking=isStocking(type)?stockingToy(o,type):null
 const r=stocking?.r??(type==='ball'?.094:type==='bell'?.086:.28)
 if(type==='ball'){
 ball(o,color||pick(shell),r,0,0,0)
 ball(o,inlay,r*1.005,0,0,0)
 mesh(o,stopper,brass,0,r+.005,0)
 mesh(o,loop,brass,0,r+.029,0)
 glow(o,0xffbc73,.45,0,.03,0,.16)
 }else if(staticModels.has(type)){
 o.add(staticModels.get(type).clone())
 }else if(type==='bell'){
 cyl(o,brass,.038,.081,.107,0,.006,0,18)
 ball(o,brass,.041,0,.057,0)
 ring(o,brass,.079,.011,0,-.051,0).rotation.x=PI/2
 ball(o,dark,.025,0,-.064,0);ring(o,red,.024,.009,0,.113,0)
 }else if(type==='toy'){
 o.add(figure(id))
 }else if(type==='popToy'){
  if(template)o.add(template)
 }else if(stocking){
  o.scale.setScalar(.18)
 }
 if(type==='bell'&&!staticModels.has(type)){
 combine(o,true);const template=o.clone();template.position.set(0,0,0);staticModels.set(type,template)
 }
 if(type==='toy'&&id===15)glow(o,0xb264ff,1.09,0,.067,-.074,.64)
 if(type==='ball'||type==='bell')contactLight(o)
 const b={o,r,vel,type,id,stocking,model:template,age:0,phase:rand()*tau,shadow:patch(scene,pos.x,pos.z,r*4.8,r*3.65)}
 active.push(b)
 const carry=type==='toy'||type==='popToy'||(stocking&&type!=='santa')
 const name=stocking?.name??(type==='toy'?crew[id][0]:type==='popToy'?(template?.userData?.popEntry?.cn||'POP MART 玩偶'):'')
 hit(o,type==='ball'?'点燃圣诞球':type==='santa'?'圣诞老人 · 拆一份惊喜':type==='bell'?'敲响铃铛':carry?()=>hunt.body===b?(hunt.close?'找到你了！':'靠近 · '+name):held===b?(stocking?'拖动旋转 · 点按抛出':'抛出 · '+name):'捧起 · '+name:'轻轻抛起',()=>{
 if(type==='ball')pop(b)
 else if(type==='santa'){
 if(b.cool>now)return
 b.cool=now+.58;vel.y=1.46
 const cue=events.santa()
 if(cue!==3)return
 fireworks.burst(o.position,1);play('gift')
 const gift=presents.find(p=>!p.o.visible&&!p.popOpening)
 if(gift){restoreBox(gift);if(gift.star)count--;notify('圣诞老人悄悄补了一份礼物')}
 else{notify('圣诞老人送来一颗烟花球');if(active.filter(a=>a.type==='ball').length<32)spawn('ball',o.position.clone(),v(.5,2,.8))}
 }
 else if(carry){
 if(hunt.body===b){hunt.found();return}
 hunt.cancel()
 if(held===b)toss()
 else {toss()
 const detail=finishWelcome(null,type==='popToy'&&welcome?.b===b)
 held=b;b.age=5;b.escape=null;play(type==='popToy'?'gift':id===15?'music':'heart')
 if(stocking){b.turn=null;b.tilt=0;notify(name+' · 拖动旋转，再点或按 T 抛出')}
 else if(type==='toy'){lastPendant=null;friend.enter(b);notify('')}
 else if(type==='popToy'){lastPendant=b.entry;hands.inspect(b,detail)}
 else notify(name+' · 再点一次或按 T 抛出')
 }
 }
 else{vel.y=2.7;play('bell')}
 })
 return b
 }
 function toss(gentle=false){
 if(!held)return
 const b=held;held=null
 finishWelcome()
 if(b.type==='popToy'||b.handBox){
  const carry=hands.clear(true)
  if(carry)welcome=followThrow(b,carry)
  b.o.position.copy(handOrigin())
  b.o.quaternion.copy(camera.quaternion)
  b.o.scale.setScalar(1)
  b.shadow.visible=true
  b.releasePose={rot:b.o.quaternion.clone(),age:b.age,size:1}
 }
 if(b.stocking)b.releasePose={rot:b.o.quaternion.clone(),age:b.age,size:b.o.scale.x}
 friend.leave()
 window.dispatchEvent(new Event('noel-drop'))
 if(b.invited){remove(b);return}
 if(gentle===true){
  b.vel.set(0,0,-.23).applyQuaternion(camera.quaternion)
  if(!zero)b.vel.y=-.19
 }else{
  b.vel.set(0,.54,-2.96).applyQuaternion(camera.quaternion);b.vel.y+=1.1
 }
 b.o.position.x=clamp(b.o.position.x,-3.15,3.15)
 b.o.position.z=clamp(b.o.position.z,-3.15,3.15)
 play('bed')
 }
 async function recital(){
  if(demo||hands.on||friend.taste.active)return
  const mark=++recallSerial
  notify('正在邀请胖宝 · 音乐会不影响图鉴')
  try{await prepareFigure(15)}catch{notify('暂未载入胖宝 · 请重试');return}
  if(mark!==recallSerial||held||demo||hands.on)return
  const b=spawn('toy',v(0,-.126,-1.162).applyQuaternion(camera.quaternion).add(camera.position),v(),null,15)
  b.invited=true
  b.o.userData.hot.fn()
 }
 function recall(id){
 if(demo)return false
 if(id==null){
  const pm=hunt.body?.entry||pendantOf(buddyId)||lastPendant||(!album.seen.size&&popAlbum.byId([...popAlbum.seen].at(-1)))
  if(pm&&popAlbum.seen.has(pm.id)){hunt.cancel();recallPop(pm,true);return true}
  id=[hunt.body?.id,buddyId,album.last,...[...album.seen].reverse()].find(i=>album.seen.has(i))
 }
 if(!album.seen.has(id)){notify(id>=firstWind?'先拆开风止之处的米白纸盒':'先拆开舱内礼盒');return false}
 hunt.cancel()
 if(held?.type==='toy'&&held.id===id){recallSerial++;return true}
 const token=++recallSerial
 if(!figureReady(id)){
  notify('正在邀请'+crew[id][0]+'…')
  prepareFigure(id).then(()=>{
   if(token===recallSerial&&!hands.on&&!demo)recall(id)
  },()=>{if(token===recallSerial)notify('暂未载入，点图鉴后重试')})
  return true
 }
 let b=active.find(a=>a.type==='toy'&&a.id===id)
 if(!b){
  if(presents.some(p=>p.opening?.id===id&&!p.opening.launched)){
   notify('等它跳出盒子就能一起玩了');return false
  }
  b=spawn('toy',v(0,-.12,-1.16).applyQuaternion(camera.quaternion).add(camera.position),v(),null,id)
 }
 b.o.userData.hot.fn()
 return held===b
 }
 async function partner(id){
 const token=++buddyJob
 if(buddy){buddy.removeFromParent();releaseRig(buddy)}
 buddy=null;buddyId=-1
 if(id<0)return
 const entry=pendantOf(id)
 if(entry){
  if(!popAlbum.seen.has(entry.id))return
  try{
   const mesh=await loadPopModel(entry)
   if(token!==buddyJob)return
   buddy=mesh
  }catch{notify('暂时无法载入同行伙伴');return}
 }else{
  if(!album.seen.has(id))return
  if(!figureReady(id)){
   try{await prepareFigure(id)}catch{if(token===buddyJob)notify('请再点一次带它同行');return}
   if(token!==buddyJob)return
  }
  buddy=figure(id)
 }
 scene.add(buddy);buddyId=id
 }
 function remove(b){
 finishWelcome(b)
 if(hunt.body===b)hunt.cancel()
 if(b===held){if(b.type==='popToy'||b.handBox)hands.clear();friend.leave();held=null}
 if(b.type==='popToy')releaseRig(b.model)
 b.stocking?.dispose()
 b.o.removeFromParent();b.shadow.removeFromParent();b.shadow.material.dispose()
 targets.splice(targets.indexOf(b.o),1);active.splice(active.indexOf(b),1)
 }
 function pop(b){
 if(!b)return
 const mode=sequence++%5
 fireworks.burst(b.o.position,[0,3,2,1,4][mode])
 remove(b);if(mode===1)play('heart')
 notify(['金柳 · 流萤','玫瑰双心','六芒冰晶','紫夜星环','冬青 · 红绿双响'][mode])
 }
 function restoreBox(p){
 p.opening=null;p.popOpening=null;p.pool?resetPopBox(p):resetParcel(p)
 p.o.visible=p.shadow.visible=true
 }
 function announce(id){
 lastPendant=null
 const fresh=album.counts[id]===1
 const label=demo?'开盒演示':(!fresh?'重复款 · ':'')+remainingLabel(album.remaining)
 notify((hiddenId(id)?'隐藏款 · ':'')+crew[id][0]+'　'+label,{id,fresh:!demo&&fresh,rare:hiddenId(id)})
 }
 // The existing album receives the item once, after the corresponding mesh
 // has been read and the inner bag has opened. Never substitute a different SKU.
 let recallSerial=0
 const hands=makeHands({
  play,drop:toss,record:popAlbum.record,friend,
  reserve(p){
   if(p.pool==='pop')return popAlbum.reserve(p.popSeries)
   const id=p.ticket??=album.reserve(false,p.wind?DRAWER_POOL:GIFT_POOL)
   return cabinEntry(id)
  },
  warmLegacy(p){warmRig(p.reserved.legacyId)},
  revealLegacy(entry,b,p){
   const id=entry.legacyId
   p.ticket=null
   // Looking at several boxes may have prepared the same early draw.
   // Retire speculative reservations for this pool only after a real reveal.
   for(const other of presents)if(other!==p&&other.pool!=='pop'&&!!other.wind===!!p.wind){
    other.reserved=other.ticket=null
   }
   album.collect(id);lastPendant=null
   if(p.star)count++
   // Hand openings have their own foil animation. Keep the full fireworks
   // show for in-room presents, where the player can actually see it.
   if(id===15||id===22)play('music')
   const first=p.wind?16:0,last=p.wind?23:16
   return {fresh:album.counts[id]===1,count:album.counts[id],
    remaining:album.counts.slice(first,last).filter(c=>!c).length}
  },
  acquire(entry,model){
   if(entry.legacyId!=null){
    const b=spawn('toy',handOrigin(),v(),null,entry.legacyId)
    b.age=5;b.handBox=true;held=b
    return b
   }
   model.position.setScalar(0)
   const b=spawn('popToy',handOrigin(),v(),null,-1,model)
   b.entry=entry;b.pop=true;b.age=5;held=b;lastPendant=entry
   return b
  }
 })
 function handOrigin(){
  return v(0,-.119,-1.018).applyQuaternion(camera.quaternion).add(camera.position)
 }
 async function recallPop(entry,perform=false){
  if(demo||hands.on||!popAlbum.seen.has(entry.id))return
  const job=++recallSerial
  let b=active.find(item=>item.type==='popToy'&&item.entry===entry)
  if(!b){
   try{
    const [model]=await Promise.all([loadPopModel(entry),portrait(entry)])
    if(job!==recallSerial||hands.on||demo)return
    b=spawn('popToy',handOrigin(),v(),null,-1,model)
    b.entry=entry;b.pop=true;b.age=5
   }catch{
    if(job===recallSerial)notify('暂未载入，收藏记录仍然保留')
    return
   }
  }
  if(held===b){
   if(!perform&&hands.playing)hands.backToHands()
   return
  }
  hunt.cancel()
  b.o.userData.hot.fn()
  if(perform&&held===b)hands.beginPlay()
 }
 function reveal(id,pos,mini=false){
 if(!mini){
  if(id>=firstWind)explode(pos)
  else if(spark){smallBurst=true;age=0;burst.position.copy(pos);spark.visible=burst.visible=true}
 }
 play(id===15||id===22?'music':'gift')
 fireworks.reveal(pos,crew[id][2],mini)
 if(id===22)fireworks.burst(pos.clone().add(v(0,.74,0)),0)
 const toy=spawn('toy',pos,v(0,mini?1.02:4.08,mini?0:.28),null,id)
 finishWelcome()
 welcome=greeting(toy)
 toy.o.scale.setScalar(.08);toy.lift=mini?.782:clamp(pos.y+1.04,1.29,2.67)
 if(!mini&&!demo){
  // A box viewed from above has very little vertical room before its contents leave the frustum.
  const horiz=Math.hypot(pos.x-camera.position.x,pos.z-camera.position.z)
  const pitch=Math.asin(clamp(camera.getWorldDirection(v()).y,-1,1)),half=camera.getEffectiveFOV()*PI/360
  const clear=camera.position.y+Math.max(.24,horiz-.07)*Math.tan(clamp(pitch+.39*half,-1.34,1.18))-.128
  toy.lift=Math.min(toy.lift,Math.max(clamp(pos.y+.132,.58,2.7),clear))
  toy.vel.y=clamp(.25+3.76*(toy.lift-pos.y),.96,4.08)
  toy.vel.z*=smooth((horiz-1.3)/1.27)
 }
 if(id<firstWind)wish.launch(id,toy.o,pos,clamp(.63+.35*(toy.lift-pos.y),.72,1))
 if(mini){
  toy.pocketStart=pos.clone()
  // The middle two boxes jump into the aisle on opposite sides of the player.
  // Give each row a different arc so a second toy can clear one already at rest.
  const side=pos.z-.94,back=pos.x < -2.12
  toy.escape=abs(side)<.16?v(2.42,1.33,side<0?-2.18:2.18)
   :side<0?v(back?-.24:.69,1.46,back?-2.73:-2.34)
   :v(back?.56:1.3,1.42,back?2.38:2.76)
 }
 }
 let effects=false
 function prepareEffects(){
  if(effects)return
  effects=true
  requestAnimationFrame(()=>{
   if(!effects)return
   prepareShaders(friend.warm(),friend.scene,friend.camera)
   requestAnimationFrame(()=>{
    if(!effects)return
    prepareShaders(fireworks.warm(),scene,camera)
    if(spark)prepareShaders(spark,scene,camera)
   })
  })
 }
 // Use otherwise idle frames on approach. There are no network requests
 // or waits for this pass, including when first launched through a link.
 function standby(){
  if(hands.on||friend.on||document.hidden)return
  prepareBurst();prepareEffects();primeCabinPaint()
  hands.readyBag(true,cabinEntry(0))
  requestAnimationFrame(()=>{
   if(hands.on||friend.on||document.hidden)return
   hands.readyBag(false)
   const first=presents.find(p=>p.star)
   if(first){setGift(first);prepareShaders(first.wrap)}
  })
 }
 // Only the guided fly-through opens a parcel automatically.
 function open(p){
 if(!p.o.visible||p.opening||p.popOpening||p.waiting||hands.on)return
 recallSerial++
 if(held)toss()
 if(!demo){
  hunt.cancel();finishWelcome()
  hands.pick(p)
  return
 }
 if(!p.star)return
 const id=album.reserve(true,GIFT_POOL),pending=p.waiting={}
 Promise.all([prepareFigure(id),prepareBurst()]).then(()=>{
  if(p.waiting!==pending)return
  p.waiting=null
  if(!demo)return
  p.opening={age:0,id,launched:false};count++
  play('gift')
 },()=>{if(p.waiting===pending)p.waiting=null})
 }
 function unwrap(p,dt){
 const a=p.opening,t=a.age+=dt
 p.shadow.material.opacity*=parcelMotion(p,t)
 if(t>=releaseAt&&!a.launched){
  a.launched=true
  const pos=p.o.localToWorld(v(0,p.s*.61,0)),id=a.id
  reveal(id,pos)
  announce(id)
  for(let i=0;i<7;i++){
   const angle=tau*i/7
   spawn('ball',pos.clone().add(v(.254*cos(angle),.072,.254*sin(angle))),v(cos(angle)*(1.47+rand()),.83+rand()*1.2,sin(angle)*1.98+.17))
  }
 }
 if(t>=foldEnd){p.o.visible=p.shadow.visible=false;p.opening=null}
 }
 let treeRound=0
 function shake(){
 if(jolt<.69)return
 const kind=treeRound++%4
 jolt=0;play('bell');events.twinkle(kind)
 if(kind===1){events.flurry();notify('树梢飘下一场初雪');return}
 if(kind===2){events.light(2);events.shower();notify('树灯换成莓果色 · 一颗星也划过了舷窗');return}
 if(kind===3){events.light(0);display();return}
 notify('铃铛掉下来了 · 再摇还有惊喜')
 for(let b of active.filter(a=>a.type==='bell'))remove(b)
 for(let i=0;i<13;i++){
 let a=tau*i/13
 spawn('bell',v(tree.position.x+.67*cos(a),1.16+1.58*rand(),tree.position.z+.67*sin(a)),v(1.65*cos(a)-.38,.27+rand()*.75,1.56*sin(a)+1.11))}
 }
 function drawer(d){
 d.open=!d.open;play('drawer')
 if(d.open){
 for(let other of drawers)if(other!==d)other.open=false
 notify(d.label+(d.items.some(i=>i.o.visible)?(friend.on?' · 点选喂给'+friend.name:' · 点选拿起'):' · 补充礼盒可重新装满'),null,true)
 }
 }
 function gravity(state=!zero){
 zero=state
 if(state){active.forEach(b=>{b.vel.y=.69+rand()*.65})}
 play('gravity');notify(zero?'失重已开启　空格上升 · Q 下降':'重力已恢复')
 }
 function step(dt){
 now+=dt;jolt+=dt
 mix=clamp(mix+dt*(zero?.62:-.85))
 let k=smooth(mix)
 floatAll(now,k);events.step(dt,k);hands.step(dt)
 for(let p of presents){p.shadow.material.opacity=.92*(1-k);if(p.opening)unwrap(p,dt)}
 for(const d of drawers){
  d.k=clamp(d.k+dt*(d.open?1.96:-1.96))
  d.o.position.x=-2.496+.702*smooth(d.k)
  const tray=d.o.tray
  tray.position.y=.132*smooth((d.k-.68)/.32)
  // Lift the far edge only after it has cleared the drawer above.
  tray.rotation.z=-tray.tilt*smooth((d.k-.804)/.196)
  tray.visible=d.k>.04
  if(tray.visible)tray.updateShade()
 }
 tree.rotation.z=jolt<1.6?.139*sin(jolt*20)*Math.exp(-jolt*2.39):0
 let old=quilt;quilt=clamp(quilt+dt*(fold?.79:-.88));if(old!==quilt)bend(smooth(quilt))
 fixtures.sleepStep(dt,quilt);colliders(k)
 for(let b of active){
 let {o,r,vel,phase:a,type,shadow}=b,p=o.position
 b.age+=dt
 if((type==='popToy'||b.handBox)&&b===held){b.vel.set(0,0,0);b.shadow.visible=false;continue}
 if(type==='popToy'&&o.visible&&b.model.visible)poseHeld(b.model,now+a,dt,0,0,false)
 if(hunt.body===b){hunt.step(dt);continue}
 const coming=(type==='toy'||type==='popToy')&&b.age<.61
 if(b.stocking){
  const t=b.age
  const size=.18+.82*smooth(t/.32)+.085*sin(PI*clamp((t-.21)/.35))
  o.scale.setScalar(size*(held===b?Math.min(1,camera.aspect*1.38):1))
 }
 if(type==='toy'||type==='popToy'){
 const t=b.age
 const readySize=b.pocketStart?.655+.345*smooth((t-1.18)/.65):1
 const x=t<.64?.08+.92*smooth(t/.366)+.123*sin(PI*clamp((t-.244)/.34)):1
 const stretch=.106*sin(PI*clamp(t/.54))*sin(t*12.3)
 o.scale.set(x*(1-stretch*.45),x*(1+stretch),x*(1-stretch*.45)).multiplyScalar(readySize)
 }
 if(held===b){
 const nearStock=!!b.stocking
 let dest=(nearStock?v(0,-.067,-.94):v(0,-.12,-1.16)).applyQuaternion(camera.quaternion).add(camera.position)
 p.lerp(dest,1-Math.exp(-dt*15));vel.set(0,0,0)
 o.quaternion.copy(camera.quaternion)
 if(nearStock){
  b.handYaw=b.turn??.34*sin(now*1.43)
  o.rotateX(b.tilt);o.rotateY(b.handYaw)
 }else o.rotateY(.29*sin(now*2))
 shadow.visible=false
 continue
 }
 shadow.visible=true
 if(b.pocketStart&&b.age<1.1){
  const t=smooth(b.age/.56)
  p.x=b.pocketStart.x+(-1.91-b.pocketStart.x)*t
  p.z=b.pocketStart.z+.32*(.94-b.pocketStart.z)*t
 }
 if(b.escape&&b.age>=1.1){
  vel.copy(b.escape)
  b.escape=null
 }
 if(coming){
 vel.y+=dt*(31*(b.lift-p.y)-7*vel.y)
 }else if(type==='santa'&&b.age<6&&!zero){
 vel.y+=dt*(12*(1.39+.12*sin(now*4)-p.y)-5*vel.y)
 // A fixed destination leaves the player free to turn away. Ease out of
 // the greeting before normal gravity takes over, without moving the camera.
 const k=1-smooth((b.age-5.4)/.6)
 if(b.arrival){
  vel.x+=dt*k*(17*(b.arrival.x-p.x)-8*vel.x)
  vel.z+=dt*k*(23*(b.arrival.z-p.z)-9*vel.z)
 }
 }else if((type==='toy'||type==='popToy')&&b.age<(b.pocketStart?1.1:b.id>=firstWind?1.86:hiddenId(b.id)?3.06:2.25)&&!zero){
 vel.y+=dt*(20*(b.lift+.046*sin(now*4)-p.y)-7.2*vel.y)
 vel.x*=Math.exp(-2*dt);vel.z*=Math.exp(-1.2*dt)
 }else if(zero){
 vel.y+=dt*((1.84+.81*sin(now+a)-p.y)*1.59-vel.y*1.19)
 vel.x+=dt*.281*sin(now+a);vel.z+=dt*.31*cos(now+a)
 vel.multiplyScalar(Math.exp(-.27*dt))
 }else vel.y-=dt*5.48
 p.addScaledVector(vel,dt)
 if(type==='bell'||type==='ball')o.rotation.x+=dt*(vel.z+vel.y+.5*k)
 else{
 let yaw=Math.atan2(camera.position.x-p.x,camera.position.z-p.z)
 const inFlight=(type==='toy'||type==='popToy')&&!b.pocketStart?1-smooth((b.age-(hiddenId(b.id)?2.82:1.89))/.604):0
 const normalTilt=clamp((camera.position.y-p.y)*.17,0,.36)*(1-inFlight)+inFlight*clamp(Math.atan2(camera.position.y-p.y,Math.hypot(camera.position.x-p.x,camera.position.z-p.z))*.88,-.46,.874)
 const pitch=b.pocketStart?normalTilt+(1-smooth((b.age-1.1)/.53))*(clamp(Math.atan2(camera.position.y-p.y,Math.hypot(camera.position.x-p.x,camera.position.z-p.z))*.89,-.24,.74)-normalTilt):normalTilt
 const peek=b.stocking?1-smooth(b.age/.64):0
 o.rotation.set(-pitch,yaw+.17*sin(now+a)+(coming?-1.5*(1-smooth(b.age/.52)):0)-peek*1.12,.38*k*sin(now+a)+(coming?.23*sin(b.age*10):0)+peek*.31*sin(b.age*9),'YXZ')
 if(b.releasePose){
  const {rot,age,size}=b.releasePose,t=smooth((b.age-age)/.32)
  o.quaternion.slerp(rot,1-t);o.scale.setScalar(size+(1-size)*t)
  if(t===1)b.releasePose=null
 }
 }
 }
 if(welcome&&!welcome.step(dt))finishWelcome()
 resolve(held?.type==='popToy'||held?.handBox?active.filter(x=>x!==held):active,held||hunt.body,dt,demo);hunt.light()
 effect(dt);fireworks.step(dt);wish.step(dt,k);friend.step(dt)
 fixtures.lights.update(now,dt===0||k>0||jolt<1.65||old!==quilt||events.moving||fixtures.sleeper.userData.uncovered||
  presents.some(p=>p.opening)||drawers.some(d=>d.k>0&&d.k<1)||active.some(b=>(b.type==='bell'||b.type==='ball')&&b.vel.lengthSq()>.0002))
 }
 // A duet borrows one physical toy, including the bed bear when no second
 // collectible is available. Its physics and any extra copies stay untouched.
 function visiting(){
  const id=friend.guestId
  if(id==null)return null
  if(id<0)return {o:fixtures.bear}
  const entry=pendantOf(id)
  return active.find(b=>b!==held&&(entry?b.type==='popToy'&&b.entry===entry:b.type==='toy'&&b.id===id))
 }
 // Visibility changes invalidate the cached room and its shadow.
 function refreshRoom(){fixtures.lights.dirty();film.invalidate()}
 renderer.domElement.addEventListener('webglcontextlost',()=>film.contextLost(hands.scene,friend.scene))
 renderer.domElement.addEventListener('webglcontextrestored',()=>{effects=false;refreshRoom();requestAnimationFrame(standby)})
 window.addEventListener('noel-hand-open',refreshRoom)
 window.addEventListener('noel-hand-close',refreshRoom)
 let borrowed=null
 function draw(photo=false,stamp){
 focusStockings(active,held,camera)
 space(now,events.chart)
 if(buddy){
 buddy.visible=!demo&&!friend.on&&!hunt.body&&!hands.on
 if(buddy.visible&&buddyId>=firstPendant)poseHeld(buddy,now,1/60)
 const z=.8,half=Math.tan(camera.fov*PI/360)*z/camera.zoom
 buddy.scale.setScalar(Math.min(.34,half*.66,half*camera.aspect*.69))
 buddy.position.set(half*camera.aspect*.68,half*(-.46+.04*sin(now*2.22)),-z).applyQuaternion(camera.quaternion).add(camera.position)
 buddy.quaternion.copy(camera.quaternion);buddy.rotateY(-.58+.16*sin(now));buddy.rotateX(-.25)
 }
 fixtures.lights.view(camera.position.z> -4.18&&camera.position.z<4.26&&Math.abs(camera.position.x)<3.91&&camera.position.y<4.05&&camera.position.y>-.05)
  let a=dust.geometry.attributes.position
 initial.forEach(({x,y,z},i)=>a.setXYZ(i,x+sin(i+now*.46)*.16,(y+now*.065)%3.65,z+.14*sin(now*.35+i)))
 a.needsUpdate=true
 if(updateShades)updateShades()
 const front=hands.on?hands:(friend.on||friend.taste.active)?friend:null
 const refresh=!!(photo||demo||mix>0||jolt<1.7||fireworks.playing||events.moving||
  active.some(b=>b!==held&&b.vel.lengthSq()>.035)||drawers.some(d=>d.k>0&&d.k<1))
 const visitor=visiting()
 const loan=visitor?.o.visible?visitor.o:null
 if(borrowed!==loan){borrowed=loan;refreshRoom()}
 if(!loan)return film.draw(front,fireworks.energy,now,refresh,stamp)
 const shadow=visitor.shadow,cast=shadow?.visible
 visitor.o.visible=false
 if(shadow)shadow.visible=false
 try{film.draw(front,fireworks.energy,now,refresh,stamp)}
 finally{
  visitor.o.visible=true
  if(shadow)shadow.visible=cast
 }
 }
 function refill(){
 discardRig()
 document.getElementById('meetSanta').hidden=true
 friend.taste.close(true);recallSerial++;hands.clear();events.cancelStocking()
 wish.clear();age=10
 if(spark)spark.visible=burst.visible=false
 for(const e of clouds)disposeCloud(e.o)
 clouds=[];fireworks.step(0,true)
 for(let b of [...active])remove(b)
 if(buddyId>=firstPendant)partner(-1)
 clearModelCache()
 for(let p of presents){p.waiting=p.ticket=p.reserved=null;restoreBox(p)}
 for(let d of drawers)for(let i of d.items){
 friend.taste.restore(i)
 }
 colliders()
 count=0;album.nextRound()
 for(let [x,z] of [[.543,.612],[.849,1.248],[-.462,.019],[1.62,1.21],[-.512,.852]])spawn('ball',v(x,.108,z),v())
 update(album.remaining+popAlbum.remaining,-1)
 }
 function reset(isTour=false){
 demo=isTour;treeRound=0;events.reset();fixtures.sleepStep(0,0,true);sequence=0;fireworks.step(0,true);refill()
 count=0;zero=false;mix=quilt=0;jolt=5;closeBed();bend(0)
 for(let d of drawers){d.open=false;d.k=0}
 for(let {o} of clouds)disposeCloud(o);clouds=[];age=10
 step(0)
 }
 function resize(w,h){
 if(renderer.domElement.width!==w||renderer.domElement.height!==h)renderer.setSize(w,h,false)
 film.size(w,h);hands.resize(w,h);fireworks.resize(h);friend.resize(w,h)
 configureView(w,h)
 }
 function configureView(w,h){
 camera.aspect=w/h;camera.fov=clamp(62+Math.max(0,1.42-camera.aspect)*35,62,98);camera.updateProjectionMatrix()
 }
 // Start linking shader variants as the network finishes the cabin images.
 if(boarding)await boarding(73)
 reset()
 if(boarding){
  // Prime the same view that will be visible after boarding. Keep the
  // hidden target at 1×1 until the full camera and UI are ready.
  configureView(innerWidth,innerHeight)
  fixedTransforms(scene,fixtures.hull,camera,presents,renderer)
  fixtures.lights.quality(boarding.quality)
  fixtures.lights.view(true)
 }
 let loaded=0
 const complete=()=>boarding?.(73+Math.floor(16*loaded/ready.length))
 const images=ready.map(p=>p.then(async tex=>{
  loaded++
  await complete()
  initMap(tex)
 }))
 async function prepareGPU(){
  if(!boarding)return
  await film.warm()
  queuePrograms();primePrograms(true);primeTransfer()
  // Let decoded worker images already in the event queue arrive before
  // submitting a second cabin pass. A slower connection still uses the
  // remaining download time to prepare the actual geometry.
  if(loaded<ready.length)await new Promise(resolve=>setTimeout(resolve,0))
  if(loaded<ready.length&&!renderer.getContext().isContextLost()){
   film.prime()
   fixtures.lights.dirty()
  }
 }
 if(boarding){
  // Use the same time as the last fabric jobs and shader links. Kicking
  // these from the first visible frame can force the driver to finish the
  // entire room just before the user starts the first tear.
  standby()
  prepareShaders(hands.scene)
  prepareShaders(presents.find(p=>p.pool==='pop')?.wrap)
 }
 await Promise.all([models,prepareGPU(),...images])
 if(boarding)await boarding(90)
 if(boarding){
  await boarding(96)
 }
 const idleFabrics=()=>{
  const busy=()=>hands.on||friend.on||friend.taste.active
  if(!busy())film.prepareBackdrop()
  film.idleFabrics(handView,busy)
  const queue=[
   ()=>primeCarton(presents.find(p=>p.star)?.wrap),
   ()=>primeCarton(presents.find(p=>p.wind)?.wrap),
   ()=>hands.primeBag(false),
   ()=>hands.primeBag(true)
  ]
  function next(){
   if(busy()||document.hidden||renderer.getContext().isContextLost())return
   queue.shift()()
   if(queue.length)requestAnimationFrame(next)
  }
  requestAnimationFrame(next)
 }
 return {fireworks,display,recital,resize,step,draw,idleFabrics,visiting,reset,gravity,album,popAlbum,hands,recallPop,events,partner,refill,toss,wish,friend,recall,hunt,hide,get held(){return held},get welcoming(){return welcome},get buddyId(){return buddyId},get zero(){return zero},get active(){return active},get count(){return count},actions:{open,prepareBurst,pop,shake,drawer,bed:()=>duvet.userData.hot.fn()},get spark(){return !!spark}}
}
