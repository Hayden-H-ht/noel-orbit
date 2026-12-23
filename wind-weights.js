import {loopAnchor,addWindLoop} from './wind-loop.js'

// Anchor measurements in the coordinates of the seven original sewing
// patterns. Order matches the album and includes the secret at index 6.
// top, sole, mm, sleeve x/y, foot x, cheek y/depth, left/right eye y.
const pattern=[
 [32,771,141,183,506,85,326,178,336,322],
 [45,769,135,173,529,85,332,184,336,333],
 [51,757,140,172,555,83,330,168,333,335],
 [30,775,143,171,554,79,332,155,342,341],
 [31,772,145,196,527,82,338,180,350,349],
 [38,754,141,199,526,85,338,181,332,340],
 [55,770,135,166,560,72,380,159,370,371]
]
export function windPattern(id){
 const i=id-16,[top,sole,height,ax,ay,leg,face,z,left,right]=pattern[i]
 const m=.001*height/(sole-top)
 const shoulder=ay-[47,59,53,71,58,47,53][i]
 const neck=face+[97,99,97,99,99,104,76][i]
 const foot=sole-[163,149,132,152,106,108,105][i]
 const mx=[-5,4,0,7,-3,-5,0][i]
 const lip=face+[41,43,46,51,47,42,30][i]
 const v=(x,y,depth)=>[m*x,m*(sole-y),depth*m]
 const roots=[
  v(0,sole,0),v(0,neck,8),
  v(-ax*.86,shoulder,19),v(ax*.86,shoulder,19),
  v(-leg,foot,12),v(leg,foot,12),
  v(i===6?-50:-56,left,z),v(i===6?50:56,right,z),loopAnchor(id)
 ]
 return {i,m,ax,neck,shoulder,foot,sole,z,left,right,roots,mouth:v(mx,lip,z+13)}
}
function ramp(x){
 if(x<=0)return 0
 if(x>=1)return 1
 return x*x*(3-2*x)
}
export async function dressWind(out,id,pause){
 const {json,views}=out
 if(id===21)separateTail(out)
 const pattern=windPattern(id),seen=new Set()
 const {i,m,ax,neck,shoulder,foot,sole,z,left,right}=pattern
 function attribute(data,normalized){
  const bufferView=views.push(data.buffer)-1
  json.bufferViews.push({buffer:0,byteLength:data.byteLength,target:34962,byteStride:4})
  return json.accessors.push({bufferView,componentType:5121,type:'VEC4',count:data.length/4,normalized})-1
 }
 for(const node of json.nodes){
  if(node.mesh==null||seen.has(node.mesh))continue
  seen.add(node.mesh)
  const sx=node.scale[0]/m,ox=node.translation[0]/m,oy=sole-node.translation[1]/m,oz=node.translation[2]/m
  for(const prim of json.meshes[node.mesh].primitives){
   const a=json.accessors[prim.attributes.POSITION]
   if(a.componentType!==5123||json.bufferViews[a.bufferView].byteStride!==8)throw Error('风止之处尺寸不匹配')
   const pts=new Uint16Array(views[a.bufferView],a.byteOffset||0,4*a.count)
   const joints=new Uint8Array(pts.length),weights=new Uint8Array(pts.length)
   const name=json.materials[prim.material].name||''
   const portrait=/雀斑彩绘|刘海|眼睛|Gloss|Portrait|Satin/.test(name)
   const hood=/Cowl|环形展开/.test(name)
   const values=new Float64Array(4),list=[1,2,4,0]
   for(let j=0;j<pts.length;j+=4){
    const x=ox+sx*pts[j],y=oy-sx*pts[j+1],depth=oz+sx*pts[j+2]
    const side=x>0?1:0,width=Math.abs(x)
    let a=0,b=0,value=0
    if(portrait||hood||y<neck-50){
     a=1
     if(portrait&&depth>z-61){
      // The inset sockets are angled toward the bridge. Taper the
      // falloff radially so a blink never pinches the nose or cheeks.
      const x0=width-(i===6?50:56)
      const y0=y-(side?right:left)+x0*4.4/(i===6?22:26)
      const r=(x0*x0/1849+y0*y0/961)
      b=6+side
      value=ramp((1-r)/.632)
     }
    }else{
     const head=ramp((neck+33-y)/83)
     const arm=ramp((width-ax*.61)/(ax*.46))*ramp((y-shoulder+38)/81)*ramp((137-Math.abs(depth-14))/80)
     const kick=ramp((y-foot+31)/83)*ramp(width/40)
     // A continuous blend at the shoulder keeps knitted yokes intact.
     const body=(1-head)*(1-kick)
     const sleeve=arm*body
     const trunk=body-sleeve
     values[0]=head;values[1]=sleeve;values[2]=kick*(1-head);values[3]=trunk
     list[1]=2+side;list[2]=4+side
     let first=0,second=1
     if(values[second]>values[first]){first=1;second=0}
     for(let n=2;n<4;n++){
      if(values[n]>values[first]){second=first;first=n}
      else if(values[n]>values[second])second=n
     }
     a=list[first];b=list[second]
     value=values[second]/(values[first]+values[second])
    }
    const w=Math.round(value*255)
    if(w===255){joints[j]=b;weights[j]=255}
    else{joints[j]=a;weights[j]=255-w;if(w){joints[j+1]=b;weights[j+1]=w}}
    if(pause&&(j&65535)===0)await pause()
   }
   prim.attributes.JOINTS_0=attribute(joints,false)
   prim.attributes.WEIGHTS_0=attribute(weights,true)
  }
 }
 addWindLoop(out,id)
 return out
}

// In the Pearl source the two knot tails are coincident instances. Keep
// the original left tail and give the right tail its own gently pulled,
// twisted path. They remain attached to the same loop at the top.
function separateTail({json,views}){
 const nodes=json.nodes.filter(n=>n.mesh!=null)
 const second=nodes.find((n,i)=>nodes.slice(0,i).some(o=>o.mesh===n.mesh))
 if(!second)return
 const copy=JSON.parse(JSON.stringify(json.meshes[second.mesh]))
 second.mesh=json.meshes.push(copy)-1
 copy.name='Double cord · right tail'
 for(const p of copy.primitives){
  const a=json.accessors[p.attributes.POSITION],src=new Uint16Array(views[a.bufferView],a.byteOffset||0,4*a.count)
  const dest=src.slice(),unit=.001/second.scale[0]
  const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity]
  for(let i=0;i<dest.length;i+=4){
   const t=(src[i+2]-a.min[2])/(a.max[2]-a.min[2])
   dest[i]=Math.round(src[i]-(.22+2.56*t+.34*Math.sin(t*6.28))*unit)
   dest[i+1]=Math.round(src[i+1]+(.12+.81*t)*unit)
   for(let j=0;j<3;j++){
    lo[j]=Math.min(lo[j],dest[i+j]);hi[j]=Math.max(hi[j],dest[i+j])
   }
  }
  const bufferView=views.push(dest.buffer)-1
  json.bufferViews.push({buffer:0,byteLength:dest.byteLength,byteStride:8,target:34962})
  p.attributes.POSITION=json.accessors.push({...a,bufferView,min:lo,max:hi,byteOffset:0})-1
 }
}
