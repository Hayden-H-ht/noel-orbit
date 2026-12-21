import {referenceBook} from './reference-book.js'
import {blueCap,blueFlower,changeOutfit} from './outfit.js'
import {stage,rates,GIFT_POOL,DRAWER_POOL,remainingLabel} from './collection.js'
import {drawBadges} from './friend-ui.js'
import {hiddenId,firstWind} from './wind.js'
import {crew,shortLabels} from './figures.js'
import sheet from './crew.webp'
import {clamp} from './world.js'
import {POP_MART_CATALOG,cardData,popRate} from './popmart.js'
import {showCard} from './card-library.js'
const $=s=>document.getElementById(s)
export function collectionUI(game,notify,chime){
 referenceBook(shortLabels,$('sources'))
 const replay=$('replay'),dress=$('outfit')
 dress.onclick=()=>{
  if((selected!==15&&selected!==0)||!game.album.seen.has(selected))return
  changeOutfit(selected);select(selected)
  if(selected===0)game.friend.syncMelody()
  if(game.buddyId===selected){game.partner(-1);game.partner(selected)}
  chime('music')
 }
 const modal=$('album'),screen=$('model'),grid=$('grid'),seen=game.album.seen
 const wind=$('seriesWind'),classic=$('seriesClassic'),pop=$('seriesPop'),popSeen=game.popAlbum.seen
 let popMode=false
 let frame=0,selected=0,start=null,angle=-.27,tilt=-.05,idle=0,viewer,previous=0
 const tiles=crew.map(([name],i)=>{
 let tile=document.createElement('button'),icon=document.createElement('i'),label=document.createElement('span')
 icon.style.backgroundImage='url('+sheet+')';icon.style.backgroundPosition=(i%4*100/3)+'% '+Math.floor(i/4)*100/5+'%'
 const odds=document.createElement('small');odds.textContent=rates[i]+'%';tile.append(icon,odds,label);tile.onclick=()=>select(i);grid.append(tile);return tile
 })
 function select(i){
 popMode=false;pop?.setAttribute('aria-pressed','false');screen.classList.remove('popCatalog');$('take').hidden=$('meet').hidden=$('replay').hidden=false
 selected=i;angle=-.26;tilt=-.05;idle=performance.now()+1800
 const rare=hiddenId(i)&&!seen.has(i),owned=seen.has(i)
 const isWind=i>=firstWind
 const windMissing=crew.slice(firstWind).filter((_,j)=>!seen.has(firstWind+j)).length
 wind.textContent='风止之处 · '+remainingLabel(windMissing,'')
 classic.textContent='星愿小队 · '+remainingLabel(game.album.remaining-windMissing,'')
 wind.setAttribute('aria-pressed',String(isWind))
 classic.setAttribute('aria-pressed',String(!isWind))
 grid.classList.toggle('wind',isWind)
 $('poolNote').textContent=isWind?'仅从床边柜最下层的 6 个盲盒抽取 · 隐藏款 1/72':'仅从舱内 13 个礼盒抽取 · 每盒独立，可能重复'
 $('poolNote').title='每盒独立抽取，概率百分比为近似值。补充礼盒会收起散落物并补满两种盒子，保留图鉴和收集数量。'
 for(let [j,tile] of tiles.entries()){
 tile.hidden=(j>=firstWind)!==isWind
 tile.classList.toggle('selected',i===j)
 tile.classList.toggle('locked',!seen.has(j))
 tile.classList.toggle('secret',hiddenId(j)&&!seen.has(j))
 tile.lastChild.textContent=hiddenId(j)&&!seen.has(j)?'隐藏款':(shortLabels[j]||crew[j][0])
 const full=hiddenId(j)&&!seen.has(j)?'隐藏款':crew[j][0]
 tile.setAttribute('aria-label',full+' · '+rates[j]+'%')
 tile.title=full+(j>=firstWind?' · 最下层抽屉盲盒':' · 舱内礼盒')+' · 每盒概率 '+rates[j]+'% · 已收集 '+game.album.counts[j]+' 个'
 }
 $('progress').textContent=(game.album.remaining+game.popAlbum.remaining)?'图鉴还差 '+(game.album.remaining+game.popAlbum.remaining)+' 款':'图鉴已集齐'
 $('dollname').textContent=rare?'隐藏款':(hiddenId(i)?'隐藏 · ':'')+crew[i][0]
 $('dollname').dataset.long=String(!rare&&crew[i][0].length>11)
 $('number').textContent='NO. '+String(i+1-(isWind?firstWind:0)).padStart(2,'0')+'   /   '+rates[i]+'% · '+(owned?'已得 × '+game.album.counts[i]:'待收集')
 $('take').disabled=!owned
 $('meet').hidden=!owned||!$('rescue').hidden
 $('bookHearts').hidden=!owned
 if(owned)drawBadges($('bookHearts'),game.friend.flags(i))
 $('take').textContent=!owned?(isWind?'拆抽屉盲盒解锁':'拆舱内礼盒解锁'):game.buddyId===i?'让它回舱休息':'带它一起探索'
 dress.hidden=(i!==15&&i!==0)||!owned
 dress.textContent=i===0?(blueFlower()?'换蝴蝶结垂耳':'换蓝花折耳'):(blueCap()?'换米帽黑衣':'换蓝帽棕衣')
 dress.title=i===0?'两种造型共用 01 号图鉴和收集数':'两种服装共用胖宝图鉴和收集数'
 replay.hidden=isWind||!owned
 screen.classList.toggle('secret',rare)
 viewer.display(i)
 }
 function selectPop(){
  popMode=true;wind.setAttribute('aria-pressed','false');classic.setAttribute('aria-pressed','false');pop?.setAttribute('aria-pressed','true');grid.classList.remove('wind');screen.classList.add('popCatalog');tiles.forEach(t=>t.hidden=true)
  $('poolNote').textContent='舱内七组实体盲盒 · 点击款式查看重绘介绍卡 · 隐藏款按系列官方规则抽取';$('progress').textContent=game.popAlbum.remaining?'图鉴还差 '+(game.album.remaining+game.popAlbum.remaining)+' 款':'图鉴已集齐';$('take').hidden=$('meet').hidden=$('replay').hidden=$('outfit').hidden=true
  grid.querySelectorAll('.popTile').forEach(x=>x.remove())
  for(const [index,entry] of POP_MART_CATALOG.entries()){
   const t=document.createElement('button');t.className='popTile';const rare=entry.type===2,owned=popSeen.has(entry.id);t.innerHTML='<i></i><small>'+entry.id+' · '+(rare?'隐藏款':'常规')+' · '+popRate(entry)+'</small><span>'+(rare&&!owned?'隐藏款':entry.cn)+'</span>';t.classList.toggle('locked',!owned);t.classList.toggle('secret',rare&&!owned);t.title=entry.series+' · 爆率 '+popRate(entry)+' · '+(owned?'已得 × '+game.popAlbum.counts[index]:'待收集');t.onclick=()=>showCard(cardData(entry));grid.append(t)
  }
  $('dollname').textContent='POP MART · 七系列实体盲盒';$('dollname').dataset.long='false';$('number').textContent='53 款 · 7 个系列 · 盒内含内袋与介绍卡';viewer?.stop()
 }
 function switchSeries(s){
 game.album.choose(s)
 const inPool=id=>id>=0&&Number(id>=firstWind)===s
 const id=[game.album.last,game.buddyId,...[...seen].reverse()].find(inPool)
 select(id??(s?firstWind+2:0))
 }
 wind.onclick=()=>switchSeries(DRAWER_POOL)
 classic.onclick=()=>switchSeries(GIFT_POOL)
 pop&&(pop.onclick=selectPop)
 function paint(t){
 if(!modal.open)return
 if(!start&&t>idle)angle+=Math.min(.06,(t-previous)*.00042)
 previous=t;if(!popMode)viewer.render(angle,tilt);if(!replay.hidden)replay.textContent=viewer.showing?'结束重播':'重播开盒';frame=requestAnimationFrame(paint)
 }
 replay.onclick=()=>{
  if(!seen.has(selected)||selected>=firstWind)return
  if(viewer.showing){viewer.stop();return}
  angle=-.18;tilt=-.032;idle=performance.now()+4000
  viewer.play()
  chime(selected===15?'music':selected===11?'dream':'gift')
 }
 // Dialog close is queued. A rapid reopen can already have installed a new model.
 modal.addEventListener('close',()=>{
  if(modal.open)return
  cancelAnimationFrame(frame);viewer?.release();start=null
 })
 screen.onpointerdown=e=>{start=[e.clientX,e.clientY,angle,tilt];screen.setPointerCapture(e.pointerId)}
 screen.onpointermove=e=>{if(start){angle=start[2]+(e.clientX-start[0])*.018;tilt=clamp(start[3]+(e.clientY-start[1])*.013,-1.1,1.1)}}
 screen.onpointerup=screen.onpointercancel=()=>{start=null;idle=performance.now()+2600}
 $('take').onclick=()=>{
 game.partner(selected===game.buddyId?-1:selected)
 notify(game.buddyId<0?'伙伴已回舱':crew[selected][0]+' 正在陪你探索')
 modal.close()
 }
 $('meet').onclick=()=>{
 if(!seen.has(selected)||!$('rescue').hidden)return
 if(game.recall(selected))modal.close()
 }
 $('refill').onclick=()=>{game.refill();modal.close();notify('礼盒已补满，抽屉内有 6 个盲盒 · '+remainingLabel(game.album.remaining))}
 $('dismiss').onclick=()=>modal.close()
 return ()=>{
 if(modal.open)return
 viewer??=stage(screen)
 switchSeries(game.album.series)
 cancelAnimationFrame(frame);start=null;modal.showModal();frame=requestAnimationFrame(paint)
 }
}
