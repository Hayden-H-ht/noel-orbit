// The same wrapping recipe runs offscreen and in single-threaded browsers.
const {PI,cos,sin}=Math,tau=2*PI
export const families=[
 ['#a31026','#570b1d','#ffcd76',0xffc35b,0x730d25],
 ['#0b596b','#083047','#fdeccb',0xffecc0,0x0b4451],
 ['#cc7b34','#934324','#ffeea7',0xae1c30,0x872328],
 ['#175542','#092e32','#f6cc77',0xe64839,0x833229],
 ['#ffdfa9','#eab573','#a42638',0xb51a32,0x74152c],
 ['#f29aa2','#8e3c59','#ffe8ef',0xffc1d2,0x6c2546],
 ['#71b8c5','#24566b','#e9fbff',0xb7ecff,0x16425a],
 ['#efc46f','#9a5628','#fff1b6',0xffd86b,0x6d321e],
 ['#9d87d3','#4b356f','#f0e6ff',0xd8b8ff,0x372454],
 ['#d886b6','#703a65','#ffe4f4',0xffb8dd,0x54264d],
 ['#6ab28d','#275b4b','#e2ffe9',0xb5f1c2,0x1d4639],
 ['#ef916d','#843f34','#ffe4d6',0xffb08d,0x5a251f]
]
function starPath(c,x,y,r,n=4,inner=.3,a=-PI/2){
 c.beginPath()
 for(let j=0;j<n*2;j++){
  const k=j%2?r*inner:r,t=a+j*PI/n
  c.lineTo(x+k*cos(t),y+k*sin(t))
 }
 c.closePath()
}
export function giftPaper(c,k){
 const [ink,base,foil]=families[k]
  c.scale(2,2)
  const g=c.createLinearGradient(0,0,400,530)
  g.addColorStop(0,ink);g.addColorStop(.4,ink);g.addColorStop(1,base)
  c.fillStyle=g;c.fillRect(0,0,512,512)
  for(let j=0;j<2;j++){
   c.save();c.translate(256,256);c.rotate(PI*j/2);c.translate(-256,-256)
   for(let x=0;x<512;x+=128){
    if(k===2||k===3)for(const [dx,w,col] of [[10,28,'#1a0b1d32'],[43,6,'#170b1348'],[8,3,'#f8dd7b88'],[71,9,'#ffc07336'],[40,1.4,'#ffefa494']]){
     c.fillStyle=col;c.fillRect(x+dx,0,w,512)
    }
    else{c.fillStyle='#fffeec08';c.fillRect(x,0,64,512)}
   }
   for(const [x,w] of [[11,2],[18,1.6],[494,1.6],[499,2]]){
    c.fillStyle=foil+'99';c.fillRect(x,0,w,512)
   }
   c.restore()
  }
  c.lineCap='round'
  for(let j=0;j<6;j++)for(let i=0;i<6;i++){
   c.save();c.translate((i+.5)*512/6,(j+.5)*512/6)
   c.fillStyle=foil+'b8';c.strokeStyle=foil+'94';c.lineWidth=1.8
   if((j+i)%2){
    starPath(c,0,0,8.7,4,.31);c.fill()
    for(let a=0;a<4;a++){c.rotate(PI/2);c.fillRect(11,-1.15,2.3,2.3)}
   }else if(k===1||k===4){
    for(let a=0;a<6;a++){
     c.rotate(PI/3);c.beginPath();c.moveTo(0,0);c.lineTo(20,0);c.moveTo(12,0);c.lineTo(16,-5);c.moveTo(12,0);c.lineTo(16,5);c.stroke()
    }
   }else if(k===0){
    starPath(c,0,0,18,5,.49);c.stroke()
    c.beginPath();c.ellipse(0,0,24,8,-.44,0,tau);c.stroke();starPath(c,0,0,8,5,.45);c.fill()
   }else{
    c.rotate(PI/4)
    c.strokeRect(-7,-7,14,14)
   }
   c.restore()
  }
  let seed=277
  for(let n=0;n<16000;n++){
   seed=(1664525*seed+1013904223)>>>0
   c.fillStyle=seed%2?'#ffffff0e':'#0000100d'
   c.fillRect((seed>>>7)%512,seed>>>23,1.8,.8)
  }
}
