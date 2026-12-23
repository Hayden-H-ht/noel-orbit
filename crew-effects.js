import * as T from 'three'

// A real decal for each toy rather than a font glyph. The texture is shared by the album and flight scene.
export const themes=[
 ['耳畔花雨',0xff91b3,0xb3e7ff,0xffdb7e],['太妃糖旋涡',0xff9551,0xffe7b8,0xffca7c],
 ['海盐浪花',0x2ec3f6,0x8cffef,0xffe2a8],['木马金铃',0xfe9864,0xffcf79,0xffeed0],
 ['丁香花瓣',0xa38aff,0xffd1fe,0xffcdba],['海蓝气泡',0x4cece8,0x9fd7ff,0xffa2b5],
 ['月牙晚安',0x9466ff,0xffcd64,0x80dfff],['绵羊云卷',0xffa9ce,0xfff8dc,0xfbc4f5],
 ['小狗足印',0xff4533,0xffc889,0xffead0],['焦糖布丁',0xff921d,0xffdb55,0xfff8b7],
 ['薄荷飞羽',0x26e8c2,0xffaa9c,0xffddba],['极光潮汐',0x42ffe9,0x7d7bff,0xf781ff],
 ['月光书签',0xffca5e,0xd29afe,0xffe7bd],['霜糖冰晶',0x6bcfff,0xcbeeff,0xff7077],
 ['栗色星芒',0xff9b39,0xffda91,0xffecd2],['紫夜琴弦',0xa051ff,0xff8ddf,0xffdb82]
]
let atlas
function glyphs(){
 if(atlas)return atlas
 const canvas=document.createElement('canvas');canvas.width=canvas.height=768
 const c=canvas.getContext('2d')
 for(let i=0;i<16;i++){
  c.save();c.translate((i%4+.5)*192,(Math.floor(i/4)+.5)*192);c.scale(1.76,1.76)
  c.fillStyle=c.strokeStyle='#ffffff';c.lineWidth=4.8;c.lineCap='round';c.lineJoin='round'
  function path(s,fill=true){const p=new Path2D(s);if(fill)c.fill(p,'evenodd');else c.stroke(p)}
  function dot(x,y,r,b=r,rotation=0,fill=true){
   c.beginPath();c.ellipse(x,y,r,b,rotation,0,Math.PI*2);if(fill)c.fill();else c.stroke()
  }
  function star(x,y,r){
   c.beginPath()
   for(let j=0;j<8;j++){const a=Math.PI*j/4,b=j%2?r*.28:r;c.lineTo(x+Math.cos(a)*b,y+Math.sin(a)*b)}
   c.closePath();c.fill()
  }
  if(i===0){
   for(let j=0;j<5;j++){c.rotate(Math.PI*2/5);path('M0 -4 Q-25 -20 -13 -37 Q-6 -44 0 -34 Q7 -44 13 -37 Q24 -20 0 -4')}
   dot(0,0,6)
  }else if(i===1){
   c.rotate(-.32);dot(0,0,22,16)
   path('M-20 -9L-38 -20Q-32 -7 -42 0Q-32 7 -38 20L-20 9Z M20 -9L38 -20Q32 -7 42 0Q32 7 38 20L20 9Z')
  }else if(i===2){
   path('M-40 1 Q-40 -30 -17 -22 Q-12 -39 1 -38 Q16 -38 19 -22 Q41 -28 41 0 L16 26 Q0 36 -16 26Z M-26 -11 L-7 19 L-19 -14Z M-4 -27 L0 16 L4 -27Z M27 -12 L8 18 L20 -13Z')
  }else if(i===3){
   path('M-32 20 Q-23 9 -24 -3 Q-26 -22 -10 -28 Q-8 -42 0 -42 Q9 -42 10 -28 Q27 -21 24 -2 Q24 10 34 20 Z M-16 12 L-9 -10 L-10 12Z');dot(1,28,8)
  }else if(i===4){
   for(let j=0;j<5;j++){c.rotate(Math.PI*2/5);dot(0,-24,10,16)}dot(0,0,6)
  }else if(i===5){
   dot(-8,8,30,30,0,false);dot(23,-26,14,14,0,false)
   path('M-28 5 Q-25 -8 -12 -12',false);dot(34,17,5);dot(-24,13,3.5)
  }else if(i===6){
   path('M12 -37 A38 38 0 1 0 38 14 A34 34 0 0 1 12 -37')
   star(19,-15,17)
  }else if(i===7){
   c.lineWidth=7
   path('M5 3 C8 -9 -11 -11 -12 2 C-14 23 20 24 22 -1 C24 -31 -21 -36 -30 -3 C-40 38 29 53 39 0 C43 -23 25 -39 11 -39',false)
  }else if(i===8){
   for(let j=0;j<4;j++)dot((j-1.5)*17,-23+Math.abs(j-1.5)*6,7,11,(j-1.5)*.27)
   path('M0 -3 C-14 -3 -31 14 -28 27 Q-25 37 -13 34 Q0 29 13 34 Q28 36 29 24 Q23 -3 0 -3')
  }else if(i===9){
   path('M-33 19L-23 -18Q-20 -25 0 -25T23 -18L33 19Q34 26 0 26T-33 19ZM-24 7L-14 -12L-17 7Z')
   dot(0,33,42,4);dot(-2,-34,8)
  }else if(i===10){
   path('M-34 27Q-30 -6 2 -18Q29 -26 35 -40Q45 -20 26 -10Q37 -3 16 10Q24 17 -2 24Q-20 29 -34 27ZM-24 21L26 -18L-9 16Z')
  }else if(i===11){
   path('M0 -42 Q-13 -20 -26 0 C-45 38 18 61 30 15 Q34 -3 0 -42Z M-19 -1 Q-16 18 0 25 Q-26 21 -19 -1Z')
  }else if(i===12){
   path('M-36 -36Q12 -29 0 9Q-10 27 -39 12C-15 53 45 34 37 -10Q27 -49 -36 -36Z');star(-14,-6,19)
  }else if(i===13){
   c.lineWidth=5
   for(let j=0;j<6;j++){
    c.rotate(Math.PI/3);path('M0 0 L0 -41 M-11 -30 L0 -19 L11 -30',false)
   }
  }else if(i===14){
   star(-6,0,41);star(22,-25,14);star(25,21,11)
  }else{
   path('M-20 24 L-20 -26 L31 -40 L31 14 L25 14 L25 -22 L-13 -12 L-13 24Z')
   dot(-27,26,15,10,-.36);dot(18,14,15,10,-.36)
  }
  c.restore()
 }
 atlas=new T.CanvasTexture(canvas);atlas.anisotropy=4
 return atlas
}
const header=`
uniform float time,focusSize,life,style,drift,spin;
uniform vec3 focus,a,b,c;
varying vec3 hue;
varying float power,kind;
varying vec2 coord;
const float TAU=6.28318530718;
float gate(float t,float dur){return smoothstep(0.,.075,t)*(1.-smoothstep(dur*.51,dur,t));}
vec3 palette(float t){return mix(mix(a,b,smoothstep(0.,.47,t)),c,smoothstep(.49,1.,t));}
`
const vertexCommon=header+`
vec2 projected(vec4 mv,vec4 fb){
 return mv.xy*(projectionMatrix[3][3]>.5?1.:fb.z/min(-.08,mv.z))-fb.xy;
}
`
const sprites=vertexCommon+`
attribute vec4 meta,seed;
void main(){
 kind=meta.x;
 float i=meta.y,j=meta.z,r=meta.w;
 float phi=seed.x*TAU+spin,k=seed.y,s=seed.z,trail=seed.w;
 bool secret=style==11.||style==15.;
 hue=palette(r);
 vec2 size=vec2(.03);
 float angle=0.,t=time;
 vec3 p=vec3(0.);
 power=1.;
 if(kind<.5){
  // A trail of luminous grains follows each initial, drag-decelerated spark.
  float f=max(0.,t-i*.15-trail*.225);
  float drag=1.-exp(-3.14*f),dist=drag*(.34+.7*k);
  p=vec3(cos(phi)*dist,(.26+1.25*s)*drag+.4*f-1.04*f*f*(1.-.79*drift),sin(phi)*dist);
  size=vec2((.026+j*.042)*(1.-trail*.74));
  power=(1.-smoothstep(.36,1.04+k*.28,f))*step(.001,f)*pow(1.-trail,1.94);
  hue=mix(vec3(1.,.84,.41),hue,smoothstep(.01,.41,f));
 }else if(kind<1.5){
  // Glints rise along the path of the toy, then slow into a rotating crown.
  float f=t-.37*s;
  float u=clamp(f/1.47,0.,1.),rad=(.26+.42*j)*smoothstep(0.,.44,f);
  float d=phi+u*(3.7+2.9*r)+.74*sin(u*4.);
  vec3 target=focus*min(1.,u*3.62);
  p=target+vec3(rad*cos(d),mix(-.22,.59,u)+.17*(k-.5),rad*sin(d));
  float flick=pow(.5+.5*sin(t*9.4+k*71.),4.);
  size=vec2((.016+.085*flick)*(.72+.6*k));angle=i+t*.46;
  power=gate(f,life-.47)*(.42+flick);
 }else if(kind<2.5){
  // Thin foil strips tumble about two axes, losing speed and fluttering as they fall.
  float f=max(0.,t-i*.27),dx=1.-exp(-2.37*f);
  float d=(.29+.84*k)*dx;
  p=vec3(d*cos(phi),(.46+1.39*s)*dx+.22*f-.84*f*f*(1.-.84*drift),d*sin(phi));
  p.xz+=.089*sin(5.*f+phi)*vec2(sin(phi),cos(phi))*f;
  angle=t*(1.4+j*5.)+phi;
  float roll=sin(k*25.+f*(8.+11.*r));
  size=vec2((.012+.019*j)*(.18+.82*abs(roll)),.043+.048*j);
  power=gate(f,1.6+.75*k)*.93;
  hue=mix(hue,vec3(1.,.91,.68),pow(abs(roll),7.)*.88);
 }else if(kind<3.5){
  // Themed enamel silhouettes. Stay out of the face area even from an oblique view.
  float f=t-.14-.52*s;
  float u=smoothstep(0.,.73,f),theta=phi+f*(.54+k*.55);
  float rad=(.43+.35*j)*(.25+.75*u)+.13*smoothstep(1.,2.,f);
  p=focus*min(1.,.19+u*1.65)+vec3(rad*cos(theta),-.23+.61*i+.18*sin(phi+f*2.73)+.12*f,rad*sin(theta));
  size=vec2((.078+.085*r)*(.42+.58*u));angle=.39*sin(phi+2.2*t)+.24*(i-.5);
  power=gate(f,life-.58);
 }else if(kind<4.5){
  float f=max(t,0.);
  p.y=.08;
  size=vec2(1.13,.079)*(.63+f*1.6);
  angle=seed.x*1.7-.85;power=1.7*exp(-6.4*f);hue=mix(c,vec3(1.),.61);
 }else if(kind<5.5){
  // Sheets of mist under the floating figure.
  float f=max(t-.04,0.);
  p=focus*.77+vec3(0.,-.098,0.);
  size=vec2(.63+.96*smoothstep(0.,.5,f));
  power=gate(f,life-.23)*.22;
 }else{
  float f=t-.33;
  float d=phi+f*1.04;
  p=focus+vec3(cos(d)*.456,-.375+.036*sin(d*2.+.4),sin(d)*.456);
  angle=-.19*cos(d);
  size=vec2(.045,.073+.071*pow(.5+.5*sin(t*10.+d*7.),3.));
  power=gate(f,life-.38)*.91;
  hue=mix(vec3(.85,.49,1.),vec3(1.,.91,.57),.5+.5*cos(phi*3.));
 }
 vec4 mv=modelViewMatrix*vec4(p*focusSize,1.);
 vec4 fb=modelViewMatrix*vec4(focus*focusSize,1.);
 if(kind>4.5&&kind<5.5)mv.z=min(mv.z,fb.z-.35*focusSize);
 // Perspective-correct clearance in the local plane through the face.
 if(kind<4.5||kind>5.5){
  vec2 q=projected(mv,fb);
  float protect=length((q-vec2(0.,.087))*vec2(.958,1.));
  power*=mix(1.,smoothstep(.266*max(1.,focusSize*1.3),.408*max(1.,focusSize*1.2),protect),smoothstep(.15,.42,time));
 }
 coord=uv;
 mat2 rot=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
 mv.xy+=rot*(position.xy*size*focusSize);
 gl_Position=projectionMatrix*mv;
 if(power<.006||mv.z>-.08)gl_Position=vec4(2.,2.,2.,1.);
}`
const frag=header+`
uniform sampler2D sheet;
void main(){
 vec2 z=2.*coord-1.;
 float r=dot(z,z),alpha=power;
 vec3 col=hue;
 if(kind<.5){
  col*=.55*exp(-r*5.)+2.8*exp(-r*26.);
 }else if(kind<1.5){
  float ray=exp(-abs(z.x*z.y)*74.)*max(0.,1.-r);
  col*=ray+exp(-r*8.)*1.78;
 }else if(kind<2.5||kind>5.5){
  alpha*=1.-smoothstep(.72,1.,max(abs(z.x),abs(z.y)));
  col*=1.32-.25*z.y;
 }else if(kind<3.5){
  vec2 tc=vec2(mod(style,4.),3.-floor(style/4.));
  float printAlpha=texture2D(sheet,(tc+coord)*.25).a;
  col=mix(hue,vec3(1.,.94,.7),.16+.19*coord.y)*1.47;
  alpha*=printAlpha;
 }else if(kind<4.5)col*=exp(-r*6.);
 else col*=max(0.,exp(-r*3.)-.048);
 #ifdef STUDIO
  if(kind<1.5||(kind>3.5&&kind<5.5)){
   float strength=max(.00001,max(col.r,max(col.g,col.b)));
   alpha*=min(1.,strength);
   col/=strength;
  }
 #endif
 if(alpha<.003)discard;
 gl_FragColor=vec4(max(col,vec3(0.)),clamp(alpha,0.,1.));
 #include <colorspace_fragment>
}`
const silk=vertexCommon+`
uniform float pass;
void main(){
 coord=uv;float q=uv.x,w=uv.y-.5;
 float t=time-.085*pass;
 float u=smoothstep(0.,.68,t);
 float theta=TAU*(1.21*q+.5*pass)+t*2.43;
 bool polar=style==11.;
 bool note=style==15.;
 float h=(polar?.228:note?.065:.035);
 float rad=(.32+.29*q+.035*sin(4.*theta+1.2*t))*u;
 vec3 p=vec3(rad*cos(theta),-.42+q*.88+.046*sin(theta*2.+t)+w*h,rad*sin(theta));
 vec4 mv=modelViewMatrix*vec4((focus+p)*focusSize,1.);
 vec4 fb=modelViewMatrix*vec4(focus*focusSize,1.);
 float farSide=1.-smoothstep(-.24,.115,(mv.z-fb.z)/focusSize);
 float space=smoothstep(.27*max(1.,focusSize*1.3),.394*max(1.,focusSize*1.2),length(projected(mv,fb)-vec2(0.,.094)));
 power=gate(t,life-.13)*smoothstep(.01,.185,q)*(1.-smoothstep(.75,.997,q));
 power*=max(farSide,space*.89);
 hue=palette(.5+.46*sin(q*5.6+t*1.44+pass*2.88));
 gl_Position=projectionMatrix*mv;
}`
const silkFrag=header+`
void main(){
 float d=abs(coord.y-.5);
 float ray=pow(.5+.5*sin(coord.x*316.+2.*sin(coord.x*80.+time*4.)),4.);
 float g=exp(-d*27.);
 if(style==11.)g=.62*exp(-abs(coord.y-.28)*22.)+(.26+ray*.6)*pow(clamp(1.-coord.y,0.,1.),1.63)*smoothstep(0.,.27,coord.y);
 else if(style==15.)g=exp(-d*21.)+.28*exp(-abs(d-.31)*39.);
 if(!(power*g>.002))discard;
 gl_FragColor=vec4(hue*1.37,clamp(power*g,0.,1.));
 #include <colorspace_fragment>
}`

