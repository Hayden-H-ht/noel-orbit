import * as T from 'three'
import {scene,camera,v,clamp,cos,sin,tau,add,group,glow} from './world.js'

// A shell is authored once. Ribbons and their loose embers use the same drag
// integral so the trail remains continuous even when the frame rate changes.
const motion=`
attribute vec3 origin,arm,tint;
attribute vec4 burn,shape;
uniform float clock,pixels,scaleLight;
varying vec3 hue;
varying float hot;
vec3 path(float t){
 float k=shape.x;
 if(k<0.){
  float f=clamp(t/burn.y,0.,1.);
  if(k< -1.5){
   float a=arm.x+f*arm.z;
   float r=shape.z*(.21+.86*sin(f*2.71));
   return origin+vec3(cos(a)*r,f*arm.y,sin(a)*r);
  }
  return origin+arm*f+vec3(.038*sin(10.*f),shape.y*4.,.03)*f*(1.-f);
 }
 float f=1.-exp(-k*t);
 return origin+arm*f+vec3(shape.z*t*t,-shape.y*(t-f/k),0.);
}
void main(){
 float t=clock-burn.x;
 float age=clamp(t/burn.y,0.,1.);
 float seed=shape.w;
 float span=burn.z;
 float size=burn.w;
 if(t<0.||t>burn.y+span||t<.00001){gl_Position=vec4(2.,2.,2.,1.);return;}
 float tail=0.;
tail=position.x;
 float s=clamp(t-tail*span,0.,burn.y);
 float q=s/burn.y;
 vec3 p=path(s);
 hot=(1.-smoothstep(.51,1.,q))*smoothstep(0.,.048,t);
 if(shape.x<0.)hot=(1.-smoothstep(.967,1.,q));
 hue=mix(vec3(1.,.8,.48),tint,smoothstep(.0,.155,s));
 hue=mix(hue,vec3(1.,.166,.014),.61*smoothstep(.46,1.,q));
 float proximity=smoothstep(.075,.35,-(modelViewMatrix*vec4(p,1.)).z);
 hot*=proximity;
#ifdef RIBBON
 vec4 mv=modelViewMatrix*vec4(p,1.);
 vec3 d=mat3(modelViewMatrix)*(path(s+.004)-path(s));
 vec2 tangent=d.xy*max(.001,-mv.z)+mv.xy*d.z;
 vec2 normal=normalize(vec2(-tangent.y,tangent.x)+vec2(.0000001));
 float width=size*scaleLight*(1.-.76*tail)*(1.-.48*q);
 float floorW=max(.01,-mv.z)/(pixels*projectionMatrix[1][1]);
 mv.xy+=normal*position.y*max(width,1.32*floorW);
 st=vec2(tail,position.y);
 hot*=min(1.,width/floorW)*smoothstep(.0,.021,s);
 gl_Position=projectionMatrix*mv;
#else
 if(s<.0001||s>=burn.y){gl_Position=vec4(2.,2.,2.,1.);return;}
 float pulse=pow(.5+.5*sin(clock*(42.+17.*seed)+seed*341.+position.y*71.),6.);
 if(tail>0.){
  p+=tail*size*vec3(position.y,position.z-.86,sin(193.*seed+position.y*63.))*2.34;
  hot*=(.074+2.68*pulse)*(1.-tail*.82);
  size*=.36+.32*pulse;
 }else{
  hot*=1.+.41*pulse;
  size*=1.+.43*pulse;
 }
 vec4 mv=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*mv;
 gl_PointSize=clamp(pixels*projectionMatrix[1][1]*size*scaleLight*4.1/max(.12,-mv.z),1.55,108.);
#endif
}`
const light=`varying vec3 hue;varying float hot;
#ifdef RIBBON
 varying vec2 st;
#endif
void main(){
#ifdef RIBBON
 float y=st.y*st.y;
 float a=pow(1.-st.x,1.43)*hot;
 gl_FragColor=vec4((.42*exp(-3.*y)+1.38*exp(-19.*y))*hue,a);
#else
 vec2 uv=gl_PointCoord*2.-1.;
 float q=dot(uv,uv);
 float star=exp(-abs(uv.x*uv.y)*174.)*max(0.,1.-q);
 gl_FragColor=vec4(hue*(.26*exp(-4.4*q)+2.9*exp(-34.*q)+.23*star)+vec3(1.5*exp(-112.*q)),hot);
#endif
}`
const white=0xfff3d0,gold=0xffae35,jade=0x21ffbd,blue=0x4a9aff,rose=0xff225c
const palettes=[[gold,0xff7821,0xffc350,0xffd879],[0x8c42ff,0xff4889,0xbf55ff,0xff9735],[0x3282ff,0x38cfff,0xa9fff8,0x7365ff],[rose,0xff67ab,0xff1852,0xff7f66],[jade,0x03d1ad,0x55ff78,0xff1838]]
const vector=(t,z)=>v(cos(t),sin(t),z)
const random=Math.random
const jitter=()=>random()-.5
const direction=()=>v().randomDirection()
const scale=(a,b)=>a+(b-a)*random()
function geometry(root,rows,uniforms,ribbon,segments){
 const g=ribbon?new T.InstancedBufferGeometry():new T.BufferGeometry()
 const Attribute=ribbon?T.InstancedBufferAttribute:T.BufferAttribute
 const attr=(key,n)=>g.setAttribute(key,new Attribute(new Float32Array(rows[key]),n))
 attr('origin',3);attr('arm',3);attr('tint',3);attr('burn',4);attr('shape',4)
 if(ribbon){
  const pos=[],idx=[]
  for(let i=0;i<=segments;i++){
   pos.push(i/segments,-1,0,i/segments,1,0)
   let k=2*i
   if(i)idx.push(k-2,k-1,k,k-1,k+1,k)
  }
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx)
  g.instanceCount=rows.burn.length/4
 }else attr('position',3)
 const mat=new T.ShaderMaterial({uniforms,defines:ribbon?{RIBBON:1}:{},
  vertexShader:(ribbon?'varying vec2 st;\n':'')+motion,fragmentShader:light,
  depthWrite:false,transparent:true,side:T.DoubleSide,forceSinglePass:true,blending:T.AdditiveBlending})
 const obj=add(root,ribbon?new T.Mesh(g,mat):new T.Points(g,mat))
 obj.frustumCulled=false;obj.renderOrder=8
 return ()=>{g.dispose();mat.dispose()}
}
const table=()=>({position:[],origin:[],arm:[],tint:[],burn:[],shape:[]})
function choreography(mode,start,delay,Q,density,reveal){
 const rays=table(),dots=table(),p=palettes[mode],zero=v()
 const col=new T.Color()
 let end=0
 function ray(o,d,c,birth,life,span,width,k,g,cloud=6,wind=.018){
  const seed=random()
  col.set(c)
  end=Math.max(end,birth+life+span)
  function put(a){
   a.origin.push(o.x,o.y,o.z);a.arm.push(d.x,d.y,d.z)
   a.tint.push(col.r,col.g,col.b)
   a.burn.push(birth,life,span,width);a.shape.push(k,g,wind,seed)
  }
  if(span>0)put(rays)
  const n=Math.floor(cloud*density)
  for(let i=0;i<=n;i++){
   put(dots)
   dots.position.push(i?(i-random())/n:0,jitter(),jitter())
  }
 }
 if(reveal!=null){
  // Three gilded corkscrews climb around the outside of the toy.
  for(let i=0;i<3;i++)ray(zero,v(i*tau/3,1.52,6.9),i===0?reveal:gold,.035*i,1.04,.51,.012,-2,0,83,.614)
  for(let i=0;i<108*density;i++){
   const a=i*2.4,r=scale(.44,1.31)
   ray(zero,v(r*cos(a),scale(.74,1.55),r*sin(a)),[white,reveal,gold][i%3],random()*.148,scale(.54,1.27),i%3?0:.16,scale(.004,.012),3.8,1.75,3)
  }
  return {rays,dots,end}
 }
 for(let i=0;i<5;i++){
  const o=start.clone().add(direction().multiplyScalar(i?.038:0))
  ray(o,o.clone().negate(),i?gold:white,0,delay,delay*.76,i?.008:.02,-1,.134+i*.024,56)
 }
 const frame=d=>d.applyQuaternion(Q)
 // Keep the silhouettes crisp while leaving headroom for the cabin renderer.
 // The previous budget made a full show compete with the Gaussian-splat pass.
 const count=Math.round([118,110,154,148,118][mode]*density)
 const willow=mode===0
 const gravity=[.89,.47,.265,.215,.68][mode],drag=willow?2.2:3.25
 for(let i=0;i<count;i++){
  const a=i*2.39996323,u=(i+.5)/count,z=u*2-1
  let d=vector(a,0).multiplyScalar(Math.sqrt(1-z*z));d.z=z
  let color=p[i%4],r=scale(.88,1.1),lag=scale(0,.033),trail=willow?1.14:.47
  if(mode===1){
   if(i%3){
    d=v(cos(a)*1.15,sin(a)*.32,sin(a)*.98).applyAxisAngle(v(0,0,1),.425)
    color=i%2?0xff7822:gold;r=scale(.98,1.045);trail=.23
   }else{r*=.585;color=0x9d45ff}
  }
  if(mode===2){
   const theta=(i%6)*tau/6+.43,branch=.556
   if(u<.54)d=vector(theta,0).multiplyScalar(.063+1.796*u)
   else d=vector(theta,0).multiplyScalar(branch).addScaledVector(vector(theta+(i%12>=6?1:-1)*.93,0),.74*(u-.54))
   d.z=jitter()*.107;r=scale(.99,1.025);lag=.054*u;trail=.29
  }
  if(mode===3){
   d.set(sin(a)**3,(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a)+2)/16,jitter()*.09)
   if(i%2){r=.638;lag=.118;color=0xff93be}else r=1
   trail=.238
  }
  if(mode===4){
   if(i%2)color=rose
   else{color=jade;r*=.775;lag=.181}
  }
  d=frame(d.multiplyScalar(r))
  const life=willow?scale(1.37,2.15):scale(1.06,1.67)
  ray(zero,d,color,delay+lag,life,trail,scale(.006,.012),drag,gravity,willow?16:8)
  // Splitting stars inherit the parent position and a little radial speed.
  if(i%Math.floor(count/11)===0&&mode!==3&&mode!==2){
   const t=scale(.39,.77),f=1-Math.exp(-drag*t)
   const o=d.clone().multiplyScalar(f);o.y-=gravity*(t-f/drag)
   o.x+=.018*t*t
   for(let j=0;j<Math.ceil(10*density);j++){
    const a=direction().multiplyScalar(scale(.09,.244)).addScaledVector(d,.068)
    ray(o,a,willow?jade:mode===2?white:gold,delay+t+lag,scale(.34,.69),.204,scale(.003,.007),5.4,.48,4)
   }
  }
 }
 if(mode===2)for(let j=0;j<6;j++){
  const a=j*tau/6+.43
  for(let k=-1;k<=1;k+=2){
   const stem=vector(a,0).multiplyScalar(.27)
   for(let l=1;l<8;l++){
    const tip=stem.clone().addScaledVector(vector(a+k*1.127,0),.032*l)
    ray(zero,frame(tip),0x54ecff,delay+.082,1.24,.277,.005,3.25,.265,4)
   }
  }
  const head=frame(vector(a,0))
  ray(zero,head,white,delay,1.27,.725,.009,3.25,.265,18)
  const origin=head.clone().multiplyScalar(.91)
  origin.y-=.121
  for(let k=0;k<15*density;k++)ray(origin,direction().multiplyScalar(.17),0x9bdeff,delay+.74,.58,.176,.006,6,.39,3)
 }
  if(mode!==3&&mode!==2)for(let i=0;i<48*density;i++){
  const d=direction().multiplyScalar(scale(.17,.44))
  ray(zero,d,willow?rose:mode===1?0x6030ff:0x44dfff,delay+.132+random()*.07,scale(.51,1.02),.31,.007,4,.51,5)
 }
 for(let i=0;i<Math.floor(92*density);i++){
  const d=direction().multiplyScalar(scale(.16,mode===3?.36:1.06))
  ray(zero,d,i%3?gold:white,delay+random()*.061,scale(.21,.75),0,scale(.002,.009),3.36,.63,0)
 }
 return {rays,dots,end}
}

