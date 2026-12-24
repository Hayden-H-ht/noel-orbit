import * as T from 'three'
import {group,v,mesh,cos,sin,tau,smooth} from './world.js'
import {dice} from './joinery.js'

// Sky directions are measured in ship coordinates. Nothing is pasted onto the glass.
// An overhead curtain and a second, lower arc behind the aft observation windows.
const vertexShader=`
 varying vec3 direction;
 void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`
const fragmentShader=`
 varying vec3 direction;
 uniform float time,chart;
 float hash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.11369,.103,.0973));q+=dot(q,q.yzx+13.33);
  return fract((q.x+q.y)*q.z);
 }
 float noise(vec2 p){
  vec2 g=floor(p),u=fract(p);u=u*u*(3.-2.*u);
  return mix(mix(hash(g),hash(g+vec2(1.,0.)),u.x),mix(hash(g+vec2(0.,1.)),hash(g+1.),u.x),u.y);
 }
 float mist(vec2 p){
  float n=.49*noise(p);
  p=mat2(1.87,1.38,-1.38,1.87)*p-1.9;n+=.27*noise(p);
  p=mat2(1.73,1.51,-1.51,1.73)*p+5.6;n+=.136*noise(p);
  p=mat2(1.67,1.38,-1.38,1.67)*p+9.1;return n+.082*noise(p);
 }
 vec3 curtain(vec2 p,float t){
  float phase=p.x*.67;
  float twist=.052*sin(phase*8.+t*.32)+.026*cos(phase*14.-t*.32)+.012*sin(p.x*31.+t*.28);
  float z=p.y+twist+.04*sin(p.x*4.+t*.23);
  float filament=p.x+.028*sin(z*6.+p.x*16.+t*.45)+.136*z+.023*cos(p.x*8.-t*.39);
  float ray=.16+.49*noise(vec2(filament*72.-t*.31,t*.23))+.35*noise(vec2(filament*187.+t*.67,t*.12));
  float energy=.44+.77*noise(vec2(p.x*4.,t*.29));
  float body=smoothstep(-.026,.016,z)*exp(-max(0.,z)*10.);
  float foot=exp(-abs(z)*63.);
  float air=exp(-abs(z)*6.);
  vec3 ice=mix(vec3(.014,.34,.32),vec3(.018,.086,.29),smoothstep(-.01,.11,z));
  vec3 veil=mix(ice,vec3(.129,.032,.193),smoothstep(.084,.24,z));
  return energy*(veil*ray*(.53*body+.26*foot)+air*vec3(.012,.025,.075));
 }
 void main(){
  vec3 d=normalize(direction);
  float cap=smoothstep(.215,.43,d.y);
  float aft=smoothstep(.61,.96,d.z)*(1.-smoothstep(.3,.71,abs(d.y)));
  if(cap+aft<.0003)discard;
  float t=time*.43;
  vec3 col=vec3(0.);
  if(cap>.0001){
   vec2 p=vec2(d.z-.145*d.x,d.x+.347*d.z+.104);
   p.y=mix(p.y,d.y-.493+.223*d.x,smoothstep(.53,.83,-d.z));
   float a=mist(p*6.+vec2(0.,t*.027));
   float g=mist(p.yx*21.+a*3.-t*.011);
   float y=p.y-.209+.193*(a-.45);
   float vapor=exp(-abs(y)*5.)*pow(.41+g,3.)*(1.-smoothstep(.53,.71,a)*.7);
   vec3 cloud=mix(vec3(.035,.078,.233),vec3(.179,.045,.233),smoothstep(.25,.65,a));
   vec3 n=cloud*vapor*1.06+curtain(p,t);
   n+=curtain(vec2(p.x*1.76,-p.y+.39),t*.82).bgr*.25;
   col+=n*cap*(.95+.52*chart);
  }
  if(aft>.0001){
   vec2 p=vec2(d.x*1.6,d.y-.081+.099*sin(d.x*5.-.8));
   col+=curtain(p,t)*aft*(.43+.6*chart);
  }
  gl_FragColor=vec4(col,1.);
 }
`
const starFX=`
 varying vec3 light;
 void main(){
  vec2 p=(gl_PointCoord-.5)*2.;
  float d=dot(p,p);
  float r=exp(-d*5.5)+.39*exp(-77.*abs(p.x*p.y))*max(0.,1.-d);
  gl_FragColor=vec4(light,r);
 }`
