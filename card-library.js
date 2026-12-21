// The two faces are shared by the in-world card and the album. No external images,
// fonts or character artwork are loaded here. The figure comes from the game.
const W=720,H=1000,TAU=2*Math.PI
const sans='"Microsoft YaHei UI","PingFang SC","Noto Sans CJK SC",sans-serif'
const serif='Georgia,"Times New Roman",serif'
const paper='#fff6e3',gold='#ffdb80'

// Series printing inks and the little foil stamps on each sleeve.
const prints=[
  ['orbit','#263557','#6885c4','#ffc787','M-29 15A32 32 0 1 1 29 -15 M32 -3A32 32 0 0 1 -23 23 M13 -29C81 -59 32 -3 -16 17S-52 24 -27 3 M-12 -17L-9 -10L-2 -7L-9 -4L-12 3L-15 -4L-22 -7L-15 -10Z'],
  ['wind','#225151','#73aaa1','#ffcf88','M-31 32Q-11 -3 24 -24 M-21 13C-33 -22 -8 -38 37 -39C33 -2 29 28 -9 24 M-8 -4L-7 -20 M2 -9L19 -7 M-41 10Q-40 -4 -32 -15 M5 35Q16 34 25 26'],
  ['film','#263e68','#70b4d7','#ffb577','M-36 -11L34 -11L34 32L-36 32Z M-36 -11L-40 -25L28 -42L32 -28Z M-21 -28L-8 -18 M0 -34L13 -24 M-10 -1L11 10L-10 21Z'],
  ['wish','#842f39','#dd7163','#ffdc9a','M-32 19Q-22 10 -22 -13C-21 -40 21 -40 22 -13Q22 10 32 19Z M-10 27Q0 44 10 27 M-7 -34A7 7 0 1 1 7 -34 M-11 -13L-12 -5 M-40 -22Q-42 -13 -40 -7 M40 -22Q42 -13 40 -7'],
  ['farm','#455638','#a9c278','#ffce73','M-10 -21C-7 -47 11 -47 12 -20C39 -34 46 -9 24 0C47 13 32 32 11 20C10 47 -13 47 -12 20C-35 31 -46 10 -24 0C-46 -10 -34 -33 -10 -21Z M10 0A10 10 0 1 1 -10 0A10 10 0 1 1 10 0Z'],
  ['pop','#513b72','#bb9dd6','#ffac94','M0 33C-12 23 -40 4 -36 -15C-33 -34 -10 -34 0 -18C10 -34 33 -34 36 -15C40 4 12 23 0 33Z M-15 -12Q-23 -13 -23 -6 M-7 -39L0 -32L7 -39 M-39 22L-32 18 M39 22L32 18'],
  ['cafe','#65382e','#d49d72','#f9bab8','M-34 -9L23 -9L23 6Q23 29 -5 29Q-34 29 -34 6Z M25 -6C44 -12 47 14 24 13 M-39 37L30 37 M-18 -20C-11 -27 -23 -28 -16 -36 M-4 -20C3 -27 -9 -28 -2 -36 M10 -20C17 -27 5 -28 12 -36'],
  ['stage','#502343','#aa4562','#f6ba71','M-38 -35H38V30L20 36L18 -2Q31 -12 31 -33 M-38 -35V30L-20 36L-18 -2Q-31 -12 -31 -33 M-34 0L-19 -3 M34 0L19 -3 M0 -13L5 -2L15 2L5 6L0 18L-5 6L-15 2L-5 -2Z'],
  ['tide','#20546d','#65cdd2','#ffb99b','M-40 0C-41 -14 -32 -19 -25 -19Q-20 -31 -10 -30Q0 -42 10 -30Q20 -31 25 -19C32 -19 41 -14 40 0L12 27Q0 42 -12 27Z M-25 -17L-11 16 M-10 -28L-4 13 M10 -28L4 13 M25 -17L11 16 M-11 25Q0 16 11 25']
]
function printFor(d){
  const n=Number(/^pm-(\d+)/i.exec(d.key)?.[1])
  const wind=Number(/^crew-(\d+)/.exec(d.key)?.[1])>=16||d.series?.includes('风止之处')
  const [kind,ink,sky,foil,stamp]=prints[n+1]||prints[wind?1:0]
  return {kind,ink,sky,foil:d.rare?gold:foil,stamp:new Path2D(stamp)}
}
function canvas(w=W,h=H){
  const a=document.createElement('canvas')
  a.width=w;a.height=h;return a
}
function gradient(c,x,y,w,h,...inks){
  const g=c.createLinearGradient(x,y,w,h)
  inks.forEach((s,i)=>g.addColorStop(i/(inks.length-1),s))
  return g
}
function frame(c,x,y,w,h,r,fill,line,width=1){
  c.beginPath();c.roundRect(x,y,w,h,r)
  if(fill){c.fillStyle=fill;c.fill()}
  if(line){c.strokeStyle=line;c.lineWidth=width;c.stroke()}
}
function dot(c,x,y,r,fill,ry=r,rot=0){
  c.beginPath();c.ellipse(x,y,r,ry,rot,0,TAU)
  c.fillStyle=fill;c.fill()
}
function sparkle(c,x,y,r,fill){
  c.save();c.translate(x,y);c.scale(r,r);c.fillStyle=fill
  c.fill(new Path2D('M0 -1Q.12 -.12 .8 0Q.12 .12 0 1Q-.12 .12 -.8 0Q-.12 -.12 0 -1'));c.restore()
}
function stamp(c,t,x,y,size,color,angle=0){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(size/88,size/88)
  c.lineWidth=5;c.strokeStyle=color;c.stroke(t.stamp);c.restore()
}
function text(c,label,x,y,size,color,max,weight=600,font=sans,align='center'){
  if(!label)return
  c.font=weight+' '+size+'px '+font
  const width=c.measureText(label).width
  if(width>max)c.font=weight+' '+(size*max/width)+'px '+font
  c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.fillText(label,x,y)
}
function wave(c,y,height,phase,fill){
  c.beginPath();c.moveTo(0,H)
  for(let x=0;x<=W;x+=4)c.lineTo(x,y+height*Math.sin(x/120+phase)+height*.34*Math.cos(x/52+phase))
  c.lineTo(W,H);c.fillStyle=fill;c.fill()
}
function check(c,size,color){
  c.fillStyle=color
  for(let i=0;i<W;i+=size*2)c.fillRect(i,100,size,650)
  for(let j=100;j<750;j+=size*2)c.fillRect(0,j,W,size)
}
function vignette(c,t,d){
  const {kind,sky,ink,foil}=t
  c.save()
  frame(c,42,127,636,583,87,gradient(c,50,140,640,705,sky,foil))
  c.clip()
  // A subtle ink wash varies with the individual toy.
  c.save();c.globalAlpha=.18
  const tint=(value,base)=>Number.isInteger(value)?'#'+(value&0xffffff).toString(16).padStart(6,'0'):value||base
  c.fillStyle=gradient(c,620,140,240,650,tint(d.color,sky),tint(d.accent,foil));c.fillRect(0,0,W,755)
  c.restore()
  switch(kind){
    case 'orbit':
      c.fillStyle=gradient(c,0,118,0,610,ink,sky+'50');c.fillRect(0,0,W,720)
      for(let i=0;i<48;i++)dot(c,(i*73)%615+52,141+(i*173)%480,1+i%3,paper+'bc')
      for(let s of [-1,1]){
        c.beginPath();c.ellipse(360,421,328,133,s*.53,0,TAU)
        c.strokeStyle=paper+'96';c.lineWidth=2;c.stroke()
      }
      dot(c,518,635,25,foil)
      break
    case 'wind':
      dot(c,202,249,83,paper+'c9')
      for(let i=0;i<4;i++)wave(c,448+i*61,49-i*6,i*2,ink+(i<2?'3d':'5d'))
      for(let i=0;i<9;i++)dot(c,i%2?125-i*5:543+i*10,170+i*53,14,foil+'dc',5,i*.62)
      break
    case 'film':
      for(const x of [45,675]){
        c.fillStyle=ink+'47';c.beginPath();c.moveTo(x,105);c.lineTo(332,712);c.lineTo(720-x,712);c.fill()
        for(let i=0;i<12;i++)frame(c,x<100?64:633,170+i*45,23,29,5,paper+'ce')
      }
      break
    case 'wish':
      for(let i=0;i<58;i++)dot(c,(i*101)%625+40,121+(i*191)%491,1+i%5,paper+'ad')
      for(let x of [23,130,567,675]){
        c.save();c.translate(x,540+x%103)
        c.fillStyle=x%2?'#275250':'#467469'
        c.fill(new Path2D('M0 -197L-51 -88H-29L-81 -3H-47L-107 85H107L47 -3H81L29 -88H51Z'));c.restore()
      }
      wave(c,623,13,1,paper+'cd');break
    case 'farm':
      check(c,38,'#fffde135');dot(c,536,239,65,'#ffe199')
      wave(c,488,39,2,'#abc879');wave(c,528,57,4,'#779a60')
      for(let i=0;i<21;i++)dot(c,45+31*i,645+Math.cos(i)*26,7,paper+'af')
      break
    case 'pop':
      c.save();c.translate(360,400);c.rotate(-.43)
      c.fillStyle='#fd786f'
      c.fill(new Path2D('M-376 -84Q-357 -341 -184 -286T62 -194Q279 -317 372 -93L218 43Q340 262 127 282L-311 175L-278 0Z'))
      for(let i=0;i<17;i++)dot(c,52*i-410,135+Math.sin(i)*34,16,ink)
      c.restore();break
    case 'cafe':
      check(c,55,'#fff0da33');wave(c,534,27,4,ink+'70');wave(c,565,27,4,'#ffdfb8')
      for(let i=0;i<10;i++){
        let x=i%2?590+(i*71)%35:96+(i*67)%38,y=195+i*44
        dot(c,x,y,18,ink+'8f',12,i*.72);dot(c,x,y,17,paper+'9e',1.7,i*.72-.28)
      }
      break
    case 'stage':
      for(let x of [0,W]){
        c.save();c.translate(x,0);if(x)c.scale(-1,1)
        for(let i=0;i<4;i++){
          c.fillStyle=i%2?'#701f3f':'#ae3852'
          c.fill(new Path2D('M0 80H330Q303 257 109 463Q185 631 157 740H0Z'));c.translate(-24,-38)
        }
        c.restore()
      }
      for(let i=0;i<15;i++)dot(c,82+i*40,142+63*Math.sin(i*Math.PI/14),6,gold)
      break
    case 'tide':
      dot(c,510,264,92,'#fff0b3');wave(c,469,12,.4,'#6fd8d4')
      wave(c,514,18,1,paper);wave(c,525,18,1,'#449fae')
      wave(c,613,25,3,'#ffe0ad');break
  }
  for(let [x,y,r] of [[150,210,29],[585,319,19],[122,503,17],[569,594,28],[544,223,8],[149,469,7]])sparkle(c,x,y,r,paper)
  c.restore()
  frame(c,42,127,636,583,87,null,ink,3)
}

