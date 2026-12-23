import * as T from 'three'
import {sweets} from './pantry.js'

// Each portion keeps its own state. Never edit the original shared tray mesh.
const {min,max,sin,cos,PI,abs}=Math
const bare=new Map()
function sugar(tone){
 if(bare.has(tone))return bare.get(tone)
 const g=new T.SphereGeometry(.044,56,36)
 const colors=[],a=g.attributes.position
 const fruit=new T.Color(tone),cream=new T.Color(0xffefc4)
 for(let i=0;i<a.count;i++){
  const x=a.getX(i),y=a.getY(i),z=a.getZ(i),turn=Math.atan2(z,x)*5+1.53*y/.044
  const band=Math.pow(.5+.5*sin(turn),6),line=Math.pow(.5+.5*cos(turn-2.7),35)
  const c=fruit.clone().lerp(cream,.53*band+.29*line+.13*y/.044+.14)
  colors.push(c.r,c.g,c.b)
  a.setXYZ(i,x*(1+.034*band),.051+y*.87,z*(1+.034*band))
 }
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.computeVertexNormals();g.clearGroups();g.addGroup(0,g.index.count,2)
 const material=new T.MeshPhongMaterial({vertexColors:true,shininess:98,specular:0xffc8b0})
 const data={g,m:material}
 bare.set(tone,data);return data
}

// Keep the original vertex buffers on the GPU. The two halves part on
// opposite sides of the central seam, even if the player tears from the left.
function part(source,allow,side=0){
 const {geometry:g,material:m}=source,indices=g.index.array,z=g.attributes.position
 const piece=new T.BufferGeometry(),list=[]
 for(const key of ['position','color','normal'])piece.setAttribute(key,g.attributes[key])
 for(const {start,count,materialIndex:id} of g.groups){
  if(!allow(id))continue
  const at=list.length
  for(let j=start;j<start+count;j+=3){
   const a=indices[j],b=indices[j+1],c=indices[j+2]
   if(side&&((z.getZ(a)+z.getZ(b)+z.getZ(c)>=0?1:-1)!==side))continue
   list.push(a,b,c)
  }
  if(at!==list.length)piece.addGroup(at,list.length-at,id)
 }
 piece.setIndex(list)
 return {g:piece,m}
}
const parts=new WeakMap()
export function recipe(item){
 const source=item.o.children[0],key=source.geometry
 if(parts.has(key))return parts.get(key)
 const {shape,color}=sweets[item.flavor]
 const foil=shape==='twist',paper=key.groups.some(p=>p.materialIndex===4)
 const shell=foil?[-1,1].map(sign=>part(source,()=>true,sign)):
  paper?[part(source,i=>i===4)]:[]
 const core=foil?sugar(color):paper?part(source,i=>i!==4):{g:key,m:source.material}
 const {g}=core,p=g.attributes.position,low=new T.Vector3(Infinity,Infinity,Infinity),high=low.clone().negate(),v=new T.Vector3()
 for(const id of g.index.array){v.fromBufferAttribute(p,id);low.min(v);high.max(v)}
 const size=high.clone().sub(low),center=low.clone().lerp(high,.5)
 const count=foil?3:['donut','pretzel','croissant','wafer','chip','jam'].includes(shape)?4:3
 const filling=foil||shape==='grape'||shape==='orange'?color:
  paper?(shape==='white'?0xffdaa0:shape==='nut'?0xebaf68:0x993e2e):
  (shape==='macaron'?0xd4e997:shape==='chip'?0xd79954:0xffcc80)
 const result={shell,core,center,size,count,foil,paper,low,high,filling}
 parts.set(key,result);return result
}

