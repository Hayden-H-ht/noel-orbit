// The original 23 IDs and their saved badge arrays stay untouched. Each new
// entry gets a performance, pantry preference, light motif and three notes.
import {POP_MART_CATALOG} from './pop-catalog.js'
import {perform,duration} from './duet-score.js'
export const firstPendant=23
export const friendId=x=>firstPendant+x.index-1
const entries=new Map(POP_MART_CATALOG.map(x=>[friendId(x),x]))
export const pendantOf=id=>entries.get(id)
const scores={
 // name, favourite, motif, note pattern, movement, tempo, signature
 '01-01':['打蛋拍',6,9,'024','stir',4,.78],
 '01-02':['牛仔礼',2,2,'035','salute',2,.9],
 '01-03':['甩甩尾',0,8,'247','tail',3,.88],
 '01-04':['莓果抱',0,0,'420','hug',2,.83],
 '01-05':['怪兽步',1,10,'134','stomp',4,.75],
 '01-06':['闪电跑',2,13,'457','sprint',6,1],
 '01-07':['飞向星空',1,10,'047','flight',2,1],
 '02-01':['响铃跳',6,0,'742','bell',4,.96],
 '02-02':['小鹿踏雪',4,3,'357','stomp',3,.91],
 '02-03':['姜饼摇',5,1,'013','hug',3,.7],
 '02-04':['许愿星',1,11,'147','wand',3,.95],
 '02-05':['雪糕转',6,13,'241','twirl',3,.65],
 '02-06':['圣诞礼',0,12,'420','bow',2,.86],
 '02-07':['碰杯舞',3,7,'035','stir',3,.85],
 '02-08':['脆饼舞',5,1,'520','pretzel',3,.83],
 '02-09':['礼物蹦',3,14,'625','surprise',3,.78],
 '02-10':['叮当鹿',2,3,'472','wreath',2,.85],
 '02-11':['松枝摇',1,4,'641','pine',4,.94],
 '03-01':['扑扑抱',6,8,'321','hug',3,1],
 '03-02':['派对步',0,7,'145','twirl',4,.8],
 '03-03':['羊毛跳',6,0,'257','bounce',2,.95],
 '03-04':['追月亮',4,6,'641','tail',4,1],
 '03-05':['围裙舞',2,1,'350','curtsy',3,.94],
 '03-06':['套圈圈',5,2,'372','lasso',3,.92],
 '03-07':['小鸭划水',2,5,'123','paddle',3,.83],
 '04-01':['悄悄看',1,6,'021','peek',2,.84],
 '04-02':['直拳舞',2,3,'445','boxer',4,.9],
 '04-03':['逆风步',4,10,'712','slide',3,.94],
 '04-04':['星夜转',3,11,'246','twirl',2,.65],
 '04-05':['点头礼',6,12,'027','bow',3,.8],
 '04-06':['蹦蹦脚',0,0,'532','stomp',5,.82],
 '04-07':['飞扑接星',5,14,'704','leap',2,1],
 '05-01':['浓缩旋',4,6,'420','swirl',2,.76],
 '05-02':['摇西柚',2,0,'012','shake',4,.93],
 '05-03':['冰茶步',1,13,'315','slide',2,.77],
 '05-04':['摩卡搅拌',5,1,'541','stir',3,.96],
 '05-05':['焦糖转',0,7,'024','swirl',3,1],
 '05-06':['奶泡跳',6,5,'037','bounce',4,.89],
 '05-07':['椰风舞',1,11,'246','paddle',2,.82],
 '06-01':['狮子吼',5,8,'047','roar',2,.95],
 '06-02':['迷宫跳',0,0,'142','zigzag',4,.85],
 '06-03':['狼尾步',4,12,'257','tail',2,.83],
 '06-04':['滑冰圈',1,13,'432','slide',4,1],
 '06-05':['云朵步',6,7,'135','bounce',3,.75],
 '06-06':['樱桃摇',0,14,'743','shake',3,.8],
 '06-07':['芭蕾旋',3,1,'024','ballet',2,.93],
 '07-01':['珍珠潜游',1,11,'247','mermaid',2,.95],
 '07-02':['蛙泳',2,5,'032','swim',3,.86],
 '07-03':['海边午睡',6,6,'210','nap',2,.79],
 '07-04':['冲浪转向',0,11,'235','surf',2,.96],
 '07-05':['晒太阳',2,3,'074','sun',3,.94],
 '07-06':['水手礼',3,10,'652','salute',3,.84],
 '07-07':['夏日摇摆',4,13,'017','hula',4,.94]
}
for(const [sku,s] of Object.entries(scores))s[3]=Array.from(s[3],Number)
if(entries.size!==53||POP_MART_CATALOG.some(x=>!scores[x.id]))throw Error('挂件互动设置不全')
export const pendantAct=entry=>scores[entry.id]