// Asterisms in an illustrative chart above the observer, north toward the bridge.
const lines=[
 [[-.256,-.426],[-.19,-.393],[-.132,-.472],[-.067,-.424],[.013,-.514]],
 [[.008,-.102],[.093,-.068],[.186,-.088],[.256,-.064],[.344,-.122],[.285,-.232],[.196,-.2],[.256,-.064]],
 [[-.248,-.201],[-.084,-.152],[-.162,-.054],[-.19,-.039],[-.218,-.024],[-.296,.12],[-.093,.149],[-.162,-.054]],
 [[-.248,-.201],[-.218,-.024]],
 [[.056,.134],[.145,.202],[.267,.132],[.175,.077],[.056,.134],[.143,.262]]
]
export function skylight(scene){
 const dome=group(scene),time={value:0},chart={value:0}
 const opts={transparent:true,depthWrite:false,blending:T.AdditiveBlending}
 const mat=new T.ShaderMaterial({...opts,side:T.BackSide,uniforms:{time,chart},vertexShader,fragmentShader})
 const shell=mesh(dome,new T.SphereGeometry(490,56,36),mat)
 shell.renderOrder=-2
 const capacity=3*(10420+lines.reduce((n,line)=>n+line.length,0))
 const seg=[],a=new Float32Array(capacity),b=new Float32Array(capacity),c=new Float32Array(capacity),rng=dice(147627)
 const direction=v(),light=new T.Color()
 let cursor=0
 const hue=[0x8fdcff,0xffebb6,0xd4dcff,0x7fbaff,0xffe7eb].map(x=>new T.Color(x))
 function star(x,y,z,size,l,charted=0){
  direction.set(x,y,z).normalize().multiplyScalar(342).toArray(a,cursor)
  b[cursor]=size;b[cursor+1]=rng()*6.28;b[cursor+2]=charted
  light.copy(hue[Math.floor(rng()*hue.length)]).multiplyScalar(l).toArray(c,cursor)
  cursor+=3
 }
 for(let i=0;i<10420;i++){
  const z=rng()*1.95-.975
  const x=(rng()+rng()+rng()-1.5)*.45+.075-.32*z
  const y=Math.sqrt(1-x*x-z*z)
  if(!(y>.46))continue
  const s=rng()**12
  star(x,y,z,1+s*1.83+9*(s>.992),(.067+.587*s)*smooth((y-.46)*4))
 }
 for(const line of lines){
  let last=null
  for(const [x,z] of line){
   const dir=v(x,Math.sqrt(1-x*x-z*z),z).multiplyScalar(345)
   if(last)seg.push(...last.toArray(),...dir.toArray())
   star(...dir.toArray(),2.2+1.3*rng(),1,1)
   last=dir
  }
 }
 const strokes=new T.BufferGeometry()
 strokes.setAttribute('position',new T.Float32BufferAttribute(seg,3))
 const joined=new T.LineSegments(strokes,new T.LineBasicMaterial({...opts,color:0xb4edff,opacity:0}))
 dome.add(joined)
 const stars=new T.BufferGeometry()
 for(let [key,buffer] of [['position',a],['seed',b],['hue',c]])stars.setAttribute(key,new T.BufferAttribute(buffer.subarray(0,cursor),3))
 const starMat=new T.ShaderMaterial({...opts,uniforms:{time,chart},fragmentShader:starFX,vertexShader:`
  attribute vec3 seed,hue;varying vec3 light;uniform float time,chart;
  void main(){
   light=hue*(.8+.2*cos(seed.y+time*.71))*(1.+seed.z*chart*1.2);
   gl_PointSize=seed.x+seed.z*chart*7.;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`})
 dome.add(new T.Points(stars,starMat))
 return (t,amount)=>{
  time.value=t;chart.value=amount
  joined.visible=amount>.001;joined.material.opacity=.66*amount
 }
}
