// Between Places doll heights exclude the ring. The black woven hanger
// and warm metal finish follow the Deep Winter sample. Fold the loop
// toward the back of the hood, keeping each silhouette readable.
const {cos,sin,PI}=Math,tau=2*PI
export function loopAnchor(id){
 const crown=[135.4,136,139.4,143.9,140.2,140.1,125.9][id-16]
 return [0,(crown+3.25)*.001,.00115]
}

export function addWindLoop({json,views},id){
 const [cx,cy,cz]=loopAnchor(id)
 const tilt=-.044
 const c=cos(tilt),s=sin(tilt)
 let total=0
 // The ring and folded ribbon have independent weights. Work in mm
 // about the pin, then convert into the original glTF metre space.
 const position=[],normal=[],index=[]
 function grid(n,m,fn,reverse=false){
  const first=position.length/3
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
   const [x,y,z,a,b,d]=fn(i/n,j/m)
   position.push(cx+x*.001,cy+y*.001,cz+z*.001)
   const scale=127/Math.hypot(a,b,d)
   normal.push(Math.round(a*scale),Math.round(b*scale),Math.round(d*scale),0)
   if(!i||!j)continue
   const k=first+j*(n+1)+i,h=k-n-1
   if(reverse)index.push(h-1,k-1,h,h,k-1,k)
   else index.push(h-1,h,k-1,h,k,k-1)
  }
 }
 function accessor(data,type,count,options={}){
  const i=views.push(data.buffer)-1
  const stride=type==='VEC3'&&data.BYTES_PER_ELEMENT===1?{byteStride:4}:{}
  json.bufferViews.push({buffer:0,byteLength:data.byteLength,target:type==='SCALAR'?34963:34962,...stride})
  return json.accessors.push({bufferView:i,count,type,componentType:data instanceof Float32Array?5126:
   data instanceof Int8Array?5120:data instanceof Uint8Array?5121:5123,...options})-1
 }
 function piece(name,bone,rgb,roughness,metallic=0){
  const count=position.length/3,xyz=new Float32Array(position)
  const min=[Infinity,Infinity,Infinity],max=min.map(()=>-Infinity)
  const weights=new Uint8Array(count*4),joints=new Uint8Array(weights.length)
  for(let i=0;i<count;i++){
   weights[4*i]=255;joints[4*i]=bone
   for(let d=0;d<3;d++){
    const q=xyz[3*i+d]
    if(q<min[d])min[d]=q
    if(q>max[d])max[d]=q
   }
  }
  const attributes={
   POSITION:accessor(xyz,'VEC3',count,{min,max}),
   NORMAL:accessor(new Int8Array(normal),'VEC3',count,{normalized:true}),
   JOINTS_0:accessor(joints,'VEC4',count),
   WEIGHTS_0:accessor(weights,'VEC4',count,{normalized:true})
  }
  const indices=accessor(new Uint16Array(index),'SCALAR',index.length)
  const material=json.materials.push({name,pbrMetallicRoughness:{
   baseColorFactor:[...rgb,1],roughnessFactor:roughness,metallicFactor:metallic}})-1
  const extras={windLoop:true}
  const mesh=json.meshes.push({name,extras,primitives:[{attributes,indices,material,extras}]})-1
  const node=json.nodes.push({mesh,name:'91 · '+name,extras})-1
  json.scenes[json.scene||0].nodes.push(node)
  total+=index.length/3
  position.length=normal.length=index.length=0
 }
 const radius=14.1
 function rounded(start,end,segments,wedges,tube,fillet=0){
  grid(segments,wedges,(u,v)=>{
   const a=start+u*(end-start),b=v*tau,cs=cos(a),sn=sin(a)
   const r=tube-fillet*Math.cos(tau*u)**10
   const p=sn*cos(b),q=-cs*cos(b),h=sin(b)
   const x=radius*sn+r*p,y=radius*(1-cs)+r*q,z=r*h
   return [x,s*y+c*z,-c*y+s*z,p,s*q+c*h,-c*q+s*h]
  })
 }
 // Spring-loaded gate, shoulder and two fine ferrules.
 rounded(0,tau,132,18,1.52)
 rounded(.91,1.82,32,18,1.67,.16)
 piece('Brushed alloy | 暖铜挂环',8,[.415,.185,.063],.33,.79)
 for(const a of [.902,1.833])rounded(a-.054,a+.054,12,18,1.918,.406)
 piece('Patina | 铜扣套筒',8,[.234,.102,.038],.38,.73)
 // Walk up the front, around the metal and back down the reverse.
 // Keep both faces and the selvages, even on the small preview.
 function fold(t,r){
  const a=Math.max(0,Math.min(PI,(t-.29)/.42*PI))
  const drop=t<.29?(t-.29)/.29*9:t>.71?(.71-t)/.29*9:0
  return [drop+r*sin(a),r*cos(a),sin(a),cos(a)]
 }
 for(const side of [1,-1]){
  grid(68,32,(u,v)=>{
   const rib=.043*cos(34*PI*u),d=side*(.235+rib),x=(u-.5)*10.3
   const [y,z,p,q]=fold(v,2.19+d)
   return [x,y,z-.036*x*x,.245*sin(34*PI*u)+side*x*.071*q,side*p,side*q]
  },side<0)
  grid(4,32,(u,v)=>{
   const a=PI*u,[y,z,p,q]=fold(v,2.19+.278*cos(a))
   return [side*(5.15+.278*sin(a)),y,z-.955,side*sin(a),cos(a)*p,cos(a)*q]
  },side<0)
 }
 piece('Woven tab | 深色织带',1,[.013,.0095,.009],.83)
 for(const side of [-1,1]){
  for(const y of [-2.65,-3.4]){
   grid(36,6,(u,v)=>{
    const x=(u-.5)*9,b=v*tau,thread=.125+.03*sin(tau*u*9)
    return [x,y+thread*cos(b),side*2.415-.036*x*x+thread*sin(b),.072*x*sin(b),cos(b),sin(b)]
   },true)
  }
 }
 piece('Topstitch | 锁边线',1,[.055,.031,.023],.82)
 json.asset.extras={...json.asset.extras,fittings:total}
}
