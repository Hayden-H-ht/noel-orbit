import {T} from './world.js'

// One static batch for glints, flecks of foil and curled paper. The seam
// starts the clock. No new materials, buffers or particle objects on reveal.
const vertexShader=/* glsl */`
attribute vec4 seed;
attribute vec2 corner;
uniform float elapsed,span,origin,secret;
uniform vec3 tint;
varying vec2 co;
varying vec3 tone;
varying float category,power;
void main(){
 float i=seed.x,j=seed.y,k=seed.z,l=seed.w;
 float signX=i<.5?-1.:1.;
 float kind=floor(l*4.);
 category=kind;
 float glint=step(1.5,kind);
 float t=max(0.,elapsed-mix(.21,.67,glint)*k);
 float a=t*(.74+.46*j);
 float s=1.-exp(-3.*a);
 float f=signX*(.068+(.43+.36*k)*s+.058*sin(7.*a+j*17.)*s);
 float y=origin+(.45+1.24*j)*s-.82*a*a;
 float depth=mix(-.42,-.064,k)+.244*glint*sin(j*78.);
 if(glint>.5){
  f+=.1*signX*sin(2.3*a+j*9.);
  y+=.18*sin(a*4.3+i*13.)+.32*a*a;
 }
 float spin=i*51.+a*(1.+4.*l);
 float c=cos(spin),b=sin(spin);
 vec2 radius=mix(vec2(.010,.025+.028*j),vec2(.024+.024*j),glint);
 if(kind<.5)radius=vec2(.016,.057+.032*k);
 float shimmer=.5+.5*sin(a*11.+31.*i);
 radius.x*=mix(.31+.69*abs(sin(spin*1.62)),1.,glint);
 radius*=mix(.79,1.,span)*(1.+.19*secret);
 if(glint>.5)radius*=.48+.75*shimmer;
 vec2 uv=corner*radius;
 vec2 p=vec2(span*f,y)+mat2(c,b,-b,c)*uv;
 vec3 pearl=vec3(1.,.858,.588);
 vec3 gold=vec3(1.,.496,.136);
 tone=mix(mix(gold,pearl,shimmer),tint,step(.39,fract(i*7.554))*.81);
 if(glint>.5)tone+=.36*shimmer;
 power=smoothstep(.0,.105,a)*(1.-smoothstep(.88+glint*.22,1.5+glint*.37,a));
 power*=mix(.76,.91*shimmer+.09,glint)*(1.-smoothstep(.69,.85,p.y));
 co=corner;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,depth,1.);
}
`
const fragmentShader=/* glsl */`
varying vec2 co;
varying vec3 tone;
varying float category,power;
void main(){
 vec2 uv=abs(co);
 float a=power;
 if(category<.5){
  float curl=abs(co.x-.57*sin(co.y*5.75));
  a*=1.-smoothstep(.21,.38,curl);
  a*=1.-smoothstep(.77,1.,uv.y);
 }else if(category<1.5){
  a*=(1.-smoothstep(.65,.98,uv.x))*(1.-smoothstep(.78,.99,uv.y));
 }else{
  float r=length(co);
  float blade=pow(max(.0,1.-max(uv.x,uv.y)),3.);
  float ray=(1.-smoothstep(.26,1.,r))*(1.-smoothstep(.012,.073+.17*blade,min(uv.x,uv.y)));
  a*=clamp(exp(-5.*r)+ray+.084*(1.-smoothstep(.27,.94,r)),0.,1.);
 }
 if(a<.008)discard;
 gl_FragColor=vec4(tone,a);
 #include <colorspace_fragment>
}
`
const swatches=[0xffb1ac,0xefdfff,0xb7f9dd,0xffcedc,0xffc295,0x99f5ed,0xcbe6ff,0xa1e3e1,0xf4c4ff]

export function openingLight(scene){
 let particles
 function warm(){
  if(particles)return particles
  const n=84,g=new T.BufferGeometry(),seed=[],corners=[],indices=[],positions=new Float32Array(n*12)
  const random=i=>{const x=Math.sin(219.67*i)*9777;return x-Math.floor(x)}
  for(let i=0;i<n;i++){
   const c=[random(i+.6),random(i+.27),random(i+.45),i<11?(i+.5)/44:.25+.75*(i-10.5)/(n-11)]
   for(let j=0;j<4;j++)seed.push(...c)
   corners.push(-1,-1,1,-1,1,1,-1,1)
   const first=4*i
   indices.push(first,first+1,first+2,first,first+2,first+3)
  }
  g.setAttribute('position',new T.BufferAttribute(positions,3))
  g.setAttribute('seed',new T.Float32BufferAttribute(seed,4))
  g.setAttribute('corner',new T.Float32BufferAttribute(corners,2))
  g.setIndex(indices)
  const uniforms={elapsed:{value:4},span:{value:1},origin:{value:0},secret:{value:0},tint:{value:new T.Color()}}
  const material=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms,transparent:true,depthWrite:false})
  particles=new T.Mesh(g,material)
  particles.renderOrder=7;particles.name='Torn foil and starlight'
  particles.frustumCulled=false;particles.visible=false;scene.add(particles)
  return particles
 }
 function launch(entry,aspect){
  const o=warm(),u=o.material.uniforms
  u.elapsed.value=0;u.span.value=Math.min(1.14,aspect)
  u.origin.value=aspect<1.08?-.203:-.37
  u.secret.value=entry.type===2?1:0
  u.tint.value.setHex(swatches[Number(entry.id.slice(0,2))-1]??0xffc38b)
  o.visible=true
 }
 function step(dt){
  if(particles?.visible){
   const u=particles.material.uniforms
   if((u.elapsed.value+=dt)>3.24)particles.visible=false
  }
 }
 return {step,warm,launch,clear(){if(particles)particles.visible=false}}
}