// Trim transparent padding for differently framed renders, without modifying the source.
function portrait(c,photo){
  const w=photo?.naturalWidth||photo?.width,h=photo?.naturalHeight||photo?.height
  if(!w||!h||photo.complete===false)return false
  const a=canvas(96,96),u=a.getContext('2d')
  let pixels
  try{
    u.drawImage(photo,0,0,96,96)
    pixels=u.getImageData(0,0,96,96).data
  }catch{return false}
  let l=96,r=0,top=96,b=0
  for(let i=0;i<96*96;i++)if(pixels[i*4+3]>20){
    const x=i%96,y=Math.floor(i/96)
    l=Math.min(l,x);r=Math.max(r,x+1);top=Math.min(top,y);b=Math.max(b,y+1)
  }
  if(l>=r||top>=b)return false
  const scale=Math.min(539/((r-l)*w/96),513/((b-top)*h/96))
  const x=360-(r+l)*w*scale/192,y=418-(top+b)*h*scale/192
  c.save();frame(c,44,129,632,579,86);c.clip()
  dot(c,360,418+(b-top)*h*scale/192-3,169,'#23102930',14)
  c.shadowColor='#26142c46';c.shadowOffsetY=9;c.shadowBlur=17
  c.drawImage(photo,x,y,w*scale,h*scale)
  c.restore();return true
}
function redraw(d,back){
  const card=canvas(),c=card.getContext('2d'),t=printFor(d),{ink,sky,foil}=t
  c.lineCap=c.lineJoin='round';c.imageSmoothingQuality='high'
  const title=back?paper:ink,rule=back?foil:ink
  c.fillStyle=back?ink:gradient(c,30,0,W,H,paper,'#fffdf3',foil+'e8')
  c.fillRect(0,0,W,H)
  if(back){
    c.fillStyle=gradient(c,0,H,0,0,sky+'38',ink)
    c.fillRect(0,0,W,H)
    for(let i=0;i<10;i++)for(let j=0;j<10;j++){
      const x=i*86+(j%2)*43,y=34+j*73
      if((i+j)%2)stamp(c,t,x,y,42,paper+'11',-.4)
      else sparkle(c,x,y,11,paper+'16')
    }
  }
  frame(c,19,20,682,960,38,null,rule,d.rare?6:3)
  if(d.rare)frame(c,28,29,664,942,31,null,back?paper:ink,1.6)
  stamp(c,t,78,77,48,rule,-.19)
  text(c,d.series,121,80,32,title,407,700,sans,'left')
  frame(c,546,52,126,51,25,back?foil:ink)
  text(c,'№ '+(d.number||'—'),609,79,23,back?ink:paper,108,700,serif)
  if(back){
    c.save();c.translate(360,400)
    for(const r of [193,209,254]){
      c.beginPath();c.arc(0,0,r,0,TAU);c.lineWidth=r===193?4:1.75;c.strokeStyle=foil;c.stroke()
    }
    for(let i=0;i<36;i++){
      c.rotate(TAU/36)
      if(i%3===0)sparkle(c,0,232,16,foil)
      else dot(c,0,232,3,paper)
    }
    dot(c,0,0,178,gradient(c,-130,-130,145,145,paper,foil))
    stamp(c,t,0,-4,233,ink,-.13)
    for(let x of [-1,1]){
      sparkle(c,x*125,x*57,14,ink);sparkle(c,x*278,0,25,foil)
    }
    c.restore()
    text(c,d.name,360,718,53,title,580,700)
    text(c,d.en,360,772,29,foil,580,'italic',serif)
    text(c,d.note||d.series,360,849,27,paper,584,500)
  }else{
    vignette(c,t,d)
    if(!portrait(c,d.photo)){
      dot(c,360,418,167,paper+'ed');stamp(c,t,360,418,211,ink,-.13)
    }
    if(d.rare){
      frame(c,268,685,184,48,24,gold,ink,2)
      sparkle(c,294,709,13,ink);sparkle(c,426,709,13,ink)
      text(c,'隐藏款',360,711,24,ink,104)
    }
    text(c,d.name,360,d.en?777:815,58,ink,575,700)
    text(c,d.en,360,845,34,ink,576,'italic',serif)
  }
  c.fillStyle=rule;c.fillRect(58,899,275,2);c.fillRect(387,899,275,2)
  sparkle(c,360,900,17,rule)
  text(c,'星夜号 · 重绘卡',58,940,24,title,216,700,sans,'left')
  text(c,back&&d.rare?'隐藏款':d.category||'NOËL ORBIT',662,940,23,title,342,500,sans,'right')
  return card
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
  return {art:fallback||redraw(desc,side==='back'),custom:false,temporary,broken:!!blob}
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
