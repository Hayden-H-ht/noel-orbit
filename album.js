import {referenceBook} from './reference-book.js'
import {blueCap,blueFlower,changeOutfit} from './outfit.js'
import {stage,rates,GIFT_POOL,DRAWER_POOL,remainingLabel} from './collection.js'
import {drawBadges} from './friend-ui.js'
import {firstPendant,friendId,pendantAct} from './pop-acts.js'
import {hiddenId,firstWind} from './wind.js'
import {crew,shortLabels,prepareFigure,prepareChange,figureReady} from './figures.js'
import sheet from './crew.webp'
import {clamp} from './world.js'
import {POP_MART_CATALOG,POP_MART_SERIES,cardData,popRate,portrait,thumbnail,boxPicture} from './popmart.js'
import {showCard} from './card-library.js'
const $=s=>document.getElementById(s)
export function collectionUI(game,notify,chime){
 referenceBook(shortLabels,$('sources'))
 const replay=$('replay'),dress=$('outfit')
 let selection=0
 dress.onclick=async()=>{
  if(dress.disabled)return
  if((selected!==15&&selected!==0)||!game.album.seen.has(selected))return
  const seq=selection
  dress.disabled=true
  try{await prepareChange(selected)}catch{
   if(seq===selection){dress.disabled=false;notify('换装暂未载入，请再点一次')}
   return
  }
  if(seq!==selection||!modal.open)return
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
 const seq=++selection
 popMode=false;pop?.setAttribute('aria-pressed','false')
 modal.classList.remove('popMode');screen.hidden=false;popShelf.hidden=cover.hidden=$('popActions').hidden=true
 grid.classList.remove('popCatalog');grid.querySelectorAll('.popTile').forEach(x=>x.remove())
 $('take').hidden=$('meet').hidden=$('replay').hidden=false
 selected=i;angle=-.26;tilt=-.05;idle=performance.now()+1800
 const rare=hiddenId(i)&&!seen.has(i),owned=seen.has(i)
 const isWind=i>=firstWind
 const windMissing=crew.slice(firstWind).filter((_,j)=>!seen.has(firstWind+j)).length
 wind.textContent='风止之处 · '+remainingLabel(windMissing,'')
 classic.textContent='星愿小队 · '+remainingLabel(game.album.remaining-windMissing,'')
 wind.setAttribute('aria-pressed',String(isWind))
 classic.setAttribute('aria-pressed',String(!isWind))
 grid.classList.toggle('wind',isWind)
 $('poolNote').textContent=isWind?'树下的 6 个风止之处盲盒 · 隐藏款 1/72':'仅从舱内 13 个礼盒抽取 · 每盒独立，可能重复'
 $('poolNote').title='每盒独立抽取，概率百分比为近似值。补充礼盒会收起散落物并补满所有盒子，保留图鉴和收集数量。'
 for(let [j,tile] of tiles.entries()){
 tile.hidden=(j>=firstWind)!==isWind
 tile.classList.toggle('selected',i===j)
 tile.classList.toggle('locked',!seen.has(j))
 tile.classList.toggle('secret',hiddenId(j)&&!seen.has(j))
 tile.lastChild.textContent=hiddenId(j)&&!seen.has(j)?'隐藏款':(shortLabels[j]||crew[j][0])
 const full=hiddenId(j)&&!seen.has(j)?'隐藏款':crew[j][0]
 tile.setAttribute('aria-label',full+' · '+rates[j]+'%')
 tile.title=full+(j>=firstWind?' · 树下米白盲盒':' · 舱内礼盒')+' · 每盒概率 '+rates[j]+'% · 已收集 '+game.album.counts[j]+' 个'
 }
 $('progress').textContent=(game.album.remaining+game.popAlbum.remaining)?'图鉴还差 '+(game.album.remaining+game.popAlbum.remaining)+' 款':'图鉴已集齐'
 $('dollname').textContent=rare?'隐藏款':(hiddenId(i)?'隐藏 · ':'')+crew[i][0]
 $('dollname').dataset.long=String(!rare&&crew[i][0].length>11)
 $('number').textContent='NO. '+String(i+1-(isWind?firstWind:0)).padStart(2,'0')+'   /   '+rates[i]+'% · '+(owned?'已得 × '+game.album.counts[i]:'待收集')
 $('take').disabled=!$('rescue').hidden
 $('meet').hidden=!owned||!$('rescue').hidden
 $('bookHearts').hidden=!owned
 if(owned)drawBadges($('bookHearts'),game.friend.flags(i))
 $('take').textContent=!owned?(isWind?'找风止之处盲盒':'找星愿礼盒'):game.buddyId===i?'让它回舱休息':'带它一起探索'
 dress.hidden=(i!==15&&i!==0)||!owned
 dress.textContent=i===0?(blueFlower()?'换蝴蝶结垂耳':'换蓝花折耳'):(blueCap()?'换米帽黑衣':'换蓝帽棕衣')
 dress.title=i===0?'两种造型共用 01 号图鉴和收集数':'两种服装共用胖宝图鉴和收集数'
 replay.hidden=isWind||!owned
 screen.classList.toggle('secret',rare)
 const display=()=>{
  if(seq!==selection)return
  screen.style.visibility=''
  dress.disabled=replay.disabled=false
  viewer.display(i)
 }
 if(figureReady(i))display()
 else{
  viewer.release()
  screen.style.visibility='hidden'
  dress.disabled=replay.disabled=true
  const value=$('number').textContent
  $('number').textContent='正在请出伙伴…'
  prepareFigure(i).then(()=>{
   if(seq===selection){$('number').textContent=value;display()}
  },()=>{
   if(seq===selection)$('number').textContent='点选这款后重试'
  })
 }
 }
 const popShelf=$('popSeriesShelf'),cover=$('popCover')
 const groups=POP_MART_SERIES.map((s,i)=>{
  const button=document.createElement('button')
  button.type='button';button.title=s.name
  button.textContent=['皮克斯','心愿达成','星星人农场','ZSIGA','心动特调','秘密话剧社','度假系列'][i]
  button.onclick=()=>selectPop(i)
  popShelf.append(button);return button
 })
 let currentGroup=0,selectedPendant=null
 function selectPop(index=currentGroup,chosen=null){
  const s=POP_MART_SERIES[index]
  popMode=true;currentGroup=index
  popShelf.hidden=false;cover.hidden=false;screen.hidden=true
  modal.classList.add('popMode')
  wind.setAttribute('aria-pressed','false');classic.setAttribute('aria-pressed','false')
  pop.setAttribute('aria-pressed','true');grid.classList.remove('wind');grid.classList.add('popCatalog')
  tiles.forEach(t=>t.hidden=true)
  selection++;viewer?.release()
  for(const name of ['take','meet','replay','outfit','bookHearts'])$(name).hidden=true
  $('popActions').hidden=false
  groups.forEach((button,j)=>{
   const family=POP_MART_SERIES[j],found=family.items.filter(e=>popSeen.has(e.id)).length
   button.setAttribute('aria-pressed',String(j===index))
   button.setAttribute('aria-label',family.name+' · 已得 '+found+' / '+family.items.length)
   button.classList.toggle('complete',found===family.items.length)
  })
  const have=s.items.filter(e=>popSeen.has(e.id))
  const items=[...s.regular,s.secret]
  const entry=chosen||have.at(-1)||null
  const collected=entry&&popSeen.has(entry.id)
  selectedPendant=entry
  const qty=collected?game.popAlbum.counts[POP_MART_CATALOG.indexOf(entry)]:0
  $('poolNote').textContent='本系列 '+have.length+' / '+items.length+' 款 · 先判定隐藏款 1/'+s.denominator+'，其余在 '+s.regular.length+' 款中等概率抽取。'
  $('poolNote').title='每次仅开当前纸盒。卡片为星夜号重绘，可导入自己的原卡照片。'
  $('progress').textContent=remainingLabel(game.album.remaining+game.popAlbum.remaining)
  grid.querySelectorAll('.popTile').forEach(x=>x.remove())
  for(const x of items){
   const t=document.createElement('button'),rare=x.type===2,owned=popSeen.has(x.id),secret=rare&&!owned
   const i=document.createElement('i'),small=document.createElement('small'),label=document.createElement('span')
   t.className='popTile'
   t.classList.toggle('locked',!owned);t.classList.toggle('secret',secret);t.classList.toggle('selected',entry===x)
   if(secret)i.textContent='?'
   else i.style.backgroundImage='url("'+thumbnail(x)+'")'
   label.textContent=secret?'隐藏款':x.cn
   small.textContent=rare?'✦ '+popRate(x):owned?'× '+game.popAlbum.counts[POP_MART_CATALOG.indexOf(x)]:x.id
   t.append(i,label,small)
   t.title=s.name+' · 包装标注 '+popRate(x)+' · '+(owned?'已得 × '+game.popAlbum.counts[POP_MART_CATALOG.indexOf(x)]:'待收集')
   t.onclick=()=>selectPop(index,x);grid.append(t)
  }
  cover.src=collected?thumbnail(entry):boxPicture(index)
  cover.classList.toggle('packed',!collected)
  cover.alt=collected?entry.cn:s.name+' 单盒外形'
  const title=collected?entry.cn:entry&&entry.type!==2?entry.cn:s.name
  $('dollname').textContent=title;$('dollname').dataset.long=String(title.length>11)
  $('number').textContent=collected?(entry.type===2?'隐藏款  /  ':'')+entry.id+'  ·  已得 × '+qty:entry?'点「去找纸盒」开盒收集':'单盒  /  '+items.length+' 款'
  $('takePop').hidden=$('cardPop').hidden=$('buddyPop').hidden=$('meetPop').hidden=$('bookHearts').hidden=!collected
  $('takePop').disabled=$('meetPop').disabled=$('buddyPop').disabled=$('findPop').disabled=!$('rescue').hidden
  if(collected){
   drawBadges($('bookHearts'),game.friend.flags(friendId(entry)))
   $('meetPop').title=entry.cn+' · '+pendantAct(entry)[0]
   $('buddyPop').textContent=game.buddyId===friendId(entry)?'回舱休息':'带它同行'
  }
  $('buddyPop').onclick=async()=>{
   if(!collected||!$('rescue').hidden)return
   const to=game.buddyId===friendId(entry)?-1:friendId(entry)
   modal.close()
   await game.partner(to)
   if(to===game.buddyId)notify(to<0?'伙伴已回舱':entry.cn+' 正在陪你探索')
  }
  $('meetPop').onclick=()=>{
   if(!collected||!$('rescue').hidden)return
   modal.close();game.recallPop(entry,true)
  }
  $('takePop').onclick=()=>{
   if(!collected||!$('rescue').hidden)return
   modal.close();game.recallPop(entry)
  }
  $('cardPop').onclick=async()=>{
   if(!collected)return
   const photo=await portrait(entry).catch(()=>null)
   if(modal.open&&popMode&&index===currentGroup)showCard(cardData(entry,photo))
  }
  $('findPop').onclick=()=>{
   if(!$('rescue').hidden)return
   modal.close()
   window.dispatchEvent(new CustomEvent('noel-find-package',{detail:index}))
  }
 }
 function switchSeries(s){
 game.album.choose(s)
 const inPool=id=>id>=0&&id<firstPendant&&Number(id>=firstWind)===s
 const id=[game.album.last,game.buddyId,...[...seen].reverse()].find(inPool)
 select(id??(s?firstWind+2:0))
 }
 wind.onclick=()=>switchSeries(DRAWER_POOL)
 classic.onclick=()=>switchSeries(GIFT_POOL)
 pop.onclick=()=>selectPop()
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
  selection++;cancelAnimationFrame(frame);viewer?.release();start=null
 })
 screen.onpointerdown=e=>{start=[e.clientX,e.clientY,angle,tilt];screen.setPointerCapture(e.pointerId)}
 screen.onpointermove=e=>{if(start){angle=start[2]+(e.clientX-start[0])*.018;tilt=clamp(start[3]+(e.clientY-start[1])*.013,-1.1,1.1)}}
 screen.onpointerup=screen.onpointercancel=()=>{start=null;idle=performance.now()+2600}
 $('take').onclick=()=>{
 if(!seen.has(selected)){
  modal.close()
  window.dispatchEvent(new CustomEvent('noel-find-package',{detail:selected>=firstWind?7:8}))
  return
 }
 const returning=selected===game.buddyId
 game.partner(returning?-1:selected)
 notify(returning?'伙伴已回舱':crew[selected][0]+' 正在陪你探索')
 modal.close()
 }
 $('meet').onclick=()=>{
 if(!seen.has(selected)||!$('rescue').hidden)return
 if(game.recall(selected))modal.close()
 }
 $('refill').onclick=()=>{
  game.refill();modal.close()
  window.dispatchEvent(new Event('noel-refill'))
  notify('已补充 13 份礼盒和 8 个系列的盲盒 · '+remainingLabel(game.album.remaining+game.popAlbum.remaining))
 }
 $('dismiss').onclick=()=>modal.close()
 return ()=>{
 if(modal.open)return
 viewer??=stage(screen)
 if(popMode)selectPop(currentGroup,selectedPendant)
 else switchSeries(game.album.series)
 cancelAnimationFrame(frame);start=null;modal.showModal();frame=requestAnimationFrame(paint)
 }
}
