import {canvas,W,H,redraw} from './card-paint.js'
import {printCard} from './surface.js'

async function printFace(desc,back){
  const face=await printCard(desc,back)
  return face||redraw(desc,back)
}

// Keep numeric photo keys used by the original 23-entry collection. New cards
// have namespaced keys so series can be reordered without moving owners' photos.
const slot=(key,side)=>/^crew-\d+$/.test(key)?2*Number(key.slice(5))+Number(side==='back'):key+'/'+side
const memory=new Map(),pending=new Map()
let database
function openPhotos(){
  return database??=new Promise((resolve,reject)=>{
    const request=indexedDB.open('noel.orbit.card-photos',1)
    let abandoned=false
    function fail(){clearTimeout(timer);abandoned=true;reject(new Error('无法打开照片库'))}
    const timer=setTimeout(fail,2500)
    request.onupgradeneeded=()=>request.result.createObjectStore('photos')
    request.onblocked=request.onerror=fail
    request.onsuccess=()=>{
      clearTimeout(timer)
      const db=request.result
      if(abandoned){db.close();return}
      db.onversionchange=()=>{db.close();database=null}
      resolve(db)
    }
  })
}
async function photoStore(key,value){
  const db=await openPhotos()
  return new Promise((resolve,reject)=>{
    const tx=db.transaction('photos',value===undefined?'readonly':'readwrite')
    const store=tx.objectStore('photos')
    const request=value===undefined?store.get(key):value===null?store.delete(key):store.put(value,key)
    tx.oncomplete=()=>resolve(request.result)
    tx.onabort=tx.onerror=()=>reject(tx.error)
  })
}
async function decodePhoto(blob){
  const url=URL.createObjectURL(blob),image=new Image()
  try{
    image.src=url;await image.decode()
    return image
  }finally{URL.revokeObjectURL(url)}
}
async function preparePhoto(file){
  if(!/^image\/(jpeg|png|webp|avif|bmp)$/i.test(file.type)||file.size>32*1024**2)
    throw new Error('请选择 32 MB 以内的 JPG、PNG、WebP、AVIF 或 BMP 图片。')
  const image=await decodePhoto(file).catch(()=>null)
  if(!image?.naturalWidth||!image.naturalHeight)throw new Error('照片无法读取，请换一张图片。')
  const k=Math.min(1,1800/Math.max(image.naturalWidth,image.naturalHeight))
  const holder=canvas(Math.max(1,Math.round(k*image.naturalWidth)),Math.max(1,Math.round(k*image.naturalHeight)))
  const c=holder.getContext('2d')
  c.imageSmoothingQuality='high';c.drawImage(image,0,0,holder.width,holder.height)
  return new Promise((resolve,reject)=>holder.toBlob(
    blob=>blob?resolve(blob):reject(new Error('照片处理失败，请换一张图片。')),'image/webp',.95))
}
async function savePhoto(key,side,file){
  const id=slot(key,side)
  // Closing and reopening the viewer should not let a slower old decode win.
  const job=Promise.resolve(pending.get(id)).catch(()=>{}).then(async()=>{
    const data=file?await preparePhoto(file):null
    try{await photoStore(id,data);memory.delete(id)}
    catch{memory.set(id,data)}
    window.dispatchEvent(new CustomEvent('noel-card-change',{detail:{key,side}}))
  })
  pending.set(id,job)
  try{await job}finally{if(pending.get(id)===job)pending.delete(id)}
}
async function readFace(desc,side,fallback){
  const id=slot(desc.key,side)
  if(pending.has(id))await pending.get(id).catch(()=>{})
  const temporary=memory.has(id)
  const blob=temporary?memory.get(id):await photoStore(id).catch(()=>null)
  if(blob){
    const image=await decodePhoto(blob).catch(()=>null)
    if(image){
      const art=canvas(),c=art.getContext('2d')
      const k=Math.min(W/image.naturalWidth,H/image.naturalHeight)
      const w=image.naturalWidth*k,h=image.naturalHeight*k
      c.fillStyle='#282330';c.fillRect(0,0,W,H)
      c.imageSmoothingQuality='high';c.drawImage(image,(W-w)/2,(H-h)/2,w,h)
      return {art,custom:true,temporary}
    }
  }
  return {art:fallback||await printFace(desc,side==='back'),custom:false,temporary,broken:!!blob}
}
export async function cardArt(desc,side='front'){
  return (await readFace(desc,side)).art
}