export function festival(play){
 const active=[],queue=[],lamp=add(scene,new T.PointLight(0xffce77,0,4.3,1.57))
 const pixels={value:720}
 let template
 // Tiny empty emitters keep the two programs linked when the first
 // flash is triggered. No particle buffers are created until the cue.
 function warm(){
  if(!template){
   template=new T.Group()
   const uniforms={clock:{value:0},pixels,scaleLight:{value:1}}
   geometry(template,table(),uniforms,true,1)
   geometry(template,table(),uniforms,false)
  }
  return template
 }
 let density=1,elapsed=0,adapt=0,busy=0,thunder=0,rising=0
 function dispose(e){
  e.root.removeFromParent()
  for(const fn of e.cleanup)fn()
  e.flash.material.dispose();active.splice(active.indexOf(e),1)
 }
 function shell(at,apex,r,mode,delay,Q,hue=null,outside=false){
  if(active.length>=Math.ceil(8*density))dispose(active[0])
  const root=group(scene,...apex.toArray());root.scale.setScalar(r)
  const uniforms={clock:{value:0},pixels,scaleLight:{value:outside?r*1.46:Math.max(.285,r)}}
  const {rays,dots,end}=choreography(mode,at.clone().sub(apex).divideScalar(r),delay,Q,density,hue)
  const cleanup=[geometry(root,rays,uniforms,true,density>.75?18:11),geometry(root,dots,uniforms,false)]
  const color=hue??palettes[mode][0]
  // Dimly lit suspended dust drifts behind the burst.
  const veils=[]
  if(hue==null)for(let i=0;i<6;i++){
   const a=tau*i/6
   const h=glow(root,0xffffff,1,cos(a)*.287,sin(a)*.229,-.29,1)
   h.material=h.material.clone();h.material.color.set(palettes[mode][i%4])
   h.visible=false;veils.push(h);cleanup.push(()=>h.material.dispose())
  }
  const flash=glow(root,0xffffff,1,0,0,0,1)
  flash.material=flash.material.clone();flash.material.color.set(color).lerp(new T.Color(white),.29)
  flash.visible=false
  active.push({root,cleanup,flash,veils,color,uniforms,delay,mode,end,t:0,outside,box:hue!=null})
  if(hue==null&&rising<=0){play('rise');rising=.24}
 }
 function burst(at,mode=0){
  camera.updateMatrixWorld()
  const local=camera.worldToLocal(at.clone())
  const dist=clamp(-local.z*.85,.65,3.11)
  const center=camera.localToWorld(v(clamp(local.x*.41,-dist*.236,dist*.236),dist*.302,-dist))
  center.y=clamp(Math.max(center.y,at.y+.72),1.94,3.18)
  center.x=clamp(center.x,-3.28,3.28)
  center.z=clamp(center.z,-3.04,3.48)
  const r=clamp(Math.min(dist*.395,dist*.427*camera.aspect,3.96-center.y),.186,1.065)
  shell(at,center,r,mode,clamp(at.distanceTo(center)*.244+.275,.4,.774),camera.quaternion)
 }
 function reveal(at,color,small=false){
  shell(at,at,small?.229:.598,0,.078,camera.quaternion,color)
 }
 function show(){
  if(busy>0)return false
  elapsed=0
  // Lanterns, an answering pair, an ice crown, a pause, then a five-shot fan.
  for(const [time,x,y,z,r,mode,delay] of [
   [0,-2.9,3.76,-15,2.16,0,.92],[.52,3.5,3.3,-16,2.04,1,1.02],
   [1.62,.18,4.26,-18,2.64,3,.97],
   [2.89,-5.16,3.25,-18,1.83,4,.78],[3.14,4.58,3.64,-17,1.88,4,.83],
   [3.79,-.3,4.16,-14,2.56,2,1.14],
   [5.38,-4.01,3.67,-16,2.39,1,.92],[5.47,4.01,3.67,-16,2.39,1,.92],
   [6.99,-6,3.3,-19,2.08,0,.92],[7.1,6,3.3,-19,2.08,0,.92],
   [7.34,-2.78,3.12,-14,1.61,4,.77],[7.45,2.78,3.12,-14,1.61,4,.77],
   [7.5,0,4.36,-17,3.14,0,1.15]
  ])queue.push({time,x,y,z,r,mode,delay})
  busy=11.6
  return true
 }
 function step(dt,reset=false){
  if(reset){
   for(const e of [...active])dispose(e)
   queue.length=0;adapt=busy=elapsed=thunder=rising=lamp.intensity=0
   return
  }
  elapsed+=dt;busy=Math.max(0,busy-dt);thunder-=dt;rising-=dt
  while(queue.length&&queue[0].time<=elapsed){
   const {x,y,z,r,mode,delay}=queue.shift()
   // Launch from the lower window rail and let each shell bloom higher in the
   // star field so the show clears the cabin roofline.
   const lift=1.37+(y-3.08)*.39
   shell(v(x*.56,-.86,z+.61),v(x*1.12,y+lift,z-1.7),r*1.185,mode,delay,new T.Quaternion(),null,true)
  }
  lamp.intensity=0
  let shade=busy>.21?Math.min(1,elapsed*1.34,busy):0
  for(let i=active.length-1;i>=0;i--){
   const e=active[i],{root,flash,box,outside}=e
   const age=e.t+=dt,t=age-e.delay
   if(age>e.end){dispose(e);continue}
   e.uniforms.clock.value=age
   if(!box){
    if(t>=0&&t<dt&&thunder<=0){play('boom');thunder=.132}
    if(t>=.47&&t<.47+dt&&e.mode!==3)play('crackle')
    if(!outside)shade=Math.max(shade,clamp(age*2.35)*clamp((2.36-t)*1.36))
   }
   for(const [k,h] of e.veils.entries()){
    h.visible=t>0&&t<1.81
    if(!h.visible)continue
    h.position.x+=dt*.074;h.position.y+=dt*(.06+.05*sin(k))
    h.scale.setScalar(1.11+1.49*t)
    h.material.opacity=.146*(1-Math.exp(-9*t))*Math.exp(-1.918*t)
   }
   flash.visible=t>=0&&t<.96
   if(!flash.visible)continue
   const flashLevel=Math.exp(-t*13),after=Math.exp(-t*3)
   flash.material.opacity=(box?.87:2.04)*flashLevel+.241*after
   flash.scale.setScalar((box?.85:1.77)*(1.46-Math.exp(-t*12)))
   const intensity=(box?1.24:outside?6.1:4.3)*(flashLevel+.47*after)
   if(lamp.intensity<intensity){
    lamp.intensity=intensity;lamp.color.set(e.color).lerp(new T.Color(white),.092)
    if(outside)lamp.position.set(.231*root.position.x,1.9,-2.62)
    else lamp.position.copy(root.position)
   }
  }
  adapt+=(shade-adapt)*(1-Math.exp(-dt*5))
 }
 return {step,burst,reveal,show,warm,resize:h=>pixels.value=h,quality:q=>density=q==='low'?.52:q==='high'?.81:1,
 get energy(){return adapt},get playing(){return busy>0},get count(){return active.length}}
}
