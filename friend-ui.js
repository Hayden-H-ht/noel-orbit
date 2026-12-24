import {sweets} from './pantry.js'
import {menus} from './duet-score.js'
import {photoBooth} from './postcard.js'

const $=s=>document.getElementById(s)
const glyphs=[
 '<path d="M6.5 11.5v-6a1.4 1.4 0 0 1 2.8 0v5-7a1.4 1.4 0 0 1 2.8 0v7-6a1.4 1.4 0 0 1 2.8 0v6-4a1.4 1.4 0 0 1 2.8 0v6l1.5-1.7c1.8-2 3.7-.4 2.5 1.5L18 18c-1.3 2.7-3.3 3.6-6 3.6-3 0-5-1-6.3-4L3 12a1.6 1.6 0 0 1 2.8-1.5l.7 1z"/>',
 '<g transform="rotate(-37 12 12)"><rect x="6" y="6" width="12" height="12" rx="5"/><path d="M6 10L1.5 7.4v9.2L6 14m12 0 4.5 2.6V7.4L18 10M9 7l3 10m1-10 3 9"/></g>',
 '<path d="M12 2l3 6.5 7 1-5 5 1.1 7-6.1-3.4-6.1 3.4 1.1-7-5-5 7-1z"/>',
 '<circle cx="8.5" cy="8" r="3.6"/><path d="M2 20a6.5 6.5 0 0 1 13 0M15.2 5a3.5 3.5 0 0 1 .5 6.75M17 14a6 6 0 0 1 5 6"/>',
 '<path d="M3.5 6.6H7l1.6-3h6.8l1.6 3h3.5c1 0 1.5.6 1.5 1.7v10.4c0 1.2-.5 1.8-1.5 1.8h-17C2.5 20.5 2 20 2 19V8.4c0-1.3.5-1.8 1.5-1.8Z"/><circle cx="12" cy="13" r="4"/>',
 '<path d="M12 3v13m-5-5 5 5 5-5M3 16v3.5c0 1 .5 1.5 1.5 1.5h15c1 0 1.5-.5 1.5-1.5V16"/>',
 '<circle cx="10.3" cy="10.3" r="7.4"/><path d="m15.8 16 5.7 5.7M10.3 6.4l.8 3.1 3.1.8-3.1.8-.8 3.1-.8-3.1-3.1-.8 3.1-.8Z"/>'
]
function svg(i){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+glyphs[i]+'</svg>'}
export const badges=['摸摸头','喂最爱口味','点齐三颗星','双人合演']
export function drawBadges(el,flags){
 el.innerHTML=badges.map((title,i)=>'<i title="'+title+'" class="'+((flags&(1<<i))?'lit':'')+'"><svg viewBox="0 0 20 18"><path d="M10 16.8C-5 7 2-3 10 3.9 18-3 25 7 10 16.8Z"/></svg></i>').join('')
 el.setAttribute('aria-label',badges.map((s,i)=>s+(flags&(1<<i)?'已完成':'未完成')).join('，'))
}
function candyIcon({shape,color}){
 const fill='#'+color.toString(16).padStart(6,'0')
 const shell='<circle cx="12" cy="12" r="9"/>',chip='<circle cx="7" cy="11" r="1.6"/><circle cx="12" cy="7" r="1.5"/><circle cx="15" cy="14" r="2"/><circle cx="10" cy="17" r="1.5"/>'
 const art={
  twist:'<path d="M6 10 1 6v12l5-4m12 0 5 4V6l-5 4"/><circle cx="12" cy="12" r="7"/><path d="m10 6 4 12m-1-12 4 10" fill="none" stroke="ivory" stroke-width="1.5"/>',
  chip:shell+'<g fill="#59231d" stroke="none">'+chip+'</g>',
  jam:'<circle cx="12" cy="12" r="9" fill="#fbc276"/><path d="M12 18 7 12Q4 6 12 8Q20 6 17 12Z"/>',
  macaron:'<rect width="20" height="13" x="2" y="5" rx="6"/><path d="M2 12h20" fill="none" stroke="#fff3c9" stroke-width="3"/>',
  donut:'<path fill-rule="evenodd" d="M2 12a10 10 0 1 1 20 0 10 10 0 1 1-20 0m6 0a4 4 0 1 0 8 0 4 4 0 1 0-8 0"/><path d="m6 10 1 2m2-6 3-1m6 6 1 2m-9 5 3 1" fill="none" stroke="ivory" stroke-width="1.5"/>',
  wafer:'<rect width="20" height="11" x="2" y="6" rx="2"/><path d="M2 10h20M2 14h20" fill="none" stroke="ivory" stroke-width="1.5"/>',
  pretzel:'<path d="M6 17 15 6C22 0 26 15 15 19Q12 21 9 19C-2 15 2 0 9 6L18 17" fill="none" stroke="#e58a35" stroke-width="3" stroke-linecap="round"/><path d="m5 8 1 1m12-2 1 1m-8 11h2" stroke="ivory" stroke-width="1.5"/>',
  croissant:'<path d="M2 19Q0 5 12 4Q24 5 22 19L17 14Q12 11 7 14Z"/><path d="m5 9 2 5m1-9 2 8m6-8-2 8m5-4-2 5" fill="none" stroke="#ffe6a7" stroke-width="1.5"/>',
  grape:'<circle cx="12" cy="16" r="5"/><circle cx="7" cy="10" r="5"/><circle cx="17" cy="10" r="5"/><ellipse cx="16" cy="4" rx="5" ry="2" fill="#9cce58"/>',
  orange:shell+'<path d="M3 12h18M12 3v18M6 6l12 12M6 18 18 6" stroke="#fff2c2"/>',
  berry:shell+'<g fill="#ffacbc" stroke="none">'+chip+'</g>',
  nut:shell+'<circle cx="13" cy="9" r="4" fill="#f3b66b"/>',
  almond:shell+'<ellipse cx="12" cy="12" rx="4" ry="7" fill="#ffdea4"/>'
 }
 const drizzle='<rect width="17" height="17" x="3.5" y="3.5" rx="4"/><path d="M4 10l9-6M5 15l13-9M10 20l10-8" stroke="'+(shape==='white'?'#ae623a':'#ffdda3')+'" fill="none" stroke-width="1.7"/>'
 return '<svg aria-hidden="true" viewBox="0 0 24 24"><g transform="rotate(-23 12 12)" stroke="#ffe2aa" stroke-width=".65" fill="'+fill+'">'+(art[shape]||drizzle)+'</g></svg>'
}
const labels=['摸摸','喂食','绝活','合演','合影','轻放','捉迷藏']
export function friendUI({game,renderer,play,release,aiming,unavailable}){
 const stage=game.friend,rail=$('pal'),snacks=$('snacks'),piano=$('keyboard'),call=$('callPet'),lead=$('palName')
 const booth=photoBooth(renderer,release,play)
 const hunt=game.hunt,search=$('searchGame'),clue=$('clue')
 $('callOut').onclick=()=>hunt.ping()
 $('backPet').onclick=()=>game.recall()
 let pending=false,menu=false,was=-1,lastFlags=-1,lastHint='',lastWho='',lastStock='',lastMode='',lastNote=-1
 function menuOpen(x){
  menu=x&&stage.on
  snacks.hidden=!menu
  $('snackBtn').classList.toggle('active',menu)
  $('snackBtn').setAttribute('aria-expanded',String(menu))
  if(menu){snacks.scrollTop=0;lastStock='';refresh()}
 }
 function action(i,keyboard=false){
  if(!stage.on||unavailable())return
  if(i===1&&!keyboard){
   if(aiming())release()
   menuOpen(!menu);return
  }
  menuOpen(false)
  if(i===0)stage.pet()
  if(i===1)stage.feed()
  if(i===2)stage.talent()
  if(i===3)stage.duet()
  if(i===4){pending=true;return}
  if(i===5)game.toss(true)
  if(i===6)game.hide()
  refresh()
 }
 const controls=labels.map((text,i)=>{
  const b=document.createElement('button')
  b.id=['petBtn','snackBtn','actBtn','joinBtn','photoBtn','layBtn','hideBtn'][i]
  b.innerHTML=svg(i)+'<span>'+text+'</span><kbd>'+(i+1)+'</kbd>'
  b.title=['轻轻摸摸头','从抽屉拿零食 · 按 2 直接喂最爱','表演绝活，点亮三颗星','邀请图鉴伙伴或床头熊','拍下现在的画面','把玩偶轻轻放回舱里','在生活舱找到我三次 · 解锁极光相框'][i]
  b.onclick=()=>action(i)
  $('palActions').append(b)
  return b
 })
 const choices=menus.map((name,i)=>{
  const b=document.createElement('button');b.className='treat'
  b.innerHTML=candyIcon(sweets[i])+'<span>'+name+'</span><em></em>'
  b.onclick=()=>{if(stage.feed(i))menuOpen(false);refresh()}
  snacks.append(b);return b
 })
 const keys=Array.from({length:8},(_,i)=>{
  const b=document.createElement('button')
  b.textContent=['Do','Re','Mi','Fa','Sol','La','Si','Do′'][i]
  if([0,1,3,4,5].includes(i))b.classList.add('sharp')
  b.onpointerdown=e=>{if(e.button===0){e.preventDefault();stage.tone(i)}}
  b.onclick=e=>{if(!e.detail)stage.tone(i)}
  piano.append(b);return b
 })
 call.onclick=()=>{if(!unavailable())game.recall()}
 let panelState='',palState=''
 const rejoin=$('palReturn'),detailLabel=$('palDetail')
 function hide(el,value){if(el.hidden!==value)el.hidden=value}
 function refresh(){
  const blocked=unavailable(),active=stage.on&&!blocked
  hide(rejoin,!active||!game.hands.playing)
  hide(detailLabel,!active)
  const pair=stage.guestId!=null&&stage.guestId>=0
  const detail=stage.fine?(pair?(stage.guestFine?'250 万面 × 2':'250 万面 · 伙伴载入中'):'250 万面'):game.hands.quality||'高清载入中'
  if(active&&detailLabel.textContent!==detail)detailLabel.textContent=detail
  hide(search,!hunt.body||blocked)
  document.body.classList.toggle('seeking',!search.hidden)
  if(!search.hidden){
   const msg=hunt.message(),label=hunt.label+'　'+hunt.progress+'/3'
   if(clue.textContent!==msg)clue.textContent=msg
   if($('seekName').textContent!==label)$('seekName').textContent=label
   $('callOut').classList.toggle('on',hunt.helped)
   $('seekName').classList.toggle('near',!!hunt.close)
  }
  hide(call,!!hunt.body||active||blocked||!!game.held||(!game.album.seen.size&&!game.popAlbum.seen.size))
  hide(rail,!active)
  const hidden=!active||stage.id!==15||menu||stage.guestId!=null||stage.taste.active
  if(panelState!==hidden){$('concertPanel').hidden=hidden;panelState=hidden}
  const invited=!!game.held?.invited
  if(palState!==invited){
   controls[6].hidden=invited
   $('palActions').classList.toggle('invited',invited);palState=invited
  }
  document.body.classList.toggle('playing',active)
  document.body.classList.toggle('holding',!!game.held)
  if(!active){if(menu)menuOpen(false);was=-1;pending=false;return}
  const id=stage.id,mode=stage.mode,playing=mode==='show'||mode==='encore'
  const changed=was!==id
  if(changed){
   menuOpen(false)
   controls[2].title='表演'+stage.act+' · 点三颗星返场'
   $('treatHint').textContent='来自抽屉 · 最爱'+menus[stage.fav]
   lastStock='';was=id
  }
  const flags=stage.flags(id)
  if(changed||flags!==lastFlags){
   lastFlags=flags;drawBadges($('palHearts'),flags)
   controls.forEach((b,i)=>b.classList.toggle('done',i<4&&(flags&(1<<i))!==0))
  }
  if(lastWho!==stage.title){lastWho=stage.title;lead.textContent=lastWho}
  const hint=stage.message()+(mode==='show'?'　Z / X / C':'')
  if(lastHint!==hint){lastHint=hint;$('palHint').textContent=hint}
  if(changed||lastMode!==mode){
   controls[2].querySelector('span').textContent=playing?'收起':stage.act
   controls[2].classList.toggle('active',playing)
   controls[3].classList.toggle('active',mode==='duet')
   controls[3].querySelector('span').textContent=mode==='duet'?'单人':'合演'
   lastMode=mode
  }
  const dim=id!==15||!playing||menu||stage.band.mode==='mic'
  if(piano.hidden!==dim)piano.hidden=dim
  if(!piano.hidden&&lastNote!==stage.key){
   lastNote=stage.key
   keys.forEach((k,i)=>k.classList.toggle('pressed',lastNote===i))
  }
  if(menu){
   const stock=stage.stocks(),tag=stock.join(',')
   if(lastStock!==tag){
    lastStock=tag
    choices.forEach((b,i)=>{
     b.disabled=!stock[i]
     b.setAttribute('aria-label',menus[i]+'，剩余'+stock[i]+'份'+(stage.fav===i?'，最爱':''))
     b.classList.toggle('top',stage.fav===i)
     b.querySelector('em').textContent='×'+stock[i]
    })
    $('treatHint').textContent=!stock.some(Boolean)?'吃完了 · 点图鉴里的「补充礼盒」':
     !stock[stage.fav]?'最爱的'+menus[stage.fav]+'吃完了 · 试试其他口味':'来自抽屉 · 最爱'+menus[stage.fav]
   }
  }
  if(pending){pending=false;booth.take(stage.title,hunt.score>0)}
 }
 function key(code){
  if(unavailable())return false
  if(code==='KeyV'){if(!stage.on)game.recall();return true}
  if(hunt.body&&code==='Digit7'){hunt.ping();return true}
  if(!stage.on)return false
  if(code==='Escape'&&menu){menuOpen(false);return true}
  if(/^Digit[1-7]$/.test(code)){action(Number(code.at(-1))-1,true);return true}
  const star=['KeyZ','KeyX','KeyC'].indexOf(code)
  if(star>=0&&stage.mode==='show'){stage.collect(star);return true}
  if(code==='KeyY'&&stage.guestId!=null){stage.again();return true}
  return false
 }
 return {key,refresh,get photoPending(){return pending},dismiss(){if(menu){menuOpen(false);return true}return false}}
}

