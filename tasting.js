import * as T from 'three'
import {v,group,mesh,clamp,smooth,PI,sin,cos} from './world.js'
import {recipe,bitten} from './bites.js'

const $=id=>document.getElementById(id)
const ping=kind=>window.dispatchEvent(new Event('noel-taste-'+kind))
const memories=new WeakMap()
function portion(item){
 let p=memories.get(item)
 if(!p){
  const dish=recipe(item),o=item.o.children[0]
  p={dish,original:o.geometry,finish:o.material,step:0,open:!dish.shell.length,progress:0,direction:1}
  memories.set(item,p)
 }
 return p
}
function clean(p){
 if(p.cut){p.cut.dispose();p.cut=null}
}
function store(item,reset=false){
 const p=memories.get(item)
 if(p){
  const o=item.o.children[0]
  if(p.open&&!reset){
   o.geometry=p.cut||p.dish.core.g;o.material=p.dish.core.m
  }else{
   o.geometry=p.original;o.material=p.finish
  }
  if(reset){clean(p);memories.delete(item)}
 }
 item.o.visible=true
}

// One real serving is reserved for the whole interaction. Putting it back
// preserves the opened wrap, the bite marks and the shared pantry count.
export function tasting({scene,camera,play,mouth,react,finish}){
 const panel=$('tasting'),zone=$('tasteArea'),bite=$('oneBite'),bar=$('tasteTear')
 let live,drag
 function hud(){
  const {p,phase,feed,item}=live,{count,foil}=p.dish
  panel.dataset.step=phase;panel.dataset.left=count-p.step
  $('tasteTitle').textContent=item.name
  $('tasteMode').textContent=feed?'喂给伙伴':'捧在手里'
  $('tasteHint').textContent=phase==='wrapped'?(foil?'在糖纸上横向滑动 · 拖动下方旋转':'横向滑开纸托 · 拖动下方旋转'):
   phase==='unwrap'?(foil?'糖纸展开了':'纸托展开了'):phase==='chew'?
   (p.step===count?'最后一口 · '+item.taste:feed?'嚼一嚼…':'咔嚓…'):(feed?'拖动旋转查看 · 点一下喂一口':'拖动旋转查看 · 点一下吃一口')
  bar.hidden=phase!=='wrapped'
  if(!bar.hidden){
   bar.style.setProperty('--tear',p.progress*100+'%')
   bar.setAttribute('aria-valuenow',Math.round(p.progress*100))
   bar.classList.toggle('reverse',p.direction<0)
  }
  bite.hidden=!p.open||p.step===count
  bite.disabled=phase!=='ready'
  bite.textContent=(feed?'喂一口':'吃一口')+'　'+(count-p.step)+' / '+count
  $('tasteDots').textContent='●'.repeat(count-p.step)+'○'.repeat(p.step)
  $('tasteDots').setAttribute('aria-label','剩余 '+(count-p.step)+' 口，共 '+count+' 口')
  $('tasteBack').textContent=p.step===count?'收好':'放回抽屉'
 }
 function pick(item,feed=false){
  if(live||!item?.o.visible)return false
  const p=portion(item),d=p.dish
  const root=group(scene),center=d.center,core=mesh(root,p.cut||d.core.g,d.core.m)
  core.position.copy(center).multiplyScalar(-1)
  const pieces=p.open?[]:d.shell.map(({g,m})=>{
   const part=group(root)
   mesh(part,g,m,-center.x,-center.y,-center.z)
   return part
  })
  live={item,p,root,core,pieces,feed,time:0,age:0,phase:p.open?'ready':'wrapped',
   x:p.open||!d.foil?1.01:.19,y:!p.open&&d.foil?PI/2:-.15,
   zoom:1,fade:0,wave:0,crumbs:[],done:false}
  item.o.visible=false
  panel.hidden=false;document.body.classList.add('tasting')
  ping('open');hud();step(0)
  zone.focus({preventScroll:true})
  play('drawer')
  return true
 }
 function close(refill=false){
  if(!live)return
  const {root,crumbs,item,p,feed,done}=live
  root.removeFromParent()
  for(const o of crumbs)o.removeFromParent()
  live=null;drag=null
  if(!done||refill)store(item,refill)
  else clean(p)
  panel.hidden=true;document.body.classList.remove('tasting')
  if(!refill)finish(item,feed,done)
  ping('close')
 }
 function swipe(delta){
  if(!live||live.phase!=='wrapped'||!delta)return
  const p=live.p
  if(!p.progress)p.direction=Math.sign(delta)
  p.progress=clamp(p.progress+p.direction*delta)
  if(p.progress>=.999){
   live.phase='unwrap';live.time=0;p.progress=1;p.open=true
   play('tear')
  }
  hud()
 }
 function eat(){
  if(!live||live.phase!=='ready')return
  live.phase='chew';live.time=0;live.bit=false
  if(live.feed)react('reach',live.item)
  play(392)
  hud()
 }
 let fleck,crumbMat
 function nibble(s){
  const {p,core,item}=s,r=p.dish
  s.bit=true
  p.step++
  clean(p)
  if(p.step===r.count){core.visible=false;s.done=true}
  else core.geometry=p.cut=bitten(r,p.step)
  if(!fleck){
   fleck=new T.IcosahedronGeometry(1,0)
   crumbMat=[0xffd592,0xffb866,0xffefc2,0xb27142].map(color=>new T.MeshPhongMaterial({color}))
  }
  s.where=s.root.position.clone()
  for(let j=0;j<12;j++){
   const o=mesh(scene,fleck,crumbMat[j%4]);o.position.copy(s.where)
   s.crumbs.push(o)
  }
  if(s.feed)react('bite',item,s.done)
  play('crunch')
  hud()
 }
 function step(dt){
  if(!live)return
  const s=live,{p,root,feed,phase}=s,r=p.dish,t=s.time+=dt,a=s.age+=dt
  const lens=Math.tan(camera.fov*PI/360),dist=camera.position.z
  const z=feed?.54:.36,hh=(dist-z)*lens,hw=hh*camera.aspect
  const x=feed?Math.min(.207,hw*.46):0
  const y=feed?-Math.min(.353,hh*.40):-.015*hh
  const pose=v(x,y+.008*sin(2.4*a),z)
  const wide=r.foil&&!p.open?.235:Math.max(.088,r.size.z,r.size.x)
  const unit=(feed?Math.min(.226,hw*.66,hh*.40):Math.min(hw*1.17,hh*.83))/wide
  let size=unit,rx=s.x,ry=s.y,rz=.038*sin(a*1.74)-.039
  const enter=smooth(a/.37)
  pose.y-=hh*.68*(1-enter);rz-=.4*(1-enter);size*=.29+.71*enter
  if(phase==='wrapped'||phase==='unwrap'){
   const q=phase==='unwrap'?smooth(t/.54):0
   const spread=p.progress,d=p.direction
   if(r.foil){
    const align=smooth(p.progress/.32)
    rx+=align*(.19-rx);ry+=align*(PI/2-ry)
   }
   for(const [i,o]of s.pieces.entries()){
    const sign=i?1:-1
    o.scale.set(1+.1*spread,1+.09*spread,r.foil?1-.24*spread:1)
    const pull=r.foil?(sign===d?1:.53):1
    if(r.foil){
     o.position.set(.006*q,-.016*spread-.16*q*q,sign*pull*(spread*.081+q*.119))
     o.rotation.set(sign*(.22*spread+q*.89),0,sign*spread*.52+q*1.7)
    }else{
     o.position.set(d*(.089*spread+.21*q),-.035*spread-.142*q,0)
     o.rotation.z=-d*(spread*.31+q*.61);o.scale.x=1+.32*spread
    }
    if(q>.66)o.scale.multiplyScalar(1-smooth((q-.66)/.34))
   }
   if(phase==='unwrap'){
    if(r.foil){
     size*=wide/.235+(1-wide/.235)*q
     rx=.19+.805*q;ry=PI/2-(PI/2+.075)*q
    }
    if(t>=.54){
     for(const o of s.pieces)o.removeFromParent()
     s.pieces=[];s.x=rx;s.y=ry
     s.phase='ready';s.time=0;play('bell');hud()
    }
   }
  }
  if(phase==='chew'){
   const reach=smooth(t/.38)*(1-smooth((t-.46)/.37)),snap=Math.exp(-((t-.43)**2)/.003)
   const target=feed?mouth():v(0,-hh*.26,dist-(dist-z)*.47)
   pose.lerp(target,reach);pose.y+=.056*sin(reach*PI)
   pose.z+=feed?.024*reach:0
   rx+=reach*(.33-rx);ry*=1-reach;rz+=reach*.082
   size+=(feed?Math.min(1,.117/wide)-size:unit*.86-size)*reach
   size*=1-.093*snap
   if(t>=.402&&!s.bit){root.position.copy(pose);nibble(s)}
   if(s.bit){
    const q=clamp((t-.402)/.486)
    s.crumbs.forEach((o,i)=>{
     const ang=i*2.4,scale=feed?1:.62
     o.position.copy(s.where).add(v(sin(ang)*q*(.108+i*.005),.074+.123*q*cos(ang)-.265*q*q,.022+sin(i)*.075*q).multiplyScalar(scale))
     o.rotation.set(i+q*4,q*8,ang);o.scale.setScalar((1-q)*(.004+i%3*.002)*scale)
    })
   }
   if(t>=.93){
    for(const o of s.crumbs)o.removeFromParent()
    s.crumbs=[]
    if(!s.done){s.phase='ready';s.time=0;hud()}
    else if(t>=1.34){close();return}
   }
  }
  root.position.copy(pose);root.rotation.set(rx,ry,rz,'YXZ')
  root.scale.setScalar(Math.max(.001,size*s.zoom))
 }
 zone.onpointerdown=e=>{
  if(!live||drag||e.button!==0)return
  zone.setPointerCapture(e.pointerId)
  drag={x:e.clientX,y:e.clientY,id:e.pointerId,turn:e.clientY>innerHeight*(live.feed?.76:.644)||live.phase==='ready',moved:0}
 }
 zone.onpointermove=e=>{
  if(!live||e.pointerId!==drag?.id)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  drag.x=e.clientX;drag.y=e.clientY;drag.moved+=Math.hypot(dx,dy)
  if(!drag.turn&&live.phase==='wrapped'){
   if(drag.moved<18&&Math.abs(dy)>Math.abs(dx)*2)drag.turn=true
   else{swipe(dx/Math.min(350,innerWidth*.47));return}
  }
  if(!drag.turn||!['ready','wrapped'].includes(live.phase))return
  live.x+=dy*.012;live.y+=dx*.014
 }
 zone.onpointerup=e=>{
  if(drag?.id!==e.pointerId)return
  if(drag.moved<6)eat()
  drag=null
 }
 zone.onlostpointercapture=zone.onpointercancel=e=>{if(drag?.id===e.pointerId)drag=null}
 zone.onwheel=e=>{e.preventDefault();if(live)live.zoom=clamp(live.zoom*Math.exp(-.001*e.deltaY),.65,1.27)}
 // Touch browsers can suppress the synthetic click immediately after
 // a swipe. Act on the initiating pointer-up and keep keyboard clicks.
 function button(el,fn){
  let id
  el.onpointerdown=e=>{if(e.isPrimary&&e.button===0)id=e.pointerId}
  el.onpointercancel=()=>{id=null}
  el.onpointerup=e=>{
   if(id===e.pointerId&&e.pointerType==='touch'&&document.elementFromPoint(e.clientX,e.clientY)===el)fn()
   id=null
  }
  el.onclick=fn
 }
 button(bite,eat);button($('tasteBack'),()=>close())
 function key(e){
  if(!live)return false
  if(e.code==='Tab'){
   const focus=[zone,$('tasteBack'),...(!bite.hidden&&!bite.disabled?[bite]:[])]
   const at=focus.indexOf(document.activeElement)
   e.preventDefault()
   focus[(at+focus.length+(e.shiftKey?-1:1))%focus.length].focus({preventScroll:true})
   return true
  }
  const d=e.code==='ArrowLeft'?-1:e.code==='ArrowRight'?1:0
  if(d){
   if(live.phase==='wrapped')swipe(d*.145)
   else live.y+=d*.14
  }
  if(!e.repeat){
   if(e.code==='Escape'||e.code==='KeyT')close()
   if(['Space','Enter','NumpadEnter'].includes(e.code)){
    if(document.activeElement===$('tasteBack'))close()
    else eat()
   }
  }
  e.preventDefault()
  return true
 }
 return {pick,close,step,key,restore:item=>store(item,true),get active(){return !!live},get feeding(){return !!live?.feed}}
}
