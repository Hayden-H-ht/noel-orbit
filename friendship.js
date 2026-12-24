import {concert} from './concert.js'
import {tasting} from './tasting.js'
import {anchors} from './rig-data.js'
import {firstPendant,friendId,pendantOf,pendantAct,performPendant} from './pop-acts.js'
import {pendantGuest} from './pop-actor.js'
import * as T from 'three'
import {v,group,add,PI,tau,sin,cos,clamp,smooth} from './world.js'
import {crew,figure,prepareFigure,figureReady} from './figures.js'
import {firstWind} from './wind.js'
import {bindWind,showLoop} from './wind-rig.js'
import {rigCrew} from './joints.js'
import {prepareShaders,stagePortrait} from './upload.js'
import {prepareScene} from './popmart.js'
import {detailSlot,chooseDetail,reserveDetail} from './closeup.js'
import {wishes,themes} from './crew-effects.js'
import {menus,acts,tune,pitches,duration,perform} from './duet-score.js'
import {stageLights,starButtons,winner} from './friend-lights.js'

const journal='noel.orbit.play.v1'
const title=id=>id<0?'床头熊':pendantOf(id)?.cn||crew[id][0]
const blink=t=>Math.max(0,1-Math.abs((t+1.44)%3.24-.123)/.123)
const ease=(x,t,dt)=>x+(t-x)*(1-Math.exp(-dt*12))
export function friendship({album,popAlbum,pantry,bear,getBuddy,notify,play,events}){
 const notes=Array(firstPendant+popAlbum.total).fill(0)
 const owned=i=>i>=firstPendant?popAlbum.seen.has(pendantOf(i)?.id):album.seen.has(i)
 const newJournal='noel.orbit.popmart.hearts.v1'
 try{
  const extra=JSON.parse(localStorage.getItem(newJournal)||'{}')
  for(let i=firstPendant;i<notes.length;i++){
   const score=extra?.[pendantOf(i).id]
   if(owned(i)&&Number.isInteger(score))notes[i]=score&15
  }
 }catch{}
 try{
  const data=JSON.parse(localStorage.getItem(journal)||'[]')
  for(let i=0;i<firstPendant;i++)if(album.seen.has(i)&&Number.isInteger(data?.[i]))notes[i]=data[i]&15
 }catch{}
 // The near layer has its own depth buffer pass. A wall or a raised drawer cannot hide a held friend.
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(34,1,.025,850)
 scene.add(new T.HemisphereLight(0xfff8f3,0xfbd5d7,1.29))
 add(scene,new T.DirectionalLight(0xfff2e6,1.69),-3,5,4)
 add(scene,new T.DirectionalLight(0x95e6ff,2.16),4,2,-2)
 add(scene,new T.DirectionalLight(0xffbc77,1.24),-4,.8,-3)
 const fx=wishes(scene,true),lights=stageLights(scene),buttons=starButtons(scene),crown=winner(scene)
 const lens=Math.tan(PI*camera.fov/360)
 let distance=2.22,width=0,height=0,halfX=0,halfY=0
 function resize(w,h){
  width=w;height=h
  camera.aspect=w/h
  distance=Math.max(2.22,.405/(lens*camera.aspect))
  halfY=lens*distance;halfX=halfY*camera.aspect
  camera.position.z=distance;camera.updateProjectionMatrix();camera.updateMatrixWorld(true)
 }
 resize(1280,720)
 let main=null,guest=null,held=null,invite=0,duetTimer=0,unpin
 let time=0,age=0,mode='idle',stars=0,note=-1,touch=0,petCount=0,petSide=1,celebrate=0
 let hint='',hintLeft=0,beat=-1,combo=0,duetHit=0,duetMark=0,songLeft=0,songNote=-1
 let angle=0,tilt=0,facing=0,tilting=0,viewX=0,viewY=0,fave=false
 const band=concert({scene,camera,say,playMode:which=>{
  if(main?.id!==15||taste.active)return
  if(mode!=='show'&&mode!=='encore')reset('show')
  band.choose(which)
 }})
 const profile=()=>main.custom?pendantAct(main.custom.entry):acts[main.id]
 const name=()=>main?title(main.id):''
 function say(s,seconds=2.4){hint=s;hintLeft=seconds}
 function earn(flag){
  if(!held||!owned(main.id))return
  const i=main.id
  if(notes[i]&flag)return
  notes[i]|=flag
  try{
   if(main.custom){
    const scores={}
    for(let k=firstPendant;k<notes.length;k++)if(notes[k])scores[pendantOf(k).id]=notes[k]
    localStorage.setItem(newJournal,JSON.stringify(scores))
   }else localStorage.setItem(journal,JSON.stringify(notes.slice(0,firstPendant)))
  }catch{}
  if(notes[i]===15){
   celebrate=2.65
   play('gift')
   say('四颗心都亮了 · 解锁星冠',3.3)
  }
 }
 // The held box owns its skeleton and all of its detail buffers. Move
 // that exact hierarchy to the stage, then put it back in the holder.
 // One actor can be warming up offstage. It never owns a second detail
 // download until the player actually invites the partner.
 let rehearsal
 function clearRehearsal(){
  if(!rehearsal)return
  rehearsal.job.abort()
  rehearsal.rig?.dispose()
  rehearsal=null
 }
 function newSkeleton(id,doll){return id<firstWind?rigCrew(doll,id):bindWind(doll.children[0],id)}
 function actor(id,custom=null,loan=null){
  const root=group(scene)
  if(id>=firstPendant){
   custom??=pendantGuest(pendantOf(id))
   root.add(custom.doll)
   return {id,root,custom,doll:custom.doll,get h(){return custom.h},get mouth(){return custom.mouth},
    dispose(){custom.dispose();root.removeFromParent()}}
  }
  let doll,rig,restore
  if(loan){
   doll=loan.model;rig=loan.rig
   const holder=doll.parent,pos=doll.position.clone(),q=doll.quaternion.clone(),size=doll.scale.clone()
   restore=()=>{
    doll.position.copy(pos);doll.quaternion.copy(q);doll.scale.copy(size)
    if(holder)holder.add(doll)
    else doll.removeFromParent()
   }
   doll.position.setScalar(0);doll.quaternion.identity();doll.scale.setScalar(1)
  }else if(id>=0){
   if(rehearsal?.id===id){
    doll=rehearsal.model;rig=rehearsal.rig
    rehearsal=null
   }else{
    clearRehearsal()
    doll=figure(id);rig=newSkeleton(id,doll)
   }
  }else{
   doll=new T.Group()
   const host=bear.clone();host.userData={}
   host.position.set(0,-.278,-.039);host.rotation.set(0,0,0);host.scale.setScalar(1.1)
   doll.add(host)
  }
  const h=doll.userData.height||.663
  root.add(doll)
  const mouth=id<0?v(0,.06,.22):id>=firstWind?v(0,.035,.183):v(...anchors[id].mouth).multiplyScalar(.000196).multiplyScalar(doll.children[0].scale.x).add(doll.children[0].position)
  const detail=id<0?null:loan?.detail||detailSlot(doll,id,rig)
  return {id,root,doll,rig,detail,h,get mouth(){return rig?.mouth?.()||mouth},dispose(){if(restore)restore();else{detail?.dispose();rig?.dispose()}root.removeFromParent()}}
 }
 // Keep the held render and its floor counterpart in the same 01 outfit.
 // Each previously opened box remains independent until that toy is recalled.
 function syncMelody(){
  clearRehearsal()
  if(main?.id!==0&&guest?.id!==0)return
  const replace=previous=>{
   const current=actor(0)
   current.root.position.copy(previous.root.position)
   current.root.quaternion.copy(previous.root.quaternion)
   current.root.scale.copy(previous.root.scale)
   previous.dispose()
   return current
  }
  if(main?.id===0){
   main=replace(main)
   syncHeldMelody()
  }
  if(guest?.id===0)guest=replace(guest)
 }
 function syncHeldMelody(){
  if(main?.id!==0||held?.type!=='toy'||held.id!==0)return
  const loose=held.o.children[0]
  if(!!loose.userData.flower===!!main.doll.userData.flower)return
  loose.removeFromParent()
  held.o.add(figure(0))
 }
 const taste=tasting({scene,camera,play,
  mouth(){
   if(!main)return v()
   const r=main.root,end=main.mouth.clone()
   // Pendants already return their posed lip. For the older crew transform
   // the rest anchor through the same head pivot used by the eyelids.
   if(!main.custom&&main.id>=0&&main.id<firstWind){
    const paint=main.doll.children[0],head=main.rig.bones[1]
    end.sub(paint.position).divide(paint.scale).sub(head.position)
     .applyQuaternion(head.quaternion).add(head.position).multiply(paint.scale).add(paint.position)
   }
   return end.multiply(r.scale).applyQuaternion(r.quaternion).add(r.position)
  },
  react(kind,item,done){
   if(!main)return
   if(kind==='reach'){mode='eat';age=0;return}
   if(!done){
    emit(main,1,4,0xffd892,.42,.14,.076,.23)
    return
   }
   if(fave){like();earn(2);play('heart')}
   else emit(main,1,11,0xffe895,.74,.148,.096,.232)
  },
  finish(item,feed,done){
   if(feed&&main){
    mode='idle';age=0
    if(done)say(fave?'最喜欢的'+item.name+'！':'好吃！最喜欢的是'+menus[profile()[1]],2.6)
    else say('留着下一口 · 已放回抽屉')
   }else notify(item.name+' · '+(done?item.taste:'已放回抽屉'),null,true)
  }
 })
 function clearGuest(){guest?.dispose();guest=null}
 function leave(){
  clearRehearsal()
  invite++;clearTimeout(duetTimer);unpin?.();unpin=null
  if(!main)return
  held.o.visible=true
  band.stop();taste.close();clearGuest();main.dispose()
  for(const b of buttons)b.o.visible=false
  main=held=null;fx.clear();lights.clear();crown.visible=false;mode='idle'
 }
 function enter(b,custom=null,loan=null){
  leave()
  if(!b||(!custom&&b.type!=='toy'))return
  held=b;held.o.visible=false
  main=actor(custom?friendId(custom.entry):b.id,custom,loan)
  if(b.loopVisible===false)showLoop(main.doll,false)
  syncHeldMelody()
  angle=tilt=facing=tilting=viewX=viewY=touch=time=age=petCount=stars=celebrate=combo=songLeft=0
  mode='idle';note=-1
  say(custom?'摸摸头 · 拖动身体转身 · 点「'+profile()[0]+'」试试':'拖动头部摸摸 · 拖动身体转身',4)
  if(main.id===15){
   band.warm()
   say('点话筒唱歌，或坐到紫水晶钢琴前',4.8)
  }
  step(0)
  // Only fetch the likely guest's small stage rig during free play. The
  // other full-resolution coat is requested when the invitation is sent.
  const net=navigator.connection
  if(!net?.saveData&&!/2g/.test(net?.effectiveType)){
   const performer=main
   duetTimer=setTimeout(()=>{
    if(main!==performer||guest||document.hidden)return
    const id=partnerId()
    if(id!=null)preview(id).then(model=>{
     if(main!==performer||guest||document.hidden||partnerId()!==id)return
     if(id>=firstPendant){prepareShaders(model,scene,camera);return}
     if(!figureReady(id))return
     const doll=figure(id),rig=newSkeleton(id,doll),job=new AbortController()
     clearRehearsal()
     rehearsal={model:doll,rig,id,job}
     stagePortrait(doll,job.signal,scene,camera).catch(()=>{})
    }).catch(()=>{})
   },280)
  }
 }
 function reset(next){
  invite++;unpin?.();unpin=null
  if(mode==='duet')clearGuest()
  band.stop();taste.close();fx.clear()
  for(const b of buttons)b.o.visible=false
  age=stars=0;mode=next;hintLeft=0;beat=-1;songLeft=0
  angle=((angle%tau)+tau*1.5)%tau-PI
  facing=tilting=0
 }
 function emit(which=main,kind=0,count=5,color=0xffc066,strength=1,x=.23,y=.195,z=.17){
  const p=which.root.position.clone().add(v(x,y,z).multiplyScalar(which.root.scale.x))
  lights.puff(p,kind,count,color,strength)
 }
 function like(which=main,s=1){
  for(const part of [-1,1]){
   emit(which,0,Math.ceil(3*s),0xff6a92,s,part*.235,.162,.08)
   emit(which,1,Math.ceil(7*s),0xffd665,s,part*.24,.14,.08)
  }
 }
 function pet(side=0){
  if(!main)return
  if(mode==='eat'&&age<1.15)return
  if(mode==='pet'&&age<.27){if(side)petSide=side;return}
  if(mode!=='pet'&&mode!=='idle')reset('pet')
  petCount=time-touch<2.2?petCount+1:1
  petSide=side||-petSide;touch=time;age=0;mode='pet';facing=tilting=0
  if(petCount%3===0){
   like(main,1.45);play('heart')
   say(name()+' 贴了贴你的手')
  }else{
   emit(main,0,3,0xff94bf,.76,.211*petSide,.184)
   emit(main,1,7,0xffc387,.83,.244*petSide,.17)
   play(petCount%2?659.26:783.99)
   say('再摸摸看 · 连续三次有回应',1.72)
  }
  earn(1)
 }
 function twist(dx,dy,who=0){
  if(!main)return
  if(who&&guest){guest.angle=(guest.angle||0)+dx*.014;return}
  facing+=dx*.014;tilting=clamp(tilting+dy*.006,-.84,.84)
  if(mode==='idle')say('转一转看背面 · 点合影定格',1.6)
 }
 function look(x,y){viewX=x;viewY=y}
 function stocks(){
  const result=menus.map(()=>0)
  for(const item of pantry)if(item.o.visible)result[item.flavor]++
  return result
 }
 function feed(index){
  if(!main||taste.active)return false
  if(index==null)index=profile()[1]
  const item=typeof index==='object'?index:pantry.find(i=>i.flavor===index&&i.o.visible)
  if(!item||!pantry.includes(item)||!item.o.visible){
   say('这个口味吃完了 · 图鉴可补充礼盒');return false
  }
  reset('idle')
  fave=item.flavor===profile()[1]
  return taste.pick(item,true)
 }
 function launch(size=.67){
  fx.launch(profile()[2],main.root,main.root.position.clone().add(v(0,-.19,-.08)),size)
 }
 function talent(){
  if(!main)return
  if(mode==='show'||mode==='encore'){reset('idle');return}
  reset('show')
  if(main.id===15){band.choose('piano');return}
  launch(.665)
  play(profile()[2]===15?392:profile()[2]===11?'dream':'bell')
 }
 function tone(key,manual=true){
  if(!main||main.id!==15||!['show','encore'].includes(mode)||key<0||key>7)return
  note=key
  if(manual){songLeft=1.12;songNote=key}
  play(pitches[key],manual)
  emit(main,2,manual?3:1,[0xe6baff,0xff90da,0x8ddfff,0xffe3a8][key%4],.78,(key-3.5)*.047,-.113,.233)
 }
 function collect(i){
  if(!main||mode!=='show'||i<0||i>2||stars&(1<<i))return
  const p=buttons[i].o.position.clone()
  stars|=1<<i;buttons[i].o.visible=false
  lights.puff(p,1,21,0xffdb74,.97)
  const key=profile()[3][i]
  if(main.id===15)tone(key);else play(pitches[key])
  combo=.38;note=i
  if(stars===7){
   mode='encore';age=0;beat=-1;launch(.81)
   like(main,.87);earn(4)
   if([11,16,22].includes(main.id))events.shower()
   if([0,3,13,17].includes(main.id))events.flurry()
  }
 }
 function partnerId(){
  const others=[...popAlbum.seen].reverse().map(key=>friendId(popAlbum.byId(key)))
  const choices=[getBuddy(),...(main.custom?others:[]),album.last,...[...album.seen].reverse(),...others]
  return choices.find(i=>i!==main.id&&owned(i))
 }
 function preview(id){
  return id<firstPendant?prepareFigure(id):prepareScene(pendantOf(id),true)
 }
 function duet(){
  if(!main)return
  clearTimeout(duetTimer)
  if(guest){reset('idle');play('bed');return}
  const id=partnerId()
  if(id!=null&&(id>=firstPendant||!figureReady(id))){
   const ticket=++invite
   say('正在邀请'+title(id)+'…')
   const wait=preview(id)
   unpin?.()
   unpin=id<firstPendant?reserveDetail(id):null
   wait.then(()=>{if(ticket===invite&&main)startPair(id)},()=>{
    if(ticket!==invite||!main)return
    unpin?.();unpin=null
    say('伙伴暂未载入，点合演重试')
   })
   return
  }
  startPair(id)
 }
 function startPair(id){
  const ready=unpin
  unpin=null
  reset('duet')
  try{guest=actor(id??-1)}finally{ready?.()}
  guest.root.scale.setScalar(.0001)
  duetHit=duetMark=0
  play('gift')
 }

 function again(){
  if(!guest||age<1.6)return
  age=.53;duetHit=0;duetMark=0;guest.angle=0;facing=tilting=0
  play(523.25)
 }
 function idle(i=0){
  const t=time+i*.83
  return {x:0,y:.011*sin(2.8*t),z:0,pitch:0,yaw:.076*sin(t*1.25),roll:.022*sin(t*1.7),
   blink:blink(t),nod:.021*sin(t*3.1),turn:viewX*.12,lean:.022*sin(1.5*t),
   arms:.026+.026*sin(t*3.14),lift:0,kick:0,ear:.032*sin(t*4.8),
   wave:0,tail:.085*sin(t*3.9),wing:.07*(1+sin(t*5.2)),hat:0}
 }
 function pose(actor,p,scale=1,spin=0,tip=0){
  const {root,id,h}=actor
  root.position.set(p.x,p.y+.025-.43*(h-.59)*scale,p.z)
  root.rotation.set(p.pitch+tip,p.yaw+spin,p.roll,'YXZ')
  root.scale.setScalar(Math.max(.0001,scale))
  if(actor.custom)actor.custom.pose(p,frameDt)
  else if(id<0||id>=firstWind){
   root.rotateZ(.69*p.lean)
   root.rotateX(.64*p.nod)
   root.rotateY(.44*p.turn)
   if(id>=firstWind){actor.rig.pose(p);actor.detail?.pose()}
  }else{actor.rig.pose(p);actor.detail?.pose()}
 }
 function pair(t){
  const arrive=smooth(t/.54),greet=smooth((t-.43)/.65)*(1-smooth((t-1.24)/.45))
  const fall=smooth((t-1.7)/.62),dance=fall*(1-smooth((t-3.54)/.55))
  const rhythm=sin((t-1.73)*8.45),k=Math.min(.858,halfX*1.42)
  for(const [i,actor] of [main,guest].entries()){
   const side=i?1:-1,p=idle(i),s=i?k*smooth((t-.067)/.421):1+(k-1)*arrive
   p.x=side*k*(.313*arrive-.070*greet+.32*(i?1-arrive:0))
   p.y+=.055*greet+.07*dance*Math.abs(rhythm)-.16*(i?1-arrive:0)
   p.z=-.012+.025*side*dance*rhythm
   p.yaw+=-side*(.235*arrive+.23*greet)+dance*rhythm*.19
   p.roll+=side*.105*greet+.18*rhythm*dance
   p.lean+=side*(.085*arrive+.028*dance)
   p.arms+=.07+(.56+.24*rhythm)*dance
   p.meet=-side*greet*1.16
   p.nod+=.1*sin(PI*greet);p.tail=.19*sin(t*9)
   p.kick+=dance*rhythm*.6;p.wing+=.6*greet
   pose(actor,p,s,i?guest.angle||0:angle,i?0:tilt)
  }
  if(t>=.94&&!duetHit){
   duetHit=1;play('heart')
   lights.puff(v(0,.082,.286),0,8,0xff77af,.87)
   lights.puff(v(0,.03,.265),1,20,0xffd976,1.12)
   earn(8)
  }
  if(t>=1.85&&!duetMark){
   duetMark=1
   emit(main,1,18,0xffdf86,1.15,-.25)
   emit(guest,1,18,0x82f0ff,1.15,.25)
  }
 }
 function dance(t,dt){
  const encore=mode==='encore',id=main.id
  const p=main.custom?performPendant(id,t,encore):perform(id,t,encore),intro=smooth(t/.33),scale=encore?.896:Math.min(.881,halfX*1.65)
  const live=encore?1:intro
  p.x*=live*clamp(halfX/.67);p.y=p.y*live-.055*live
  p.yaw*=live;p.roll*=live;p.pitch*=live
  const motif=profile()[2],part=Math.floor(t/.24)
  if(beat!==part){
   beat=part
   if(id===15&&!band.mode&&songLeft<=0)tone(tune[beat%16],false)
   if(id!==15&&beat%4===1){
    if(id===5||id===21)emit(main,3,7,0xffffff,1,.18,.11,.21)
    else emit(main,1,7,themes[motif][1+(beat%3)],.92,beat%8===1?-.247:.247,.097)
    if([3,9,17].includes(id))play(pitches[profile()[3][Math.floor(beat/4)%3]]*(id===3?2:1))
   }
   if(encore&&beat===1&&id!==15)play('gift')
   if(band.mode&&beat%4===2){
    emit(main,2,2,[0xf4ceff,0xf3b5f2,0x9fecff][(beat>>2)%3],.56,beat%8===2?.175:-.175,.038,.052)
   }else if(!band.mode&&!encore&&beat>0&&beat%16===0)launch(.61)
  }
  if(id===15&&songLeft>0){
   p.key=songNote;p.press=clamp(1-(1.12-songLeft)/.26)
   p.turn+=.047*(songNote-3.5);p.nod+=p.press*.094
  }
  if(combo>0){
   const b=sin(PI*combo/.38)
   p.arms+=.62*b;p.ear+=.122*b;p.y+=.037*b
   if(id!==15)p.lean+=(note-1)*.15*b
  }
  p.blink=Math.max(p.blink,blink(time))
  if(band.mode)note=band.perform(main,p,pose,dt,halfX,angle,tilt,songLeft,songNote)
  else pose(main,p,1+(scale-1)*live,angle,tilt)
  // Keep all three targets outside the silhouette, including portrait aspect ratios.
  for(let i=0;i<3;i++){
   const {o,step}=buttons[i],side=i-1
   o.visible=!encore&&!(stars&(1<<i))
   if(!o.visible)continue
   const z=.385,parallax=1-z/distance
   const concertRow=band.mode&&width/height<1.14
   const concertSide=band.mode&&!concertRow
   const x=concertRow?side*halfX*.49:concertSide?(side||-1)*Math.min(.755,halfX*.783):side*Math.min(.51,halfX*.775)
   const y=concertRow?-(band.mode==='mic'?.461:height<666?.375:.412)*halfY+.009*cos(time*2+i):
    concertSide?(side?.225:-.059)+.017*cos(time*2+i):
    side?.079+.037*cos(time*2+i):Math.min(.66*halfY,.524)+.017*sin(2.41*time)
   o.position.set((x+.013*sin(2*time+i))*parallax,y*parallax,z)
   const size=(concertRow?.594:concertSide?.803:Math.min(1.08,halfX*1.47+.17))*(.94+.07*sin(5*time+i*2))*parallax
   o.scale.setScalar(Math.max(.001,size*smooth((t-.098*i)/.285)))
   step(time)
  }
  if(encore&&!band.mode&&t>=duration){reset('idle');say('返场结束 · 再玩一次或拍张合影')}
 }
 function solo(t){
  const p=idle(),id=main.id
  const entering=1-smooth(time/.36)
  p.y-=entering*.147;p.yaw-=.46*entering;p.pitch+=.115*entering
  p.nod+=-.08*viewY
  if(mode==='pet'){
   const extra=petCount%3===0
   const s=smooth(t/.15)*(1-smooth((t-(extra?.78:.53))/.47))
   p.ear+=.115*sin(t*19)*s;p.tail=.41*sin(11*t)*s;p.blink=Math.max(p.blink,s)
   p.lean+=petSide*.145*s;p.turn+=.097*petSide*s;p.nod-=(.12+.048*sin(t*12))*s
   p.y+=.012*s;p.z+=s*(extra?.18:.052)
   p.roll+=.069*s*petSide;p.arms+=.26*s;p.lift+=(extra?.87:.13)*s;p.wing+=s*.39
   if(t>1.26)mode='idle'
  }else if(mode==='eat'){
   const bite=smooth(t/.34)*(1-smooth((t-.47)/.29)),chew=smooth((t-.38)/.093)*(1-smooth((t-.77)/.31))
   p.nod+=.085*bite+.082*sin(18*t)*chew;p.ear+=.094*sin(t*15)*chew
   p.blink=Math.max(p.blink,chew);p.turn=.22*sin(t*4)*bite
   p.arms-=.18*bite;p.lift+=.85*bite+.17*chew
   p.y+=.018*sin(18*t)*chew;p.tail+=.34*sin(16*t)*chew
   if(fave){p.lean+=.14*chew;p.roll+=.14*sin(t*8)*chew;p.wing+=chew*.5}
  }
  const size=(1-.6*entering+.049*sin(PI*clamp(time/.47)))*Math.min(1.07,.659/main.h)
  pose(main,p,size,angle,tilt)
  if(mode==='eat'&&t>1.07)mode='idle'
 }
 let frameDt=1/60
 function step(dt){
  if(!main){taste.step(dt);return}
  frameDt=dt
  time+=dt;age+=dt
  combo=Math.max(0,combo-dt);songLeft=Math.max(0,songLeft-dt)
  celebrate=Math.max(0,celebrate-dt);hintLeft-=dt
  angle=ease(angle,facing,dt);tilt=ease(tilt,tilting,dt)
  if(guest)pair(age)
  else if(mode==='show'||mode==='encore')dance(age,dt)
  else solo(age)
  crown.visible=notes[main.id]===15&&mode!=='show'&&mode!=='encore'&&(!guest||age>1.6)
  if(crown.visible){
   const r=main.root,peak=main.h-.278
   crown.position.set(0,peak+.062+.011*sin(4*time),0).multiplyScalar(r.scale.x).applyQuaternion(r.quaternion).add(r.position)
   crown.rotation.set(.21,time*1.17,.11)
   crown.scale.setScalar(r.scale.x*(1+.28*sin(PI*celebrate/2.65)))
  }
  fx.step(dt,.15);lights.step(dt);taste.step(dt)
 }
 function point(o){
  const k=distance/(distance-o.position.z)
  return {x:o.position.x*k,y:o.position.y*k,r:o.scale.x*k}
 }
 function pick(nx,ny){
  if(!main)return
  const x=nx*halfX,y=ny*halfY
  if(mode==='show')for(const [i,{o}] of buttons.entries())if(o.visible){
   const b=point(o)
   if(Math.hypot(x-b.x,y-b.y)<Math.max(halfY*46/height,.112*b.r))
    return {label:'点亮星星 · '+'ZXC'[i],star:i,fn:()=>collect(i)}
  }
  for(const a of guest?[main,guest]:[main]){
   const q=point(a.root),dx=(x-q.x)/q.r,dy=(y-q.y)/q.r
   const head=dy>-.032,hw=a.custom?.303:a.id>=firstWind?.285:.264
   if(Math.abs(dx)>(head?hw:.232)||dy<-.286||dy>a.h-.23)continue
   if(a===guest)return {label:'再击一次掌 · '+title(guest.id),turn:1,fn:again}
   return {label:head?'拖动摸头 · 单击抛出':'拖动转身 · 单击抛出',rub:head,turn:0,fn:held.o.userData.hot.fn}
  }
 }
 function message(){
  if(hintLeft>0)return hint
  if(mode==='show')return '点亮三颗星星　'+[1,2,4].filter(k=>stars&k).length+'/3'
  if(mode==='encore')return '三颗星点亮 · '+profile()[0]+'返场'
  if(guest)return age<2?'和'+title(guest.id)+'击掌':'点右边的伙伴再击掌 · 可以合影'
  if(notes[main.id]===15)return '星冠伙伴 · 四颗心已集齐'
  return '最爱'+menus[profile()[1]]+' · 完成四项互动点亮星冠'
 }
 function reward(first,t){
  say(first?'找到三次 · 合影解锁极光相框':'用时 '+t.toFixed(1)+' 秒 · 你又找到我了！',5.6)
  launch(.69);lights.puff(v(0,.11,.12),1,43,0xffca8e,2.4)
 }
 return {taste,band,scene,camera,resize,enter,leave,syncMelody,step,pet,twist,look,feed,stocks,talent,collect,duet,tone,again,pick,message,reward,
  quality:q=>{fx.quality(q);chooseDetail(q)},flags:id=>notes[id]||0,
  get fine(){return main?.custom?main.custom.ready:!!main?.detail?.ready},
  get pendant(){return main?.custom?.entry||null},get on(){return !!main},get mode(){return mode},get id(){return main?.id??-1},
  get guestFine(){return guest?.custom?guest.custom.ready:!!guest?.detail?.ready},
  warm(){
   fx.warm()
   return scene
  },
  get guestId(){return guest?.id??null},get name(){return name()},get stars(){return stars},
  get age(){return age},get title(){return name()+(guest?' × '+title(guest.id):'')},
  get fav(){return main?profile()[1]:-1},get act(){return main?profile()[0]:''},
  get key(){return main?.id===15&&['show','encore'].includes(mode)?note:-1}}
}