function instances(type,light){
 const plane=new T.PlaneGeometry(),g=new T.InstancedBufferGeometry()
 g.setIndex(plane.index);g.setAttribute('position',plane.attributes.position);g.setAttribute('uv',plane.attributes.uv)
 const attrs=[],salt=[]
 let x=(1379+type*41)|0
 function next(){x=(Math.imul(1664525,x)+1013904223)>>>0;return x/4294967296}
 function emit(k,count,tail=1){
  for(let i=0;i<count;i++){
   const info=[k,next(),next(),next()],phi=next(),y=next(),z=next()
   for(let j=0;j<tail;j++){attrs.push(...info);salt.push(k===6?i/count:phi,y,z,j/tail)}
  }
 }
 if(type===0){
  emit(0,light?42:86,light?5:9);emit(1,light?54:135);emit(4,3);emit(5,1)
 }else if(type===1){emit(2,light?28:64);emit(3,light?13:23)}
 else emit(6,28)
 g.instanceCount=attrs.length/4
 g.setAttribute('meta',new T.InstancedBufferAttribute(new Float32Array(attrs),4))
 g.setAttribute('seed',new T.InstancedBufferAttribute(new Float32Array(salt),4))
 return g
}

export function wishes(scene,closeup=false){
 const sheets=glyphs(),strip=new T.PlaneGeometry(1,1,147,4)
 const cache=new Map(),pool=[],limit=closeup?1:5
 let low=false,next=0,spin=0
 function geom(type){
  const key=type+Number(low)*10
  if(!cache.has(key))cache.set(key,instances(type,low))
  return cache.get(key)
 }
 function slot(){
  const root=new T.Group();scene.add(root);root.name='StarCrew / reveal'
  const uniforms={time:{value:0},spin:{value:0},life:{value:0},style:{value:0},focus:{value:new T.Vector3()},focusSize:{value:1},drift:{value:0},a:{value:new T.Color()},b:{value:new T.Color()},c:{value:new T.Color()},sheet:{value:sheets}}
  const layers=[]
  for(let i=0;i<5;i++){
   const band=i>2
   const m=new T.ShaderMaterial({defines:closeup?{STUDIO:1}:{},uniforms:{...uniforms,pass:{value:i-3}},vertexShader:band?silk:sprites,fragmentShader:band?silkFrag:frag,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,blending:closeup||i===1||i===2?T.NormalBlending:T.AdditiveBlending})
   const o=new T.Mesh(band?strip:geom(i),m)
   o.renderOrder=i===1?12:i===2?10:9;o.frustumCulled=false
   root.add(o);layers.push(o)
  }
  const s={root,layers,uniforms,live:false}
  pool.push(s);return s
 }
 function release(s){
  s.root.visible=false;s.live=false;s.toy=null
 }
 function launch(id,toy,source,magnitude=1){
  if(!themes[id])return
  const s=pool.find(s=>!s.live)||(pool.length<limit?slot():pool[next++%limit])
  const u=s.uniforms
  s.live=s.root.visible=true;s.toy=toy;s.root.position.copy(source)
  spin=(spin+2.399963)%6.28319;u.spin.value=spin;u.time.value=0;u.life.value=(id===11||id===15)?3.28:2.43;u.style.value=id;u.focus.value.set(0,0,0)
  u.focusSize.value=magnitude
  ;[u.a,u.b,u.c].forEach((p,i)=>p.value.setHex(themes[id][1+i]))
  for(let i=0;i<3;i++)s.layers[i].geometry=geom(i)
  s.layers[2].visible=id===15
  s.layers[4].visible=(id===11||id===15)||!low
  return s
 }
 function step(dt,drift=0){
  for(const s of pool)if(s.live){
   const u=s.uniforms
   u.time.value+=dt
   if(u.time.value>u.life.value||!s.toy?.parent||!s.toy.visible){release(s);continue}
   u.drift.value=drift
   u.focus.value.copy(s.toy.position).sub(s.root.position).divideScalar(u.focusSize.value)
  }
 }
 return {launch,step,warm(){if(!pool.length)release(slot())},clear:()=>pool.forEach(release),quality(q){low=q==='low'},
  get active(){return pool.filter(s=>s.live).map(s=>s.uniforms.style.value)}}
}

