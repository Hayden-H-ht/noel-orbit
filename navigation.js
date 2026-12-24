import {camera,v,clamp} from './world.js'
import {fixtures} from './cabin.js'
import {tree} from './holiday.js'

const $=id=>document.getElementById(id)
const addresses={
 socks:[[-1.23,1.53,2.075],[-3.615,1.714,2.077],'左舷有四只袜子 · 进度可以接着攒'],
 globe:[[1.714,1.53,-2.702],[3.37,1.632,-2.131],'点水晶球摇雪，再点一次看极光'],
 sky:[[0,1.53,-1.75],[0,5.34,-18],'前窗 · 点击屏幕召唤流星雨'],
 bed:[[-2.426,2.341,-.576],[-2.45,1.041,-1.815],'已经坐到床上 · 走到边缘就能下床'],
 tree:[[-.112,1.53,.716],[2.214,1.57,-1.05],'摇一摇，猜猜这次会落下什么？']
}
export function logbook({game,notify,prepare,fly,allowed,restore,track,paused}){
 const paper=$('cabinNote'),movie=$('christmasFilm'),clip=$('santaClip'),go=$('noteGo')
 let destination=null,watching=false
 const pause=()=>{
  if(allowed())prepare()
  else return false
  return true
 }
 function read(left){
  if(!pause())return
  $('noteFrom').textContent=left?'左舷 · 圣诞邮局':'右舷 · 星象台'
  $('noteText').textContent=left?'如果点五次袜子，会发生什么呢？':'今晚，向水晶球许个愿吧。'
  $('noteAnswer').textContent=left?'四只袜子替你一起数。第五次，有位穿红衣服的客人会来。第一次点他，看看他捎来的短片。再点几次，北极光、初雪和礼物也会来。':'点一下，雪花会围着小木屋打转。再点一下，去前窗看看北极光。敲一敲旁边的风铃，流星会从星海深处赶来。'
  go.textContent=left?'去翻圣诞袜':'去摇水晶球'
  destination=left?'socks':'globe'
  paper.showModal()
 }
 function movieNight(){
  if(!pause())return
  watching=!track.paused;track.pause()
  movie.showModal()
  $('clipState').textContent='正在打开圣诞短片…'
  if(!clip.getAttribute('src'))clip.src='media/santa.mp4'
  else clip.currentTime=0
  clip.play().catch(e=>{if(movie.open)$('clipState').textContent='点画面上的播放键继续'})
 }
 clip.onplaying=()=>{$('clipState').textContent=''}
 clip.onerror=()=>{$('clipState').textContent='影片暂未载入，可重试或在抖音打开原作。'}
 $('filmClose').onclick=()=>movie.close()
 $('noteClose').onclick=()=>paper.close()
 $('playAgain').onclick=()=>{if(clip.error)clip.load();clip.currentTime=0;clip.play().catch(()=>{})}
 movie.onclose=()=>{
  clip.pause()
  if(watching&&!paused()&&!document.hidden)track.play().catch(()=>{})
  watching=false;restore()
 }
 go.onclick=()=>{paper.close();navigate(destination)}
 paper.onclose=restore
 function navigate(name){
  if(name==='santaReady'){
   if(!game.held&&!game.hands.on&&allowed()){
    $('meetSanta').hidden=false
   }
   return
  }
  if(!allowed())return
  if(name==='screen')return movieNight()
  if(name==='leftNote'||name==='rightNote')return read(name==='leftNote')
  if(name==='santa'){
   const gift=game.active.find(b=>b.type==='santa')
   if(!gift){$('meetSanta').hidden=true;return navigate('socks')}
   prepare();gift.o.userData.hot.fn()
   return
  }
  if(name==='concert'){prepare();game.recital();return}
  const state=addresses[name]
  if(!state)return
  prepare()
  const [position,goal,message]=state
  fly(v(...position),v(...goal),name==='globe'?(camera.aspect<.7?1.05:1.25):name==='socks'?(camera.aspect>=1?1.28:.93):1)
  notify(message,null,name==='socks'||name==='globe')
 }
 $('meetSanta').onclick=()=>navigate('santa')
 window.addEventListener('noel-destination',e=>navigate(e.detail))
 for(const el of document.querySelectorAll('[data-visit]'))el.onclick=()=>{
  $('help').close()
  if(allowed())navigate(el.dataset.visit)
  else notify('先结束漫游或回到船舱再试')
 }
 return {navigate,get open(){return paper.open||movie.open}}
}