// Installed once, when the first card is inspected. Keep all selectors scoped
// because the game also styles dialogs, buttons and its fullscreen WebGL canvas.
const styles=`
#orbitCard{
  color:#fff1dd;background:radial-gradient(ellipse at left top,#523445,#261924 66%);
  border:1px solid #ffe2b44d;border-radius:23px;padding:0;width:min(763px,95vw);
  max-height:95vh;max-height:95dvh;overflow:auto;touch-action:pan-y;overscroll-behavior:contain;
  box-shadow:0 30px 90px #06041261;line-height:1.5
}
#orbitCard::backdrop{background:#080613af}
#orbitCard button{
  display:flex;align-items:center;justify-content:center;width:auto;padding:0 14px;margin:0;
  height:42px;font-size:14px;letter-spacing:0;color:inherit;background:#ffe9bf0e;
  border:1px solid #ffdfb442;box-shadow:none;backdrop-filter:none;white-space:nowrap;
  transition:background .17s
}
#orbitCard button:hover:enabled{background:#ffe7af26}
#orbitCard button:focus-visible{outline:2px solid #ffe292;outline-offset:3px}
#orbitCard button:disabled{opacity:.62;cursor:progress}
#orbitCard .ocTop{display:flex;gap:10px;align-items:center;padding:10px 14px 8px 26px}
#orbitCard .ocTop span{flex:auto;color:#f6cfa5;font:13px Georgia,serif;letter-spacing:.13em}
#orbitCard .ocTop button{height:38px;padding:0 12px;font-size:13px}
#orbitCard .ocTop .ocClose{width:38px;font:24px Arial,sans-serif;padding:0}
#orbitCard .ocGrid{
  display:grid;grid-template-columns:minmax(0,1.13fr) minmax(230px,1fr);gap:26px;
  padding:4px 26px 26px;align-items:center
}
#orbitCard .ocPlate{
  display:block;position:relative;margin:auto;width:min(100%,55vh);width:min(100%,55dvh);
  height:auto;aspect-ratio:720/1000;background:none;padding:0;border:0;
  perspective:1250px;border-radius:5%;transform:none
}
#orbitCard .ocSpin{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .42s cubic-bezier(.2,.75,.26,1)}
#orbitCard .ocSpin.ocBack{transform:rotateY(180deg)}
#orbitCard canvas{
  display:block;position:absolute;inset:0;width:100%;height:100%;cursor:pointer;
  border-radius:5% / 3.6%;backface-visibility:hidden;-webkit-backface-visibility:hidden;
  box-shadow:0 12px 40px #08041275
}
#orbitCard canvas+canvas{transform:rotateY(180deg)}
#orbitCard .ocSeries{font-size:13px;color:#f6cfa5;letter-spacing:.07em}
#orbitCard h2{font-size:25px;letter-spacing:.03em;line-height:1.5;margin:6px 0}
#orbitCard .ocOrigin{font-size:13px;color:#dac5c9}
#orbitCard .ocSides,#orbitCard .ocActions{display:flex;gap:7px}
#orbitCard .ocSides{margin:22px 0 10px;padding:4px;border-radius:28px;background:#11091573}
#orbitCard .ocSides button{flex:1;background:none;border:0;color:#ebd1c8;height:37px}
#orbitCard .ocSides button[aria-pressed=true]{color:#fff7d8;background:#804e62}
#orbitCard .ocActions .ocImport{flex:1;color:#442530;background:#ffe2ac;font-weight:600}
#orbitCard .ocActions .ocImport:hover:enabled{background:#ffefcf}
#orbitCard p{color:#dbc9c7;font-size:13px;line-height:1.7;margin:14px 0 0}
#orbitCard .ocStatus{font-size:13px;color:#ffcda9;line-height:1.6;margin-top:8px}
#orbitCard.ocZoomed .ocInfo{display:none}
#orbitCard.ocZoomed .ocGrid{display:block;padding:0 10px 10px}
#orbitCard.ocZoomed .ocPlate{width:min(100%,calc(68vh - 56px));width:min(100%,calc(68dvh - 56px))}
@media(max-height:510px){
  #orbitCard .ocGrid{gap:14px;padding:0 15px 15px}
  #orbitCard .ocPlate{width:min(100%,calc(68dvh - 54px))}
  #orbitCard .ocSides{margin:8px 0}
  #orbitCard h2{font-size:19px;margin:2px 0}
  #orbitCard p{margin-top:6px;font-size:12px}
}
@media(max-width:620px) and (min-height:481px),(max-width:515px){
  #orbitCard{width:min(425px,96vw)}
  #orbitCard .ocTop{padding:9px 10px 7px 16px}
  #orbitCard .ocTop span{font-size:11px;letter-spacing:.09em}
  #orbitCard .ocGrid{display:flex;flex-direction:column;gap:14px;padding:1px 15px 14px}
  #orbitCard .ocPlate{width:min(74vw,43vh);width:min(74vw,max(124px,calc(66dvh - 188px)))}
  #orbitCard .ocInfo{width:100%;text-align:center}
  #orbitCard h2{display:inline;font-size:18px;margin-right:10px}
  #orbitCard .ocSeries{display:none}
  #orbitCard .ocOrigin{display:inline;font-size:12px}
  #orbitCard .ocSides{margin:9px 0 7px}
  #orbitCard .ocStatus:empty{display:none}
  #orbitCard p{font-size:12px;margin-top:8px;line-height:1.5}
}
@media(prefers-reduced-motion:reduce){#orbitCard .ocSpin{transition:none}}
`
const markup=`
<div class="ocTop">
  <span>NOËL ORBIT · 收藏卡</span>
  <button class="ocZoom" aria-pressed="false">放大</button>
  <button class="ocClose" aria-label="关闭收藏卡">×</button>
</div>
<div class="ocGrid">
  <button class="ocPlate" aria-label="翻到背面" title="点击翻面" autofocus>
    <span class="ocSpin"><canvas width="720" height="1000"></canvas><canvas width="720" height="1000"></canvas></span>
  </button>
  <div class="ocInfo">
    <div class="ocSeries"></div>
    <h2 id="orbitCardTitle"></h2><div class="ocOrigin" aria-live="polite"></div>
    <div class="ocSides" role="group" aria-label="选择卡面">
      <button aria-pressed="true">正面</button><button aria-pressed="false">背面</button>
    </div>
    <div class="ocActions">
      <button class="ocImport">导入正面照片</button>
      <button class="ocReset" hidden>恢复重绘</button>
    </div>
    <input type="file" hidden accept="image/jpeg,image/png,image/webp,image/avif,image/bmp">
    <p>点击卡片翻面。正背面可分别导入原卡照片，仅保存在当前浏览器。</p>
    <div class="ocStatus" role="status"></div>
  </div>
</div>`

