// A second cut pile, generated once in the decoder. Each root is sampled
// on a garment triangle, so the nap follows the same UV, dye and skin.
// Three triangular cross sections, a tip and a sunken root. The lowest
// ring is normally capped. Open roots are buried inside thick cloth.
export const portraitFaces=2500000
const {sqrt,min,max,round,sin,cos,abs}=Math
const types={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array}
function fibers(name,rough){
 if(/^(?:fur|Tufts? \||Pile \||Nap \||Lynx ear|Licorice yarn|Lilac \|)|腮红|绣线|缝线|画|印字|脚心|星光|角质|金属|闭眼|刘海|眼睛|鹿角|[Vv]isor|[Ss]eam|[Bb]asting|[Bb]ead|[Hh]ardware|[Tt]uft|[Pp]ile|[Ss]tud/.test(name))return 0
 if(/mohair|长绒|底绒|雪绒|羊毛|[Ww]ool/.test(name))return 1.08
 if(/fleece|velour|绒|Cowl|[Ff]elt/.test(name))return .8
 if(/ribs|[Kk]nit|织|[Ff]air isle|螺纹|经线|绣|[Mm]arl/.test(name))return .48
 if(/cloth|[Ll]inen|麻|[Cc]anvas|[Ww]eave/.test(name))return .32
 return rough>.76?.23:0
}
function surface(json,views,prim,node,height){
 function attribute(n){
  const a=json.accessors[n]
  if(!a)return null
  const buffer=views[a.bufferView],T=types[a.componentType]
  if(!T)throw Error('不支持的面料数据')
  if(a.componentType===5126&&a.type==='VEC3'){
   const xyz=new T(buffer,a.byteOffset||0,a.count*3),xyzw=new T(a.count*4)
   for(let i=0,j=0;i<xyz.length;i+=3,j+=4){xyzw[j]=xyz[i];xyzw[j+1]=xyz[i+1];xyzw[j+2]=xyz[i+2]}
   return xyzw
  }
  return new T(buffer,a.byteOffset||0,Math.floor((buffer.byteLength-(a.byteOffset||0))/T.BYTES_PER_ELEMENT))
 }
 const attrs=prim.attributes,idx=attribute(prim.indices),count=json.accessors[prim.indices].count/3
 const pos=attribute(attrs.POSITION),norm=attribute(attrs.NORMAL)
 const unit=json.accessors[attrs.POSITION].normalized?1/32767:1
 const mm=1000*(node.scale?.[0]??1)*unit
 const cdf=new Float32Array(count)
 let area=0
 for(let i=0,j=0;i<count;i++,j+=3){
  const a=idx[j]*4,b=idx[j+1]*4,c=idx[j+2]*4
  const dx=pos[b]-pos[a],dy=pos[b+1]-pos[a+1],dz=pos[b+2]-pos[a+2]
  const ex=pos[c]-pos[a],ey=pos[c+1]-pos[a+1],ez=pos[c+2]-pos[a+2]
  const x=dy*ez-dz*ey,y=dz*ex-dx*ez,z=dx*ey-dy*ex
  area+=sqrt(x*x+y*y+z*z)
  cdf[i]=area
 }
 const weight=cdf[count-1]*mm*mm*min(1.2,.4+height)
 return {pos,norm,idx,count,unit,mm,cdf,weight,height,
  uv:attribute(attrs.TEXCOORD_0),dye:attribute(attrs.COLOR_0),
  bone:attribute(attrs.JOINTS_0),mix:attribute(attrs.WEIGHTS_0),
  material:prim.material,mesh:json.meshes[node.mesh]}
}
function skein(out,s,random,first,total,n,open){
 const {views,json}=out
 const {pos,norm,idx,count,unit,mm,cdf,height,uv,dye,bone,mix}=s
 const vertices=n*10,faces=16*n-open
 const position=new Float32Array(vertices*3),normal=new Int8Array(vertices*4)
 const color=dye&&new Uint8Array(vertices*4),texture=uv&&new Uint16Array(vertices*2)
 const joints=bone&&new Uint8Array(vertices*4),weights=mix&&new Uint8Array(vertices*4)
 const index=new Uint16Array(faces*3),lower=[Infinity,Infinity,Infinity],upper=[-Infinity,-Infinity,-Infinity]
 const roots=new Int32Array(3),blend=new Float64Array(3),strength=new Float32Array(256),used=new Uint8Array(12)
 const ids=new Uint8Array(4),influence=new Uint8Array(4)
 let next=0,k=0
 function skin(){
  let m=0
  for(let i=0;i<3;i++){
   for(let j=roots[i];j<roots[i]+4;j++){
    if(!mix[j])continue
    const id=bone[j]
    if(!strength[id])used[m++]=id
    strength[id]+=blend[i]*mix[j]
   }
  }
  // Pendants have two influences, cabin rigs can use all four.
  let sum=0,left=255
  const end=min(m,dye?2:4)
  ids.fill(0);influence.fill(0)
  for(let i=0;i<end;i++){
   let best=i
   for(let j=i+1;j<m;j++)if(strength[used[j]]>strength[used[best]])best=j
   const joint=used[best]
   used[best]=used[i];ids[i]=used[i]=joint;sum+=strength[joint]
  }
  if(!sum)throw Error('缺少根部骨骼')
  for(let i=0;i<end;i++){
   const w=i===end-1?left:min(left,round(255*strength[ids[i]]/sum))
   influence[i]=w;left-=w
  }
  for(let i=0;i<m;i++)strength[used[i]]=0
 }
 function tri(a,b,c){index[k++]=a;index[k++]=b;index[k++]=c}
 const step=cdf[count-1]/total
 for(let f=0;f<n;f++){
  // Stratified sampling is monotone, requiring only one scan of the CDF.
  const pick=(first+f+random())*step
  while(next<count-1&&cdf[next]<=pick)next++
  const a=roots[0]=idx[3*next]*4,b=roots[1]=idx[3*next+1]*4,c=roots[2]=idx[3*next+2]*4
  let u=random(),v=random()
  if(u+v>1){u=1-u;v=1-v}
  const w=1-u-v
  blend[0]=u;blend[1]=v;blend[2]=w
  const x=u*pos[a]+v*pos[b]+w*pos[c],y=u*pos[a+1]+v*pos[b+1]+w*pos[c+1],z=u*pos[a+2]+v*pos[b+2]+w*pos[c+2]
  let nx=u*norm[a]+v*norm[b]+w*norm[c],ny=u*norm[a+1]+v*norm[b+1]+w*norm[c+1],nz=u*norm[a+2]+v*norm[b+2]+w*norm[c+2]
  const r=sqrt(nx*nx+ny*ny+nz*nz)
  if(r<.01){nx=0;ny=1;nz=0}else{nx/=r;ny/=r;nz/=r}
  const len=height*(.52+.72*random())/mm,width=(.041+height*.081)*(.77+.44*random())/mm
  const phase=random()*6.283185307179586
  // Local grain laid with gravity. Independently twisted, elliptical locks.
  const vert=abs(ny)<.97
  const q=1/sqrt(nx*nx+(vert?nz*nz:ny*ny))
  const tx=(vert?nz:ny)*q,ty=vert?0:-nx*q,tz=vert?-nx*q:0
  const bx=ny*tz-nz*ty,by=nz*tx-nx*tz,bz=nx*ty-ny*tx
  const sw=.17*sin(.47*x*mm+.24*y*mm)+.12*cos(phase)
  const bend=.14*sin(phase)+.07*cos(.28*z*mm),lay=.23+.38*random()
  const sheen=(.93+.13*random())/(dye instanceof Uint16Array?257:1),root=f*10
  if(joints)skin()
  for(let ring=0;ring<4;ring++){
   const t=ring===0?-.085:ring===1?.34:ring===2?.72:1
   const curl=sw*t+bend*t*t,drop=lay*t*t
   const X=x+len*(nx*t+curl*tx+drop*nx*ny)
   const Y=y+len*(ny*t+curl*ty+drop*(ny*ny-1))
   const Z=z+len*(nz*t+curl*tz+drop*nz*ny)
   const rr=ring===3?0:width*(1-.66*t*t)
   const reflect=sheen*(.84+t*.24)
   const theta=phase+t*(.49+bend)
   let cs=cos(theta),sn=sin(theta)
   for(let j=0;j<(ring===3?1:3);j++){
    const i=root+3*ring+j,offset=i*3,h=i*4
    const sx=tx*cs+bx*sn*.72,sy=ty*cs+by*sn*.72,sz=tz*cs+bz*sn*.72
    position[offset]=(X+rr*sx)*unit
    position[offset+1]=(Y+rr*sy)*unit
    position[offset+2]=(Z+rr*sz)*unit
    for(let d=0;d<3;d++){
     const p=position[offset+d]
     if(p<lower[d])lower[d]=p
     if(p>upper[d])upper[d]=p
    }
    const l=ring===3?0:.31,scale=127/sqrt(1+l*l*(sx*sx+sy*sy+sz*sz))
    normal[h]=round(scale*(nx+l*sx))
    normal[h+1]=round(scale*(ny+l*sy))
    normal[h+2]=round(scale*(nz+l*sz))
    if(texture){
     texture[2*i]=round(uv[a/2]*u+uv[b/2]*v+uv[c/2]*w)
     texture[2*i+1]=round(uv[a/2+1]*u+uv[b/2+1]*v+uv[c/2+1]*w)
    }
    if(color){
     for(let d=0;d<3;d++)color[h+d]=min(255,round((u*dye[a+d]+v*dye[b+d]+w*dye[c+d])*reflect))
     color[h+3]=255
    }
    if(joints)for(let d=0;d<4;d++){joints[h+d]=ids[d];weights[h+d]=influence[d]}
    const old=cs
    cs=cs*-.5-sn*.866025403784
    sn=old*.866025403784-sn*.5
   }
  }
  if(f>=open)tri(root,root+2,root+1)
  for(let j=0;j<3;j++){
   const i=root+j,b=root+(j+1)%3
   tri(i,b,i+3);tri(b,b+3,i+3)
   tri(i+3,b+3,i+6);tri(b+3,b+6,i+6)
   tri(i+6,b+6,root+9)
  }
 }
 if(k!==index.length||!Number.isFinite(upper[0]))throw Error('绒毛几何数据不完整')
 function add(array,componentType,type,normalized=false,stride=0){
  const bufferView=views.push(array.buffer)-1,element=type==='SCALAR'
  const view={buffer:0,byteOffset:0,byteLength:array.byteLength,target:element?34963:34962}
  if(stride)view.byteStride=stride
  json.bufferViews.push(view)
  const acc={bufferView,componentType,type,count:element?array.length:vertices}
  if(normalized)acc.normalized=true
  if(array===position){acc.min=lower;acc.max=upper}
  return json.accessors.push(acc)-1
 }
 const attributes={POSITION:add(position,5126,'VEC3'),NORMAL:add(normal,5120,'VEC3',true,4)}
 if(texture)attributes.TEXCOORD_0=add(texture,5123,'VEC2',true)
 if(color)attributes.COLOR_0=add(color,5121,'VEC4',true)
 if(joints){
  attributes.JOINTS_0=add(joints,5121,'VEC4')
  attributes.WEIGHTS_0=add(weights,5121,'VEC4',true)
 }
 s.mesh.primitives.push({material:s.material,attributes,indices:add(index,5123,'SCALAR'),extras:{cutPile:true}})
}
export function faceCount(json){
 let n=0
 for(const node of json.nodes)if(node.mesh!=null)
  for(const p of json.meshes[node.mesh].primitives)n+=json.accessors[p.indices].count
 return n/3
}
export async function groom(out,seed,pause){
 const {json,views}=out,base=faceCount(json)
 if(base===portraitFaces)return out
 const missing=portraitFaces-base,locks=Math.ceil(missing/16)
 if(locks<16||!Number.isSafeInteger(locks))throw Error('底模不匹配')
 function random(){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  return (seed+.5)/4294967296
 }
 const uses=[],selection=[]
 let mass=0
 for(const n of json.nodes)if(n.mesh!=null)uses[n.mesh]=(uses[n.mesh]||0)+1
 for(const node of json.nodes){
  // Include instances in the triangle total, and keep shared hardware clean.
  if(node.mesh==null||uses[node.mesh]>1||/^9[01]/.test(node.name))continue
  for(const p of json.meshes[node.mesh].primitives){
   const material=json.materials[p.material]
   const height=fibers(material.name,material.pbrMetallicRoughness?.roughnessFactor)
   if(!height)continue
   const s=surface(json,views,p,node,height)
   if(!(s.weight>0))continue
   mass+=s.weight
   selection.push(s)
   if(pause)await pause()
  }
 }
 if(!selection.length)throw Error('没有找到绒布')
 let done=0,sum=0,open=locks*16-missing
 for(const s of selection){
  sum+=s.weight
  const take=round(locks*sum/mass)-done
  for(let j=0;j<take;){
   const n=min(take-j,pause?960:6530),cut=min(n,open)
   skein(out,s,random,j,take,n,cut)
   open-=cut;j+=n
   if(pause)await pause()
  }
  done+=take
  s.cdf=null
 }
 if(faceCount(json)!==portraitFaces)throw Error('肖像面数未通过校验')
 json.asset.extras={...json.asset.extras,base:base-(json.asset.extras?.fittings||0),portraitFaces,locks}
 return out
}