// Clip the actual pastry, including toppings, against a scalloped bite.
// Only cut-edge triangles need new vertices. The cross section is closed
// by stitching vertical slices of the intersections, leaving openings like
// the ring of a doughnut or the loops in a pretzel intact.
export function bitten(r,bites){
 const {core:{g},size,low,center,count}=r
 if(!bites)return g
 const attr=g.attributes,p=attr.position.array,n=attr.normal.array,col=attr.color.array,ids=g.index.array
 const bias=(bites%2?.12:-.105),width=size.x*.5,depth=size.z
 const edge=x=>{
  const u=(x-center.x)/width
  return low.z+depth*(bites/count+.097-.244*(u+bias)**2+.022*cos(18*u+bites)+.008*sin(31*u))
 }
 const distances=new Float32Array(p.length/3)
 for(let i=0;i<distances.length;i++)distances[i]=p[3*i+2]-edge(p[i*3])
 const indices=[],points=[],normals=[],colors=[],result=new T.BufferGeometry()
 const bins=80,scan=Array.from({length:bins+1},()=>[])
 const old=new Int32Array(distances.length)
 const inner=new T.Color(r.filling)
 function vertex(i){
  if(old[i])return old[i]-1
  let k=i*3
  points.push(p[k],p[k+1],p[k+2]);normals.push(n[k],n[k+1],n[k+2]);colors.push(col[k],col[k+1],col[k+2])
  old[i]=points.length/3
  return old[i]-1
 }
 function cut(a,b){
  const t=distances[a]/(distances[a]-distances[b])
  a*=3;b*=3
  for(let i=0;i<3;i++){
   points.push(p[a+i]+t*(p[b+i]-p[a+i]))
   normals.push(n[a+i]+t*(n[b+i]-n[a+i]))
   colors.push(col[a+i]+t*(col[b+i]-col[a+i]))
  }
  return points.length/3-1
 }
 function segment(ia,ib){
  let a=ia*3,b=ib*3
  if(points[a]>points[b])[a,b]=[b,a]
  const x=points[a],w=points[b]-x
  if(w<1e-9)return
  const start=max(0,Math.ceil((x-low.x)*bins/size.x))
  for(let j=start;j<=bins;j++){
   const t=(low.x+size.x*j/bins-x)/w
   if(t>1)break
   scan[j].push([points[a+1]+t*(points[b+1]-points[a+1]),points[a+2]+t*(points[b+2]-points[a+2])])
  }
 }
 for(const {start,count:length,materialIndex:id}of g.groups){
  const base=indices.length
  for(let j=start;j<start+length;j+=3){
   const a=ids[j],b=ids[j+1],c=ids[j+2],A=distances[a]>=0,B=distances[b]>=0,C=distances[c]>=0
   if(A&&B&&C){indices.push(vertex(a),vertex(b),vertex(c));continue}
   if(!A&&!B&&!C)continue
   const ring=[],seam=[]
   for(let i=0;i<3;i++){
    const m=ids[j+i],k=ids[j+(i+1)%3],left=distances[m]>=0
    if(left)ring.push(vertex(m))
    if(left!==(distances[k]>=0)){const z=cut(m,k);ring.push(z);seam.push(z)}
   }
   for(let i=1;i+1<ring.length;i++)indices.push(ring[0],ring[i],ring[i+1])
   segment(seam[0],seam[1])
  }
  if(indices.length>base)result.addGroup(base,indices.length-base,id)
 }
 const base=indices.length,rows=5
 let last=-1
 for(let j=0;j<=bins;j++){
  const hits=scan[j]
  if(hits.length<2){last=-1;continue}
  hits.sort((a,b)=>a[0]-b[0])
  const [y0,z0]=hits[0],[y1,z1]=hits[hits.length-1],x=low.x+size.x*j/bins
  const start=points.length/3
  for(let k=0;k<=rows;k++){
   const t=k/rows,dx=edge(x+.0005)-edge(x-.0005)
   points.push(x,y0+(y1-y0)*t,z0+(z1-z0)*t-.0014*sin(PI*t)*(.7+.3*sin(18*j+k)))
   normals.push(dx*800,.24*(2*t-1),-1)
   const s=(.77+.143*sin(j*32+k*94)+.068*cos(64*j+t*4))*(k===0?.69:1)
   colors.push(s*inner.r,s*inner.g,s*inner.b)
   if(last!==-1&&k){
    const u=last+k,d=start+k
    indices.push(u-1,u,d-1,d-1,u,d)
   }
  }
  last=start
 }
 if(indices.length>base)result.addGroup(base,indices.length-base,g.groups[0].materialIndex)
 for(const [key,values]of Object.entries({position:points,normal:normals,color:colors}))
  result.setAttribute(key,new T.Float32BufferAttribute(values,3))
 result.setIndex(indices);result.computeBoundingSphere()
 return result
}
