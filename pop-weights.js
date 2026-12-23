// Shared by the async decoder and the main-thread fallback. Only the x and
// y lanes can carry bone influences. Keep all four lanes in the glTF schema.
import marks from './pop-joints.json' with {type:'json'}
const {max,min,abs}=Math
const clamp=(x,lo=0,hi=1)=>min(hi,max(lo,x))
const ramp=(lo,hi,v)=>{const x=clamp((v-lo)/(hi-lo));return x*x*(3-2*x)}
const rigid='torso',skull='head',arms='arm',legs='leg'
export function regionFor(i,tag){
 const name=tag.slice(2).trim(),n=parseInt(tag,10)
 if(n===90)return 'charm'
 if(n===91)return skull
 if(i===7&&n>=80)return n===81||n===82?'wing':rigid
 if(i===17&&n>=80)return rigid
 if(i===5&&n>=80)return n===83?'cape':skull
 if(/Eyes and expression|Glazed eyes|Inlaid eyes|Amber stars|Snow eyes|Eyelights|Star gaze|Sideways glance/.test(name))return 'eyes'
 if(/tail|Tail fins/.test(name))return 'tail'
 if(i===53&&n===32)return 'tail'
 if(/\b[Ee]ars\b|Pigtails|dog bone/.test(name))return 'ear'
 if(i===8&&n===16)return 'ear'
 if(i===9&&n===17)return 'antler'
 if(i===11&&n===3)return 'wand'
 if((i===1&&n===41)||(i===2&&n===45)||(i===24&&n===39)||(i===43&&n===23)||(i===46&&n===20))return 'hat'
 if(i===3&&n===41)return rigid
 if(i===15&&(n===20||n===21))return rigid
 if(i===17)return n>=10&&n!==15?skull:rigid
 if(i===14&&n===18)return rigid
 if((i===20&&n===27)||i===22&&n===27||i===23&&n>=25||i===24&&n===32||i===19&&[22,23].includes(n)||i===21&&[21,26].includes(n))return rigid
 if(i>=40&&i<=46&&n>=23&&n<30)return rigid
 if(i>=47&&[25,26,27,29,36].includes(n))return rigid
 if(i>=47&&n===28)return legs
 if(i>=26&&i<=32&&n===3)return arms
 if(n>=10)return skull
 if(i===15&&n===2)return legs
 if(i===8&&n===4)return arms
 if(i===13&&n===2||i===21&&n===2)return 'mixed'
 if(i===25&&n===2)return arms
 if(i===18&&n===4)return arms
 if(i>=33&&i<=39&&[4,5].includes(n))return arms
 if(/Sleeves|sleeve|sleeves|Paws|paws|Mittens|Hug|White cuffs/.test(name))return i===3&&n===3?legs:arms
 if(/Shoes|Footwear|Slippers|Boots|boots|hem[s]$|feet|Feet|socks|Shoe embroidery|Trouser cuffs|hooves/.test(name))return legs
 if(i===2&&n===6)return legs
 if(i===12&&n===2)return 'mixed'
 if(n===1)return [2,4,5,9,11,19,24].includes(i)?'mixed':'pants'
 if(i===1&&n===4)return 'pants'
 return rigid
}
export function attachmentFrame(i,wide,y){
 if(i===1)return [.198,.727,0]
 if(i===3)return [.196,.762,0]
 if(i===8)return [.094,.773,0]
 if(i===9)return [.218,.667,0]
 if(i===15)return [.235,.748,.03]
 if(i===19)return [.18,.626,0]
 if(i===21)return [.239,.716,0]
 if(i===41)return [.158,.714,0]
 if(i>=47)return [.264,i===52?.709:.705,-.012]
 return [wide+.047,y+.355,0]
}

export const guideOf=entry=>marks[entry.id].map(x=>x*.01)
export function weightsFor(a,m,kind,id,guide,ear){
 const count=a.count
 const index=new Uint8Array(4*count),weight=new Uint8Array(4*count)
 const [neck,wide,shoulder,hip]=guide
 const pinned={torso:1,head:2,eyes:13,charm:12,hat:14}
 const bone=pinned[kind]
 // Firm ornaments keep their silhouettes. Flexible joints cross-fade into the
 // adjoining surface over a short band, so pile follows its own cloth panel.
 if(bone!=null){
  for(let j=0;j<index.length;j+=4){index[j]=bone;weight[j]=255}
 }else{
  for(let j=0,l=0;j<count;j++,l+=4){
   const x=a.getX(j)*m[0]+m[12],y=a.getY(j)*m[5]+m[13],z=a.getZ(j)*m[10]+m[14]
   const side=x<0?0:1,span=abs(x)
   let k=1,another=1,t=1
   if(kind==='arm'||kind==='wand'){
    k=3+side
    t=kind==='wand'?1:ramp(wide-.087,wide+.038,span+max(0,shoulder-y)*.54)
   }else if(kind==='wing'){
    k=10+side;t=ramp(.067,.136,span)
   }else if(kind==='mixed'&&span>wide-.012&&y>hip*.63&&z>-.22){
    k=3+side
    t=ramp(wide-.012,wide+.084,span)*ramp(hip*.63,hip*1.1,y)
    if(id===9)t*=ramp(.125,.252,span)
   }else if(kind==='pants'||kind==='mixed'||kind==='leg'){
    k=5+side
    // Upper thighs share the pelvis while the boot and its embroidery stay rigid.
    another=0
    const near=ramp(hip-.042,hip+.067,y)
    if(kind==='leg')t=1
    else if(y>hip+.011){k=1;t=near}
    else t=(1-near)*ramp(.004,.05,span)
   }else if(kind==='ear'||kind==='antler'){
    k=7+side;another=2
    t=kind==='antler'?.3:ramp(.009,.115,Math.hypot(abs(x)-ear[0],y-ear[1],z*.5))
    if(id===15&&span>.287)t=1
    if(id>=47)t*=ramp(.194,.297,span)
   }else if(kind==='tail'){
    k=9;another=0
    t=id===53?ramp(.26,.11,y):ramp(.085,.193,max(abs(z),span))
   }else if(kind==='cape'){
    k=2;t=ramp(.398,.557,y)
   }
   const v=Math.round(t*255)
   index[l]=k;index[l+1]=another
   weight[l]=v;weight[l+1]=255-v
  }
 }
 return {index,weight}
}
