import * as T from 'three'
import {scene,group,mesh,glow,PI,tau,v,cos,sin,clamp,smooth} from './world.js'
import {dice} from './textiles.js'

// The radiant is beyond the forward window. Every streak and its scattered
// sparks share a single instanced pass, including when the player goes outside.
export function meteorVeil(camera){
 const rand=dice(241225),squad=new T.InstancedBufferGeometry()
 const q=new T.PlaneGeometry(1,1)
 squad.setAttribute('position',q.attributes.position);squad.setIndex(q.index)
 const a=[],b=[],c=[],d=[],count=56
 for(let j=0;j<count;j++){
  const hero=j%9===0,id=j/9
  const x=hero?18+cos(id*2.46)*5:rand()*55-14
  const y=hero?13+sin(id*4.5)*3:rand()*18+5
  const z=hero?-31-rand()*2:-44-rand()*22
  const speed=hero?22+rand()*4:21+rand()*14
  const start=hero?id*1.246:rand()*8.9
  const angle=Math.atan2(39-y,68-x)+rand()*.061
  const lifespan=hero?2.08:1.36+rand()*.94
  const len=hero?13+rand()*3:6+rand()*6
  const size=hero?.967:.38+rand()*.372
  const tone=new T.Color([0xc8f4ff,0xffc78c,0xc7b9ff,0x92c8ff,0xbaffeb][j%5])
  for(let i=-2;i<(hero?34:10);i++){
   a.push(x,y,z,start)
   b.push(speed,angle,lifespan,len)
   c.push(tone.r,tone.g,tone.b,size)
   d.push(i,(rand()-.5)*2,rand(),j)
  }
 }
 for(const [name,values] of [['from',a],['course',b],['tint',c],['fleck',d]])squad.setAttribute(name,new T.InstancedBufferAttribute(new Float32Array(values),4))
 const phase={value:0},full={value:0},shift={value:0},material=new T.ShaderMaterial({
  transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
  uniforms:{phase,full,shift},
  vertexShader:`
  attribute vec4 from,course,tint,fleck;
  uniform float phase,full,shift;
  varying vec2 f;varying vec3 hue;varying float type,alpha;
  void main(){
   float t=phase-from.w;
   if(t<0.||t>course.z||(full<.5&&fleck.w>10.)){gl_Position=vec4(3.,3.,3.,1.);return;}
   float k=t/course.z,h=smoothstep(0.,.135,k)*(1.-smoothstep(.61,1.,k));
   vec2 dir=vec2(cos(course.y),sin(course.y));
   vec2 up=vec2(-dir.y,dir.x);
   float l=course.w*(.19+.81*smoothstep(0.,.37,k));
   vec3 p=from.xyz+vec3(-dir*course.x*t*(1.-.068*k),shift+1.36*t);
   p.y-=.84*t*t;
   type=fleck.x;
   f=position.xy*2.;
   alpha=h;hue=tint.rgb;
   float w=tint.w*1.12;
   if(type< -1.5){
    f.x=f.x*.5+.5;
    p.xy+=dir*(f.x*l-.054)+up*f.y*w*.44;
    p.y+=f.x*l*.061*t-.26*f.x*f.x;
   }else if(type<-.5){
    p.xy+=f*1.22*w;alpha*=1.+.23*sin(t*13.);
   }else{
    float life=fract(fleck.z+t*(1.4+.1*fleck.y));
    p.xy+=dir*life*l*.86+up*fleck.y*(.018+.66*life*life)+f*w*(.035+.134*(1.-life));
    p.y+=life*l*.055*t-.8*life*life;
    alpha*=pow(1.-life,1.85)*(.64+.31*sin(type+t*33.));
   }
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }`,
  fragmentShader:`
  varying vec2 f;varying vec3 hue;varying float type,alpha;
  void main(){
   float a;vec3 rgb=hue;
   if(type< -1.5){
    float d=abs(f.y)/(.56+.44*f.x);
    a=pow(max(0.,1.-f.x),2.3)*(2.1*exp(-18.*d*d)+.37*exp(-3.*d*d));
    rgb=mix(hue,vec3(1.),.39*(1.-f.x));
   }else{
    float r=dot(f,f);
    if(type<-.5){
     a=.30*exp(-5.*r)+1.1*exp(-73.*r)+.33*exp(-27.*abs(f.x*f.y)*8.-3.*r);
     rgb=mix(hue,vec3(1.),exp(-17.*r));
    }else a=exp(-4.9*r);
   }
   gl_FragColor=vec4(rgb,a*alpha);
  }`
 })
 const rain=mesh(scene,squad,material);rain.frustumCulled=false;rain.visible=false
 const glowTime={value:0},power={value:0}
 const curtain=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,blending:T.AdditiveBlending,depthWrite:false,forceSinglePass:true,
  uniforms:{clock:glowTime,power},
  vertexShader:`
   varying vec2 st;uniform float clock;
   void main(){
    st=uv;
    vec3 p=position;
    float th=uv.x*11.+clock*.46;
    p.y+=3.42*sin(th)+1.66*sin(3.7*th)+.85*sin(4.*th+clock);
    p.z+=3.9*cos(th*2.)+uv.y*4.;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,
  fragmentShader:`
   varying vec2 st;uniform float clock,power;
   void main(){
    float x=st.x+.014*st.y+.006*sin(st.y*4.+st.x*45.+clock);
    float k=.45+.21*sin(x*221.+clock*.61)+.11*sin(x*411.-clock*.34)+.136*sin(x*88.);
    vec3 color=mix(vec3(.035,.94,.676),vec3(.383,.153,1.),smoothstep(.022,.69,st.y+.12*sin(x*13.)));
    float a=power*k*smoothstep(.0,.074,st.y)*pow(max(.0,1.-st.y),2.52)*smoothstep(0.,.16,min(st.x,1.-st.x));
    gl_FragColor=vec4(color,a);
   }`})
 const lights=mesh(scene,new T.PlaneGeometry(105,16,180,7),curtain,0,9,-39)
 lights.visible=false;lights.renderOrder=-1
 return {step(t,active,polar){
  phase.value=active>0?11-active:t%31
  full.value=active>0?1:0
  rain.visible=phase.value<11
  shift.value=Math.min(0,camera.position.z+19)*.91
  glowTime.value=t;power.value=polar
  lights.position.z=-39+shift.value;lights.visible=polar>0
 }}
}

// A rising helix wraps around the real tree branches, in world space.
// Reuse the particles across tree taps and mix two tints along the spiral.
export function garland(tree){
 const n=192,points=new T.BufferGeometry(),pos=new T.BufferAttribute(new Float32Array(n*3),3)
 const col=new T.BufferAttribute(new Float32Array(n*3),3)
 points.setAttribute('position',pos);points.setAttribute('color',col)
 const material=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexColors:true,uniforms:{strength:{value:0}},
  vertexShader:`varying vec3 tone;void main(){tone=color;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(41./max(.65,-p.z),3.,39.);}`,
  fragmentShader:`varying vec3 tone;uniform float strength;void main(){vec2 p=gl_PointCoord-.5;float d=dot(p,p);float k=.34*exp(-26.*d)+1.4*exp(-150.*d)+.65*exp(-520.*abs(p.x*p.y)-17.*d);gl_FragColor=vec4(tone,k*strength);}`})
 const object=new T.Points(points,material);object.frustumCulled=false;object.visible=false;tree.add(object)
 const A=new T.Color(),B=new T.Color()
 let remaining=0
 return {light(i){
  remaining=6;object.visible=true
  const hues=[[0xffb741,0xffe8bf],[0x76fff1,0x729dff],[0xff7eaa,0xffd895],[0xb687ff,0x87edff]][i%4]
  A.setHex(hues[0]);B.setHex(hues[1])
 },step(dt){
  if(!object.visible)return
  remaining=Math.max(0,remaining-dt);const t=6-remaining
  material.uniforms.strength.value=smooth(t/.48)*smooth(remaining/1.51)
  object.visible=remaining>0
  for(let i=0;i<n;i++){
   const u=(i/n+t*.195)%1,angle=u*23+t*1.17+sin(14*i)*.115
   const r=1.212-u*1.106+.038*cos(t+.06*i)
   pos.setXYZ(i,r*sin(angle),.41+2.6*u+.056*sin(2.3*i+t),r*cos(angle))
   const q=.5+.5*sin(13*i+t*4),k=(.74+.26*sin(9*t+i))*smooth(u*7)*smooth((1-u)*8)
   col.setXYZ(i,k*(A.r+(B.r-A.r)*q),k*(A.g+(B.g-A.g)*q),k*(A.b+(B.b-A.b)*q))
  }
  pos.needsUpdate=col.needsUpdate=true
 }}
}
