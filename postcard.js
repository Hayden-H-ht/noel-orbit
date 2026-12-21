const $=s=>document.getElementById(s)
const circle=(c,x,y,r)=>{c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill()}
function twinkle(c,x,y,r){
 c.beginPath()
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4,d=r*(i%2?.23:1)
  c.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d)
 }
 c.closePath();c.fill()
}
// Store only one local frame, taken immediately after WebGL draws. The HUD remains outside the image.
export function photoBooth(renderer,release,play){
 const dialog=$('postcard'),out=$('print'),ctx=out.getContext('2d')
 const base=document.createElement('canvas'),g=base.getContext('2d')
 let label='',issue='',frame=true,aurora=false,serial=0,url=null
 function paint(){
  const w=base.width,h=base.height,unit=Math.min(w,h)/1040
  const band=frame?Math.round(121*unit):0
  out.width=w;out.height=h+band
  ctx.drawImage(base,0,0)
  $('aurora').classList.toggle('on',frame&&aurora)
  $('aurora').setAttribute('aria-pressed',String(frame&&aurora))
  $('stamp').textContent=frame?'去掉相框':'加上相框'
  $('stamp').setAttribute('aria-pressed',String(frame))
  if(!frame)return
  const c=ctx
  c.save();c.scale(unit,unit)
  const W=w/unit,H=h/unit
  const bg=c.createLinearGradient(0,H,W,H+122)
  if(aurora){
   bg.addColorStop(0,'#143e47');bg.addColorStop(.31,'#163143');bg.addColorStop(.71,'#343055');bg.addColorStop(1,'#472a53')
   c.save()
   c.globalCompositeOperation='screen'
   for(let j=0;j<4;j++){
    const light=c.createLinearGradient(0,0,W,0)
    light.addColorStop(0,'#4d78df');light.addColorStop(.27,'#69ffdd');light.addColorStop(.42,'#7fcffa')
    light.addColorStop(.76,'#d07afe');light.addColorStop(1,'#64e6d1')
    c.fillStyle=light
    if(j>1){c.translate(0,H);c.scale(1,-1)}
    for(let k=0;k<W;k+=2){
     const t=k/W,f=.5+.5*Math.sin(t*11.1+j*1.23)
     const peak=34+92*f*f+48*Math.cos(17*t+1.3*j)**4
     c.globalAlpha=(j%2?.055:.09)*(.68+.32*Math.cos(k*.24))*(.64+.36*f)
     c.fillRect(k,0,2,peak)
     c.globalAlpha=.23
     c.fillRect(k,peak*.61,2,1.86)
    }
    if(j>1){c.scale(1,-1);c.translate(0,-H)}
   }
   c.restore()
   c.fillStyle='#d8ffff'
   for(let i=0;i<73;i++){
    const x=7+(i*143.73)%(W-14),y=12+(i*113.52)%104
    const r=1.32+(i%4)*.79
    if(i%7===0)twinkle(c,x,i%2?y:H-y,r*3.2)
    else circle(c,x,i%2?y:H-y,r*.44)
   }
  }else{
   bg.addColorStop(0,'#271722');bg.addColorStop(.58,'#391e28');bg.addColorStop(1,'#211826')
  }
  c.fillStyle=bg;c.fillRect(0,H-.6,W,124)
  const ink=aurora?'#bcfff6':'#ffdfa1',paper='#fff3da'
  c.strokeStyle=ink;c.lineWidth=1.35;c.strokeRect(17,17,W-34,H+87)
  for(const x of [17,W-17])for(const y of [17,H+104]){
   c.fillStyle=ink;twinkle(c,x,y,10)
  }
  c.fillStyle=ink
  c.save()
  c.translate(88,H+56)
  c.rotate(-.42);c.lineWidth=2.2
  c.beginPath();c.ellipse(0,0,22,22,0,0,Math.PI*2);c.stroke()
  c.beginPath();c.ellipse(0,0,35,9,0,0,Math.PI*2);c.stroke()
  c.rotate(.42);twinkle(c,0,0,17);twinkle(c,23,-23,7)
  c.restore()
  c.textBaseline='middle';c.font='600 27px "Microsoft YaHei",sans-serif'
  c.fillText('星夜号',139,H+45)
  c.font='15px Georgia, serif';c.fillText('N O Ë L   /   1 2 2 5',139,H+74)
  c.textAlign='center'
  c.font='500 34px "Microsoft YaHei",sans-serif'
  c.fillStyle=paper;c.fillText(label,W/2,H+57,W-536)
  c.textAlign='right';c.fillStyle=ink;c.font='20px Georgia, serif'
  c.fillText(issue,W-60,H+58)
  c.restore()
 }
 function take(title,earned=false){
  release();label=title
  $('aurora').hidden=!earned
  if(!earned)aurora=false
  const now=new Date(),pad=x=>String(x).padStart(2,'0')
  issue=now.getFullYear()+'  /  '+pad(now.getMonth()+1)+'  /  '+pad(now.getDate())
  const source=renderer.domElement
  base.width=source.width;base.height=source.height
  g.drawImage(source,0,0)
  paint();dialog.showModal();play('drawer')
 }
 $('aurora').onclick=()=>{aurora=!(aurora&&frame);frame=true;paint()}
 $('stamp').onclick=()=>{frame=!frame;paint()}
 $('backdrop').onclick=()=>dialog.close()
 $('savePrint').onclick=()=>{
  const current=++serial,name='星夜号 · '+label+'.png'
  out.toBlob(blob=>{
   if(!blob||current!==serial)return
   if(url)URL.revokeObjectURL(url)
   url=URL.createObjectURL(blob)
   const link=document.createElement('a');link.href=url;link.download=name
   document.body.append(link);link.click();link.remove()
  },'image/png')
 }
 dialog.onclose=()=>{
  base.width=base.height=out.width=out.height=1
  if(url){const old=url;setTimeout(()=>URL.revokeObjectURL(old),20000);url=null}
 }
 return {take}
}