function makeViewer(){
  const style=document.createElement('style')
  style.textContent=styles;document.head.append(style)
  const dialog=document.createElement('dialog')
  dialog.id='orbitCard';dialog.setAttribute('aria-labelledby','orbitCardTitle')
  dialog.innerHTML=markup;document.body.append(dialog)
  const find=name=>dialog.querySelector('.oc'+name)
  const sides=['front','back'],labels=['正面','背面']
  const buttons=dialog.querySelectorAll('.ocSides button'),panels=dialog.querySelectorAll('canvas')
  const picker=dialog.querySelector('input'),plate=find('Plate'),spin=find('Spin')
  const edit=find('Import'),reset=find('Reset'),zoom=find('Zoom')
  let desc,current=0,generation=0,faces=[],saving=false,confirm=false
  const active=token=>dialog.open&&token===generation
  function refresh(message=''){
    const info=faces[current],name=labels[current],custom=info?.custom||info?.broken
    spin.classList.toggle('ocBack',current===1)
    plate.setAttribute('aria-label',desc.name+' · '+name+'，点击翻到'+labels[1-current])
    buttons.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(current===i)))
    find('Origin').textContent=(info?.custom?'本机导入':'星夜号 · 重绘卡')+' · '+name
    edit.textContent=(custom?'替换':'导入')+name+'照片'
    reset.hidden=!custom;reset.textContent=confirm?'确认恢复':'恢复重绘'
    edit.disabled=reset.disabled=saving||!info
    if(!message&&info?.broken)message='保存的照片损坏，当前显示重绘卡。可以替换或移除这张照片。'
    if(!message&&info?.temporary)message='浏览器存储不可用，本次更改仅在当前页面生效。'
    find('Status').textContent=message
  }
  function turn(index){
    current=index;confirm=false;refresh()
  }
  function enlarge(enabled){
    dialog.classList.toggle('ocZoomed',enabled)
    zoom.textContent=enabled?'缩小':'放大'
    zoom.setAttribute('aria-pressed',String(enabled))
    dialog.scrollTop=0
  }
  function paint(i,art){panels[i].getContext('2d').drawImage(art,0,0)}
  async function change(file){
    if(saving||!faces[current])return
    const token=generation,index=current,side=sides[index]
    saving=true;confirm=false;refresh(file?'正在处理照片…':'正在恢复重绘卡…')
    try{
      await savePhoto(desc.key,side,file)
      if(!active(token))return
      const {art,...info}=await readFace(desc,side)
      if(!active(token))return
      paint(index,art);faces[index]=info;saving=false
      const ok=file?'已保存'+labels[index]+'照片。':'已恢复'+labels[index]+'重绘卡。'
      refresh(index===current&&!info.temporary&&!info.broken?ok:'')
      if(!file&&index===current)edit.focus({preventScroll:true})
    }catch(error){
      if(!active(token))return
      saving=false;refresh(error.message||'照片处理失败，请重试。')
    }
  }
  edit.onclick=()=>{
    confirm=false;refresh()
    const token=generation,index=current
    picker.value=''
    picker.onchange=()=>{
      const file=picker.files?.[0]
      picker.value=''
      if(active(token)&&index===current&&file)change(file)
    }
    picker.click()
  }
  reset.onclick=()=>{
    if(confirm)change(null)
    else{confirm=true;refresh('仅移除这张卡的'+labels[current]+'照片。再次点击确认。')}
  }
  zoom.onclick=()=>enlarge(!dialog.classList.contains('ocZoomed'))
  find('Close').onclick=()=>dialog.close()
  buttons.forEach((btn,i)=>btn.onclick=()=>turn(i))
  plate.onclick=()=>turn(1-current)
  dialog.onkeydown=e=>{
    e.stopPropagation()
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();turn(e.key==='ArrowLeft'?0:1)
    }
    // Native Escape closes the top dialog and restores focus to its opener.
  }
  dialog.onclick=e=>{
    if(e.target!==dialog)return
    const r=dialog.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
  }
  dialog.onclose=()=>{
    if(dialog.open)return
    generation++;desc=null;faces=[];picker.onchange=null
    for(const panel of panels)panel.getContext('2d').clearRect(0,0,W,H)
  }
  function show(item){
    const token=++generation
    desc=item;faces=[];saving=false
    find('Series').textContent=[item.series,item.number&&'№ '+item.number].filter(Boolean).join('  /  ')
    dialog.querySelector('h2').textContent=item.name
    turn(0);enlarge(false)
    if(!dialog.open)dialog.showModal()
    spin.getAnimations().forEach(animation=>animation.finish())
    sides.forEach(async(side,i)=>{
      const fallback=redraw(item,i===1)
      paint(i,fallback)
      const {art,...info}=await readFace(item,side,fallback)
      if(!active(token))return
      faces[i]=info
      if(art!==fallback)paint(i,art)
      if(i===current)refresh()
    })
  }
  return {dialog,show}
}
let viewer
export function showCard(desc){
  viewer??=makeViewer()
  viewer.show(desc)
}
export function cardOpen(){return !!viewer?.dialog.open}