const {PI,sin,cos}=Math,tau=2*PI
const smooth=x=>(x=Math.min(1,Math.max(0,x)),x*x*(3-2*x))
const turn=(u,a,b)=>tau*smooth((u-a)/(b-a))
const pulse=(t,c,r)=>Math.exp(-(((t-c)/r)**2))
const leap=x=>{const a=x-Math.floor(x);return 4*a*(1-a)}
export function performPendant(id,time,encore){
 const entry=pendantOf(id),score=scores[entry.id]
 const [,fav,motif,notes,style,n,A]=score
 const u=(time%duration)/duration,r=tau*u,t=n*r
 const k=sin(t),s=sin(r),s2=sin(r*2),c=cos(t),sw=sin(t/2),h=leap(u*n)
 const intro=smooth(u/.11)*(1-smooth((u-.85)/.15)),beat=sin(t-.24)
 const dir=(entry.index%2?1:-1)
 // The torso path and the joint score are independent. Lead with the shoulders
 // and counter-swing the free foot. Secondary motion follows the impact.
 const p=perform(-1,time,false)
 p.nod=.053*k;p.turn=.078*s2;p.lean=.056*beat;p.ear=.082*sin(t-.57)
 p.tail=.21*sin(t-.42);p.lift=.24+.11*k;p.kick=.29*k;p.arms=.18+.16*c
 p.y=.018*(1-c);p.roll=.037*s;p.yaw=.09*s;p.reach=0;p.sway=0
 switch(style){
 case 'stir':
  p.lift=.92+.18*c;p.arms=.22+.32*k;p.turn=.21*k;p.nod=.12+.09*c
  p.sway=.49*k;p.x=.034*k;p.y+=.02*cos(t-.24);p.kick=.22*beat
  if(entry.id==='02-07'){p.wave=1.09*pulse(u,.63,.115);p.lean+=.13*s2}
  break
 case 'salute':
  p.wave=(1.5+.19*sin(t*2))*smooth(u/.129)*(1-smooth((u-.46)/.19))
  p.turn=-.229*intro;p.lift=.12;p.nod=.29*pulse(u,.69,.088)-.104*pulse(u,.31,.1)
  p.hat=.18*pulse(u,.73,.12);p.y+=.052*leap(u*2);p.kick=.38*s2;p.roll=.103*s;break
 case 'tail':
  p.yaw=.91*sin(r)-turn(u,.26,.71);p.turn=.26*sin(t);p.tail=.65*sin(t*2)
  p.ear=.22*beat;p.kick=.65*sin(t*2);p.x=.116*sin(r);p.y=.062*h;p.arms=.41;break
 case 'hug':
  p.z=.13*intro;p.y+=.065*h;p.pitch=-.085*intro;p.roll=.19*sw
  p.lift=.34+1.06*intro;p.reach=.64*intro*(.86+.14*k);p.arms=.54-.49*intro
  p.ear=.15*beat;p.nod=-.114*intro;p.tail=.54*sin(t*2);p.blink=pulse(u,.56,.186);break
 case 'stomp':
  p.y=.082*h-.023*(1-h)**5;p.roll=.11*k;p.pitch=.05+.048*c;p.yaw=.28*sw
  p.x=.065*sw;p.kick=.96*k;p.lift=.37;p.arms=.57+.22*beat;p.ear=-.23*c;p.nod=.115*c;break
 case 'sprint':
  p.x=.177*s;p.y=.042*leap(u*n*2);p.yaw=.99*cos(r);p.pitch=.28*intro
  p.kick=1.14*k;p.sway=-1.15*k;p.arms=.27;p.lift=.13;p.lean=-.13*s;p.turn=-.27*cos(r);break
 case 'flight':
  p.x=.14*s;p.y=.116*s2;p.yaw=.81*cos(r);p.pitch=.32*s2+.29*intro
  p.roll=.29*s;p.wing=.5+.49*k;p.lift=1.17*intro;p.arms=.6;p.kick=.45*k;p.nod=-.19*intro;break
 case 'bell':
  p.x=.054*s2;p.y=.127*h-.013*(1-h)**3;p.ear=-.24*c;p.roll=.25*k
  p.lean=-.14*beat;p.arms=.49+.29*beat;p.turn=.22*s;p.kick=.44*sw;break
 case 'wand':
  p.wave=1.45*intro;p.turn=.22*sw;p.nod=-.17*intro;p.roll=.2*k;p.yaw=.44*s;p.y=.068*h
  p.arms=.21;p.kick=.58*k;p.ear=.17*sin(t-.45);break
 case 'twirl':case 'swirl':
  p.yaw=turn(u,.122,.817)*dir;p.x=.082*s;p.y=.061*h;p.arms=.57+.22*sw
  p.ear=.19*beat;p.lift=.32+.55*intro;p.roll=.142*s2;p.kick=.61*k
  if(style==='swirl'){p.lean=.166*k;p.reach=.49*intro;p.pitch=.096*cos(t)}
  break
 case 'bow':case 'curtsy':
  p.pitch=.427*pulse(u,.537,.125);p.turn=.23*s2;p.lean=.137*sw
  p.arms=.47+.45*intro;p.nod=.24*pulse(u,.52,.139);p.ear=.146*beat
  p.y=.049*h-.051*pulse(u,.51,.115);p.kick=.15*k
  if(style==='curtsy'){p.yaw=.39*s2;p.kick=.55*intro;p.sway=.22*sw}
  break
 case 'pretzel':
  p.turn=.25*s2;p.y=.066*h;p.arms=0;p.lift=0;p.kick=.47*k;p.tail=.56*sin(2*t)
  p.ear=.25*sin(t-.84);p.roll=.24*k;p.nod=.111*c;p.yaw=.72*s;p.reach=0;break
 case 'surprise':case 'leap':
  p.y=.186*leap(u*2)-.023*c;p.x=.098*s;p.arms=.9*h;p.kick=.9*s2
  p.roll=.19*s2;p.nod=.132*c;p.lift=h;p.ear=.23*beat
  if(style==='leap'){p.pitch=-turn(u,.2,.66);p.y+=.038*intro}
  else p.yaw=turn(u,.345,.734)
  break
 case 'wreath':
  p.yaw=turn(u,.13,.376)/2+turn(u,.657,.903)/2
  p.y=.084*h;p.roll=.116*sin(t*2);p.pitch=-.127*k;p.ear=.22*beat;p.nod=.106*c;p.kick=.54*k;break
 case 'pine':
  p.turn=.182*s;p.y=.048*h;p.yaw=.61*sw;p.roll=.205*k;p.kick=.63*k;p.tail=.45*beat;p.lift=.61;p.arms=.43+.23*beat;break
 case 'bounce':
  p.y=.129*h-.018*(1-h)**4;p.x=.092*s2;p.roll=.116*k;p.ear=-.215*c;p.arms=.89*h
  p.kick=.58*beat;p.nod=.147*c;p.turn=.213*sw;break
 case 'lasso':
  p.wave=(1.15+.42*c)*intro;p.sway=.5*k;p.turn=.23*beat
  p.x=.108*s;p.y=.076*h;p.kick=.62*beat;p.roll=.17*sw;p.yaw=-turn(u,.43,.85);break
 case 'paddle':case 'swim':case 'mermaid':
  p.y=.078*s2;p.x=.159*s;p.yaw=.84*cos(r);p.pitch=(style==='swim'?.56:.24)*intro-.215*c
  p.roll=.17*k;p.arms=.42+.52*c;p.lift=.56+.5*k;p.sway=.42*beat;p.kick=.81*sin(2*t);p.ear=.13*beat
  if(style==='mermaid'){p.tail=.65*sin(t*2-.49);p.pitch=-.27*c;p.nod=-.105;p.roll=.36*s2}
  break
 case 'peek':
  p.lift=1.21*intro;p.arms=.16;p.reach=.73*intro;p.turn=.37*sw;p.blink=pulse(u,.475,.178)
  p.x=.077*sw;p.nod=.109*k;p.lean=.17*s;p.roll=.14*sw;p.pitch=.17*intro;break
 case 'boxer':
  p.lift=1.13;p.arms=.225;p.reach=.3+.23*c;p.sway=.42*k;p.nod=.111*c;p.turn=.23*beat
  p.z=.094*(k*k);p.yaw=.36*k;p.kick=.4*k;p.y=.044*h;p.lean=.12*beat;break
 case 'slide':
  p.x=.169*s;p.y=.024+.044*sw;p.roll=.266*s2;p.yaw=.63*cos(r)
  p.arms=.82;p.kick=.91*sw;p.lean=-.173*s2;p.ear=.119*beat;break
 case 'shake':
  p.lift=.75+.27*beat;p.arms=.4;p.turn=.34*k;p.lean=.19*beat;p.sway=.5*k;p.reach=.49
  p.roll=.17*sw;p.y=.066*h;p.x=.064*sw;p.kick=.51*k;break
 case 'roar':
  p.y=.087*h;p.arms=.61+.44*intro;p.tail=.43*beat;p.turn=.23*sw;p.kick=.67*k
  p.lift=.42*intro;p.z=.16*pulse(u,.5,.115);p.nod=-.28*intro+.163*k;p.ear=.24*beat;break
 case 'zigzag':
  p.x=.153*Math.tanh(2*sw);p.y=.121*h;p.ear=-.29*c;p.yaw=.54*cos(t/2)
  p.arms=.61*h;p.kick=.71*beat;p.roll=.18*sw;p.nod=.13*c;break
 case 'ballet':
  p.arms=.22+.74*intro;p.lift=.92*intro;p.kick=.84*pulse(u,.52,.247)
  p.y=.117*intro+.023*s2;p.yaw=2*turn(u,.175,.809);p.roll=.095*sw;p.ear=.144*beat;p.nod=-.138*intro;break
 case 'nap':
  p.pitch=-.36*intro;p.roll=.31*sw;p.lift=.86*intro;p.reach=.48*intro;p.blink=intro
  p.y=.043*k;p.lean=.19*s;p.nod=.153*k;p.ear=.13*beat;p.kick=.16*sw;break
 case 'surf':
  p.x=.173*s;p.y=.082*s2;p.yaw=.89*cos(r);p.pitch=.18+.111*s2;p.roll=.34*s2
  p.lean=.13*s;p.arms=.91;p.kick=.61*sw;p.ear=.158*beat;p.turn=-.24*cos(r);break
 case 'sun':
  p.nod=-.182*intro;p.wave=(1.32+.21*k)*intro;p.arms=.47;p.pitch=-.12*intro
  p.x=.076*s;p.roll=.17*s2;p.turn=.29*sw;p.ear=.17*beat;p.kick=.48*k;break
 case 'hula':
  p.x=.084*k;p.roll=.186*beat;p.y=.046*h;p.yaw=.51*sw;p.arms=.65+.25*k
  p.lean=-.24*k;p.lift=.63;p.sway=.61*beat;p.ear=.204*sin(t-.68);p.kick=.55*sw;break
 }
 p.x*=A;p.y*=A;p.roll*=A
 if(encore){
  const b=sin(PI*u)
  p.lift+=.22*b;p.nod+=.056*sin(t*2);p.arms+=.23*b
  p.y+=.057*b;p.z+=.089*b;p.ear+=.096*sin(t*2);p.lean+=.128*b*s2
 }
 return p
}
