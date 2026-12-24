import * as T from 'three'
import {v,clamp,sin,cos,PI,smooth} from './world.js'
import {getProp,keyboardPose} from './concert-props.js'
import {prepareShaders,stagePortrait} from './upload.js'
import cues from './media/gestures.bin'
import songs from './stage/playlist.json'
import {tune} from './duet-score.js'

const $=id=>document.getElementById(id)
const axis=v(0,0,1),up=v(0,1,0),right=v(1,0,0),left=v(-1,0,0)
const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
let map
function preloadCues(){
 if(map)return
 if(typeof cues!=='string'){map=cues;return}
 fetch(cues,{priority:'low'}).then(r=>{
  if(!r.ok)throw Error()
  return r.arrayBuffer()
 }).then(buf=>{map=new Uint8Array(buf)}).catch(()=>{})
}
const loaded=new Map()
function staged(which,scene,camera){
 if(!loaded.has(which)){
  const ready=getProp(which).then(async root=>{
   prepareShaders(root,scene,camera)
   await stagePortrait(root)
   return root
  }).catch(e=>{loaded.delete(which);throw e})
  loaded.set(which,ready)
 }
 return loaded.get(which)
}

export function concert({scene,camera,say,playMode}){
 const selector=$('setList'),player=$('stageAudio'),play=$('playSong'),seek=$('songBar'),status=$('songTime')
 const panel=$('concertPanel'),mic=$('micSolo'),piano=$('grandSolo')
 for(const [i,{title}] of songs.entries())selector.add(new Option(title,i))
 let mode='',request=0,prop=null,elapsed=0,started=0,pausedByTab=false,source=-1,broken=false,waiting=false
 const current=()=>Number(selector.value)
 function cueUI(){
  const isPlaying=mode&&!player.paused&&!player.ended
  const p=!!mode
  if(play.dataset.paused!==String(!isPlaying)){
   play.setAttribute('aria-label',isPlaying?'暂停歌曲':'播放歌曲')
   play.title=isPlaying?'暂停歌曲':'播放歌曲'
   play.dataset.paused=String(!isPlaying)
  }
  const t=p?player.currentTime:0,end=songs[current()].duration
  const msg=broken?'点播放重试':waiting?'缓冲中':clock(t)+' / '+clock(end)
  if(status.textContent!==msg)status.textContent=msg
  seek.value=String(Math.round(1000*t/end));seek.setAttribute('aria-valuetext',msg)
  seek.disabled=!p||!Number.isFinite(player.duration)
  mic.setAttribute('aria-pressed',String(mode==='mic'))
  piano.setAttribute('aria-pressed',String(mode==='piano'))
  panel.classList.toggle('recital',p)
  panel.dataset.mode=mode
 }
 function quiet(active){window.dispatchEvent(new CustomEvent('noel-stage-song',{detail:active}))}
 function startSong(){
  const i=current()
  if(!mode)return
  broken=false;waiting=true;pausedByTab=false
  if(i!==source||player.error||!player.getAttribute('src')){
   const song=songs[i]
   source=i
   player.src='media/'+song.file+'?v='+song.sha256.slice(0,12)
  }
  player.volume=.87
  player.play().catch(e=>{
   if(i!==source||!mode||e.name==='AbortError')return
   broken=true;waiting=false
   say('点播放继续，也可以换一首歌',3)
   cueUI()
  })
  cueUI()
 }
 function nextSong(){selector.value=String((current()+1)%songs.length);if(!mode)playMode('mic');else startSong()}
 player.onplaying=()=>{waiting=broken=false;cueUI()}
 player.onwaiting=()=>{waiting=true;cueUI()}
 player.onerror=()=>{if(mode&&player.getAttribute('src')){waiting=false;broken=true;cueUI()}}
 player.onended=()=>{if(mode)nextSong()}
 player.onpause=()=>{waiting=false;cueUI()}
 player.ontimeupdate=player.onloadedmetadata=cueUI
 seek.oninput=()=>{if(mode&&Number.isFinite(player.duration)){player.currentTime=player.duration*Number(seek.value)/1000;cueUI()}}
 play.onclick=()=>{
  if(!mode){playMode('mic');return}
  if(!player.paused)player.pause()
  else startSong()
 }
 selector.onchange=()=>{if(!mode)playMode('mic');else startSong()}
 $('nextSong').onclick=nextSong
 mic.onclick=()=>playMode('mic')
 piano.onclick=()=>playMode('piano')
 function suspend(){
  if(mode&&!player.paused){pausedByTab=true;player.pause()}
 }
 function resume(){
  if(mode&&pausedByTab&&!document.hidden)startSong()
 }
 function warm(){
  preloadCues()
  if(!navigator.connection?.saveData&&!/2g/.test(navigator.connection?.effectiveType)){
   staged('mic',scene,camera).catch(()=>{})
  }
 }
 function clear(){
  request++;prop?.removeFromParent();prop=null
  panel.dataset.loaded=''
 }
 function choose(which){
  if(mode===which&&prop){if(player.paused)startSong();return}
  const opening=!mode
  clear()
  mode=which
  const token=request
  const part=which==='mic'?'银翼话筒':'紫晶钢琴'
  quiet(true)
  if(opening)startSong()
  preloadCues();cueUI()
  staged(which,scene,camera).then(item=>{
   if(request!==token)return
   prop=item;started=elapsed
   panel.dataset.loaded=which
   say(part+' · 拖动换个角度看',2.4)
  }).catch(()=>{
   if(request===token)say(part+'暂未载入 · 再点一次重试',4)
  })
 }
 function stop(){
  if(!mode)return
  clear()
  mode='';source=-1
  waiting=pausedByTab=broken=false
  player.pause()
  player.removeAttribute('src');player.load()
  quiet(false);cueUI()
 }
 function rhythm(){
  const t=player.currentTime,beat=Math.floor(t*4),song=songs[current()]
  const index=Math.floor(t*12),f=t*12-index
  if(source!==current()||!map||index>=song.frames||player.paused){
   return {beat,key:tune[beat%16],voice:player.paused?0:.24+.16*sin(elapsed*9),press:player.paused?0:1-t*4%1}
  }
  const indexA=song.offset+index
  const a=map[indexA],b=index+1<song.frames?map[indexA+1]:a
  const voice=((a>>3)*(1-f)+(b>>3)*f)/31
  const edge=clamp(voice-(map[Math.max(song.offset,indexA-1)]>>3)/31)
  return {beat,key:a&7,voice,press:clamp((1-t*4%1)*(.32+voice)+.83*edge)}
 }
 const itemAt=v(),dir=v(),mouth=v(),hand=v(),yaw=new T.Quaternion(),pivot=new T.Quaternion()
 function perform(actor,p,pose,dt,half,angle,tilt,manual,key){
  elapsed+=dt
  const reading=rhythm(),{voice,beat}=reading
  const t=elapsed,phase=smooth((elapsed-started)/.39),r=actor.root,bones=actor.rig.bones
  const inHand=mode==='mic',compact=innerHeight<520
  const stride=.53*sin(t*2.89)+.36*cos(t*3.67)+.11*sin(t*5.124)
  p.key=manual?key:reading.key
  p.press=manual?clamp(1-(1.12-manual)/.29):reading.press
  p.pitch=0;p.ear=.055*sin(t*5.6)+voice*.14
  p.blink=Math.max(p.blink,clamp((voice-.86)*6)*.84)
  if(inHand||!prop){
   p.x=.029*stride;p.y=(innerHeight<650?-.018:.029)+.016*cos(t*3.07)+voice*.018;p.z=0
   p.yaw=-.23+.144*sin(t*1.57);p.roll=.071*stride
   p.turn=.16*cos(t*1.57)+.09;p.lean=.047*cos(t*2.96)
   p.nod=.031*sin(t*6.5)-.107*voice;p.lift=.16+.25*voice
   p.arms=.11+.21*(1+stride)+.36*voice;p.kick=.14*stride
   pose(actor,p,Math.min(compact?.67:innerHeight<650?.872:1.015,.66/actor.h,half*2.41),angle,tilt)
   if(prop){
    if(prop.parent!==r)r.add(prop)
    // Follow the sewn paw in character space. The grille aims at the mouth,
    // which moves with the head independently of the shoulder and camera.
    const arm=bones[3],head=bones[1],paint=actor.doll.children[0]
    arm.quaternion.setFromUnitVectors(right,dir.set(-.125,.156+.226*voice+.05*stride,1).normalize())
    hand.set(.026,0,.006).applyQuaternion(arm.quaternion).add(arm.position)
    hand.multiply(paint.scale).add(paint.position)
    mouth.copy(actor.mouth).sub(paint.position).divide(paint.scale).sub(head.position)
    mouth.applyQuaternion(head.quaternion).add(head.position).multiply(paint.scale).add(paint.position)
    mouth.x+=.021;mouth.z+=.058;mouth.y+=.006+.01*voice
    dir.copy(mouth).sub(hand).normalize()
    const sc=1.142*(.02+.98*phase)
    prop.quaternion.setFromUnitVectors(up,dir)
    prop.position.copy(hand).addScaledVector(dir,-.11*sc)
    prop.scale.setScalar(sc)
    actor.detail?.pose()
   }
  }else{
   if(prop.parent!==scene)scene.add(prop)
   const k=Math.min(1.16,half/.539)*(compact?.856:1),size=.735*k
   const a=1.29+.063*sin(t*.93)+angle
   yaw.setFromAxisAngle(up,a)
   pivot.setFromAxisAngle(right,.186+tilt).multiply(yaw)
   p.x=p.z=0;p.y=.05;p.yaw=0;p.roll=.022*stride
   p.turn=-.18+.12*sin(t*1.943)+.018*(p.key-4)
   p.nod=.12+.09*p.press+.058*sin(t*5.492);p.lean=.021*stride
   p.arms=p.lift=p.kick=0
   pose(actor,p,size)
   const y=compact?.113:.063
   r.position.set(0,.005*k,-.296*k).applyQuaternion(pivot);r.position.y+=y
   r.quaternion.copy(pivot).multiply(yaw.setFromAxisAngle(axis,p.roll))
   const spread=.028+.08*stride
   for(let i=0;i<2;i++){
    const arm=bones[2+i],s=i?1:-1
    const reach=i?p.press:.86*clamp(1-player.currentTime*4%1)
    dir.set(-s*(.36+spread)+.042*(p.key-3.5),-.197-.154*reach,1).normalize()
    arm.quaternion.setFromUnitVectors(i?right:left,dir)
   }
   actor.detail?.pose()
   itemAt.set(0,-.235*k,-.192*k).applyQuaternion(pivot)
   itemAt.y+=y-.096*(1-phase)
   prop.position.copy(itemAt)
   prop.quaternion.copy(pivot).multiply(yaw.setFromAxisAngle(up,PI))
   prop.scale.setScalar(.307*k*(.81+.19*phase))
   keyboardPose(prop,p.key,p.press,beat)
  }
  return p.key
 }
 cueUI()
 return {warm,choose,stop,perform,resume,suspend,get mode(){return mode}}
}
