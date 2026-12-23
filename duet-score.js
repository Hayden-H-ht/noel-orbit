const {PI,cos,sin}=Math,tau=PI*2
const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x))

// Name on the play rail, favourite from the pantry, visual motif, and three playable notes.
import {sweets} from './pantry.js'
export const menus=sweets.map(item=>item.name)
export const acts=[
 ['花瓣跳',0,0,[0,2,4]],['太妃舞',2,1,[1,3,5]],['小敬礼',1,2,[0,4,7]],['旋转木马',6,3,[4,5,7]],
 ['翻滚抱抱',4,4,[0,1,4]],['吹泡泡',0,5,[2,3,4]],['月牙梦',3,6,[4,2,0]],['卷云朵',6,7,[2,4,5]],
 ['追尾巴',5,8,[0,3,5]],['抛贝雷帽',2,9,[1,4,6]],['振翅飞',1,10,[1,2,5]],['游极光',3,11,[2,4,7]],
 ['月下读书',5,12,[5,4,2]],['冰上滑',6,13,[3,2,0]],['栗子翻转',2,14,[4,6,7]],['弹琴',3,15,[0,2,7]],
 ['望远方',1,12,[1,3,4]],['初雪',6,13,[5,3,1]],['踏金云',2,10,[2,4,6]],['乘风',0,4,[0,2,5]],
 ['篝火舞',4,1,[5,4,0]],['拾珍珠',5,5,[4,5,6]],['等星落',3,11,[7,4,0]]
]
export const pitches=[523.25,587.33,659.26,698.46,783.99,880,987.77,1046.5]
export const tune=[0,2,4,5,7,5,4,2,1,3,5,6,7,4,2,0]
export const duration=3.84
const hop=t=>{const u=t-Math.floor(t);return 4*u*(1-u)}
const turn=(t,first,last)=>tau*smooth((t-first)/(last-first))
const pulse=(t,p,w)=>Math.exp(-(((t-p)/w)**2))

