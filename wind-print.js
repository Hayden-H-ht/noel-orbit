// Original linework after the kraft bag and die-cut style cards in the
// Between Places references. Keep the seven silhouettes distinct.
const TAU=Math.PI*2
function curl(c,x,y,s,q){
 c.save();c.translate(x,y);c.rotate(q)
 c.beginPath();c.moveTo(-1.3*s,.61*s)
 for(let i=0;i<=40;i++){
  const a=-1.57+i*.226,r=s*(1-.021*i)
  c.lineTo(Math.cos(a)*r,Math.sin(a)*r)
 }
 c.stroke();c.restore()
}
function arcText(c,word,cx,cy,r,bend,bottom=false){
 const dir=bottom?-1:1
 c.textAlign='center';c.textBaseline='middle'
 for(const [j,ch] of [...word].entries()){
  const a=(j/(word.length-1)-.5)*bend
  c.save();c.translate(cx+r*Math.sin(a),cy-dir*(r*Math.cos(a)))
  c.rotate(dir*a+.041*Math.sin(3*j+1.6));c.scale(.93,1+.08*Math.sin(j*4))
  c.fillText(ch,0,0);c.restore()
 }
}
export function windPaper(c,w,h){
 const tan=c.createLinearGradient(0,0,w*.7,h)
 tan.addColorStop(0,'#a27643');tan.addColorStop(.38,'#b58b52');tan.addColorStop(.73,'#bb955e');tan.addColorStop(1,'#966939')
 c.fillStyle=tan;c.fillRect(0,0,w,h)
 const ink='#fff6dd'
 c.lineJoin='round';c.lineCap='round'
 c.fillStyle=ink;c.strokeStyle=ink
 c.lineWidth=4
 for(let y of [30,56,h-29,h-53]){
  c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()
 }
 for(let x=0;x<w;x+=36){
  c.beginPath();c.moveTo(x,27);c.lineTo(x+18,49);c.lineTo(x+36,27);c.fill()
  c.beginPath();c.moveTo(x,h-26);c.lineTo(x+18,h-48);c.lineTo(x+36,h-26);c.fill()
 }
 for(let x=6;x<w;x+=72){
  curl(c,x,84,15,.04)
  curl(c,x,h-78,15,3.05)
 }
 for(const ox of [0,w/2,w]){
  c.save();c.translate(ox,h*.496)
  c.lineWidth=6;c.font='bold 52px Georgia'
  arcText(c,'HIRONO',0,36,140,2.35)
  c.beginPath();c.moveTo(-128,23);c.quadraticCurveTo(-84,-41,-48,-14)
  c.quadraticCurveTo(-18,-76,17,-33);c.quadraticCurveTo(52,-14,67,1)
  c.quadraticCurveTo(99,-46,129,29);c.quadraticCurveTo(-7,18,-128,23);c.stroke()
  for(let x of [-79,0,77])curl(c,x,64,19,-.14)
  c.lineWidth=2;c.font='900 23px Arial'
  c.strokeRect(-118,226,102,29);c.fillText('POP MART',-112,248,91)
  c.font='italic bold 25px Georgia';c.fillText('×   HIRONO',-2,248,124)
  c.restore()
 }
 for(const x of [.32,.68])for(const y of [.224,.782]){
  c.fillStyle='#643c1f';c.beginPath();c.arc(x*w,y*h,4,0,TAU);c.fill()
  c.strokeStyle='#d4ac6a';c.lineWidth=2;c.stroke()
 }
}
export function windShape(a){
 const r=(1+.055*Math.cos(a*3+.53)+.022*Math.sin(a*5)+.012*Math.cos(a*9))
 return [360+309*r*Math.cos(a)-29*Math.sin(a),500+431*r*Math.sin(a)]
}
function border(c,size,teeth=false){
 c.beginPath()
 for(let i=0;i<=108;i++){
  const [x,y]=windShape(i*TAU/108),r=size*(teeth&&i%2?.919:1)
  c.lineTo(360+(x-360)*r,500+(y-500)*r)
 }
 c.closePath()
}
function sign(c,id){
 const wolf=id===16||id===20||id===22,bird=id===19,ram=id===18,deer=id===21,bear=id===17
 const path=d=>c.stroke(new Path2D(d))
 c.save();c.translate(360,486)
 c.lineWidth=8
 for(const dir of [-1,1]){
  c.save();c.scale(dir,1)
  if(wolf){
   path('M52 -93 Q102 -147 164 -175 Q171 -92 124 -37 M85 -88 L143 -146 123 -71')
   if(id===22)for(let j=0;j<4;j++)path('M144 -146 l'+(30+7*j)+' '+(-88+8*j))
  }else if(ram){
   path('M113 -47Q151 -21 195 -17Q179 43 131 45 M131 -21 Q148 7 170 1')
   curl(c,44,-112,22,.65)
  }else if(deer){
   path('M85 -68 Q110 -104 89 -203 M100 -151 Q141 -177 147 -211 M98 -131 Q154 -126 179 -172 M117 -59 Q158 -92 184 -70 Q173 -26 139 -19')
  }else if(bear){
   path('M63 -86 C85 -171 183 -130 140 -44 M86 -85 Q123 -125 125 -65')
  }else path('M110 -50 Q149 -7 175 99 L196 168 Q150 151 123 33')
  c.restore()
 }
 c.beginPath()
 for(let i=0;i<119;i++){
  const t=i*TAU/118,r=1+(bird?.006:.034)*Math.sin(16*t)
  c.lineTo(Math.cos(t)*131*r,Math.sin(t)*115*r)
 }
 c.closePath();c.stroke()
 if(bird)path('M-46 -71Q10 -158 46 -71L0 -34Z')
 if(wolf||bear||bird)path('M-28 -75Q0 -61 27 -75 Q0 -26 -28 -75')
 path('M-104 10 Q-86 -58 -4 -34 Q83 -59 103 10 Q108 89 2 90 Q-95 89 -104 10Z')
 path('M-84 -9 l18 21 12 -34 15 21 20 -29 21 22 23 -24 20 32 12 -23 18 30 9 -15')
 c.lineWidth=6
 path('M-73 27 l38 10 M33 37 l38 -10 M-12 55 Q-2 50 10 55')
 c.beginPath();c.ellipse(-51,38,12,6,.16,0,TAU);c.ellipse(51,38,12,6,-.16,0,TAU);c.fill()
 for(let i=0;i<5;i++)for(let d of [-1,1]){
  c.beginPath();c.arc(d*(60+6*i),52+4*Math.sin(i*7),2.2,0,TAU);c.fill()
 }
 if(id===16||id===20||id===22)path('M-103 77 Q-97 124 3 158 Q104 114 100 78 M-85 120 L68 100')
 c.restore()
}
export function windCard(desc,back){
 const card=typeof document==='undefined'?new OffscreenCanvas(720,1000):document.createElement('canvas')
 if(card.width!==720||card.height!==1000){card.width=720;card.height=1000}
 const c=card.getContext('2d',{willReadFrequently:true}),dark=desc.rare
 const ink=dark?'#fcf6eb':'#793f27'
 c.fillStyle=dark?'#252124':'#cd9e61'
 border(c,1);c.fill();c.strokeStyle=ink;c.lineWidth=7
 c.lineJoin=c.lineCap='round'
 border(c,.924);c.stroke();border(c,.92,true);c.fillStyle=ink;c.fill()
 border(c,.834);c.fillStyle=dark?'#272428':'#d4ab75';c.fill();c.stroke()
 c.fillStyle=ink;c.textAlign='center'
 if(!back){
  c.font='bold 63px Georgia';arcText(c,'BETWEEN',360,430,221,1.94)
  c.font='bold 72px Georgia';arcText(c,'PLACES',352,528,242,1.77,true)
  sign(c,desc.legacyId)
 }else{
  c.font='bold 50px Georgia';c.fillText('HIRONO',360,345,378)
  c.font='bold 57px "Microsoft YaHei",sans-serif';c.fillText(desc.name,360,498,426)
  c.font='italic 40px Georgia';c.fillText(desc.en,360,556,388)
  for(let i of [-1,0,1])curl(c,360+54*i,627,14,0)
  c.font='25px "Microsoft YaHei"';c.fillText('星夜号 · 重绘卡',360,702)
 }
 return card
}