// Positions are in the unscaled hand space. Local joints are applied after the body path.
export function perform(id,time,encore=false){
 const t=time%duration,u=t/duration,a=u*tau
 const h=hop(u*4),sw=sin(a*2),fast=sin(a*8),lilt=sin(a*4)
 const p={x:0,y:0,z:0,pitch:0,yaw:0,roll:0,nod:0,lean:0,turn:0,arms:0,lift:0,kick:0,ear:0,tail:0,wave:0,hat:0,wing:0,blink:0,key:-1,press:0}
 switch(id){
 case 0: { // Two small hops, ears following the landing, then a smiling tilt.
  const bounce=hop(Math.min(u*3,2)),land=pulse(u,.332,.038)+pulse(u,.666,.049)
  const smile=pulse(u,.813,.092)
  p.x=.064*sin(a);p.y=.1*bounce-.013*land+.014*smile
  p.roll=.093*sw;p.kick=.62*sin(a*3)*(1-smile)
  p.ear=-.21*sin(a*3-.29)*(1-smile)+.17*land+.099*fast*smile
  p.arms=.68*bounce+.17*smile;p.lift=.42*bounce+.84*smile
  p.lean=.118*sw+.19*smile;p.nod=.095*land-.125*smile
  p.tail=.25*fast;p.blink=smooth((u-.734)/.04)*(1-smooth((u-.872)/.046))
  break
 }
 case 1:
  p.yaw=turn(u,.118,.78)+.15*sw;p.x=.08*sin(a);p.y=.033*lilt
  p.lean=.1*fast;p.tail=.32*lilt;p.arms=.41+.2*sw;p.roll=.11*sw;p.kick=.74*lilt;break
 case 2:
  p.lean=.11*sw;p.turn=-.12;p.nod=.21*pulse(u,.66,.084)
  p.wave=(1.68+.14*lilt)*smooth(u/.1)*(1-smooth((u-.56)/.18))
  p.y=.012*sw;p.roll=-.055*sw;p.ear=.07*fast;break
 case 3:
  p.lean=.158*lilt;p.nod=.058*fast;p.ear=.19*fast;p.turn=.145*sw
  p.y=.072*h;p.arms=.27+.21*sw;p.kick=.31*sw;p.roll=.063*sin(a);break
 case 4:
  p.x=.14*sin(a);p.roll=-turn(u,.085,.42)+turn(u,.58,.915)
  p.y=.032+.036*cos(2*a);p.lift=.48;p.blink=Math.pow(sw,6);p.kick=.48*sw;break
 case 5:
  p.x=.079*cos(a);p.y=.069*sw;p.z=.05*sin(a);p.ear=.145*fast;p.nod=.15*lilt
  p.arms=.31+.28*sw;p.tail=.29*sw;p.roll=-.2*sin(a);break
 case 6:
  p.roll=.34*sin(a);p.y=.03*sw;p.pitch=-.22;p.blink=smooth(u/.08)*(1-smooth((u-.8)/.19))
  p.lean=.18*sin(a);p.ear=.042*fast;p.tail=.18*sw;p.lift=.44;p.nod=.08*sw;break
 case 7:
  p.y=.079*sw;p.x=.105*sin(a);p.yaw=-turn(u,.16,.84);p.roll=.18*sw
  p.arms=.5+.25*lilt;p.kick=.67*sw;p.ear=.12*lilt;break
 case 8:
  p.yaw=.54*sin(a)-turn(u,.24,.71);p.turn=.26*sw;p.tail=.45*fast;p.ear=.16*lilt
  p.kick=.8*fast;p.x=.104*sin(a);p.y=.04*h;p.nod=.074*lilt;p.arms=.34;break
 case 9:
  p.hat=1.28*h;p.nod=-.11*h+.054*lilt;p.y=.032*(1-h)-.047
  p.lean=.08*sw;p.lift=.25*h;p.arms=.38*(1-h);p.blink=.8*(1-h)**6;break
 case 10:
  p.wing=.55*fast+.37;p.arms=.58+.2*fast;p.y=.071*sw;p.x=.094*sin(a)
  p.yaw=.87*cos(a);p.roll=.25*sin(a);p.pitch=.14+.1*sw;p.tail=.31*lilt;p.kick=.48*sw;break
 case 11:
  p.x=.14*sin(a);p.y=.072*sw;p.yaw=.87*cos(a);p.pitch=-.31*cos(a*2);p.roll=.13*sw
  p.hat=.59*lilt;p.ear=.23*lilt;p.tail=.41*lilt;p.lift=.66;p.arms=.25;break
 case 12:
  p.turn=.47*sw;p.yaw=.42*sw;p.y=.036*lilt;p.wing=.6*fast+.4;p.arms=.43+.22*fast
  p.lean=.19*cos(a*2);p.ear=.08*lilt;p.nod=.09*fast;break
 case 13:
  p.x=.149*sin(a);p.roll=.33*sw;p.y=-.041+.051*(1-cos(a*2));p.yaw=.52*cos(a)
  p.ear=.17*lilt;p.arms=.78;p.kick=.85*sw;p.lean=-.119*sw;break
 case 14:
  p.pitch=-turn(u,.23,.72);p.y=.13*sin(PI*u)**2-.031;p.roll=.2*sw
  p.kick=.74*sw;p.wave=.64*h;p.nod=-.06*lilt;p.arms=.28;break
 case 15:
  p.key=tune[Math.floor(u*16)%16];p.press=1-(u*16)%1;p.nod=.12+.082*fast
  p.lift=.69+.09*fast;p.arms=-.11+.09*fast;p.lean=.093*lilt;p.turn=.135*sw
  p.y=.014*fast;p.roll=.074*sw;p.kick=.58*lilt;p.tail=.19*sw;break
 case 16:p.yaw=.92*sin(a);p.pitch=-.12+.12*sw;p.x=.054*sw;p.y=.012*lilt;p.roll=.103*sw;break
 case 17:p.x=.043*sin(a);p.roll=.17*sw;p.y=.045*cos(a);p.yaw=.28*lilt;p.pitch=-.16*cos(a);break
 case 18:p.x=.105*sw;p.y=.11*h-.018;p.yaw=-turn(u,.3,.77);p.roll=.17*sw;break
 case 19:p.x=.147*sin(a);p.y=.051*sw;p.pitch=.17*sw;p.yaw=.51*cos(a);p.roll=.26*sin(a);break
 case 20:p.y=.055*h;p.roll=.21*lilt;p.pitch=.085*fast;p.yaw=.37*sw;p.x=.054*sw;break
 case 21:p.y=-.048*cos(a*2);p.pitch=.28*cos(a*2);p.roll=.146*sw;p.z=.06*cos(a);p.yaw=.46*sin(a);break
 case 22:p.y=.062*sw;p.yaw=turn(u,.19,.835);p.roll=.09*sin(a);p.pitch=-.22+.12*sw;p.x=.076*sin(a);break
 }
 if(encore){
  const swell=Math.sin(PI*clamp(time/duration))
  p.y+=.041*swell;p.z+=.14*swell;p.ear+=.064*fast;p.lift+=.15*swell;p.arms+=.34*swell
  if(id>=16)p.roll+=.17*swell*fast
 }
 return p
}

