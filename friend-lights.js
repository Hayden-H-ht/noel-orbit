import * as T from 'three'
import {tau,PI,v,group,add,glow,mat,mesh,lit,texture,clamp,smooth,sin,cos,ring,ball} from './world.js'
import {star} from './cabin.js'

// The tiny feedback sprites stay in hand space and share geometry and a single texture.
export function stageLights(scene){
 const map=texture(768,192,c=>{
  c.lineJoin=c.lineCap='round'
  c.translate(96,96)
  const heart=new Path2D('M0 62 C-115 -7 -48 -94 0 -42 C48 -94 115 -7 0 62Z')
  const rose=c.createLinearGradient(0,-64,0,70)
  rose.addColorStop(0,'#ffc4b6');rose.addColorStop(.49,'#ff437b');rose.addColorStop(1,'#bf1f68')
  c.shadowBlur=20;c.shadowColor='#ff4874';c.fillStyle=rose;c.strokeStyle='#ffedd5';c.lineWidth=5;c.fill(heart);c.stroke(heart)
  c.fillStyle='white';c.beginPath();c.ellipse(-34,-36,12,6,-.6,0,tau);c.fill()
  c.translate(192,0);c.shadowColor='#ffac42';c.shadowBlur=28
  c.fill(new Path2D('M0 -84 Q7 -8 71 0 Q6 8 0 84 Q-7 8 -71 0 Q-7 -8 0 -84'))
  c.translate(192,0);c.shadowBlur=12;c.strokeStyle='#fff7c7'
  c.fill(new Path2D('M-28 31 L-28 -46 L51 -62 L51 14 L42 14 L42 -36 L-18 -24 L-18 31Z'))
  for(let i=0;i<2;i++){c.beginPath();c.ellipse(i?31:-40,i?17:35,23,15,-.31,0,tau);c.fill()}
  c.translate(192,0);c.shadowBlur=8;c.shadowColor='#fcfcff'
  const shine=c.createRadialGradient(0,0,5,0,0,66)
  shine.addColorStop(0,'#78dfff0b');shine.addColorStop(.76,'#83ecff4d');shine.addColorStop(.94,'#ffb8d78f');shine.addColorStop(1,'#fff8da')
  c.fillStyle=shine;c.beginPath();c.arc(0,0,64,0,tau);c.fill()
  c.beginPath();c.arc(0,0,46,-2.73,-1.84);c.lineWidth=9;c.stroke()
 })
 const quad=new T.PlaneGeometry(1,1),limit=108
 const geo=new T.InstancedBufferGeometry()
 geo.index=quad.index;geo.setAttribute('position',quad.attributes.position);geo.setAttribute('uv',quad.attributes.uv)
 const attr=(n,k)=>{
  const buf=new T.InstancedBufferAttribute(new Float32Array(limit*k),k).setUsage(T.DynamicDrawUsage)
  geo.setAttribute(n,buf);return buf
 }
 const place=attr('origin',3),kind=attr('traits',4),tint=attr('ink',3)
 const m=new T.ShaderMaterial({uniforms:{atlas:{value:map}},transparent:true,depthWrite:false,
  vertexShader:`attribute vec3 origin,ink;attribute vec4 traits;varying vec2 tex;varying vec4 color;
   void main(){
    float a=traits.x;
    vec2 p=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy*traits.y;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(origin+vec3(p,0.),1.);
    color=vec4(ink,traits.w);tex=vec2((traits.z+uv.x)/4.,uv.y);
   }`,
  fragmentShader:`uniform sampler2D atlas;varying vec2 tex;varying vec4 color;void main(){gl_FragColor=texture2D(atlas,tex)*color;}`})
 const bits=mesh(scene,geo,m);bits.renderOrder=21;bits.frustumCulled=false;bits.visible=false
 const dust=[]
 let salt=124717
 function rand(){salt=(Math.imul(1664525,salt)+1013904223)>>>0;return salt/4294967296}
 function puff(pos,glyph=1,n=7,color=0xffdb87,strength=1){
  for(let j=0;j<n;j++){
   const a=tau*((j+rand())/n),d=(.085+.176*rand())*strength
   const heart=glyph===0,spark=glyph===1,bubble=glyph===3
   const rgb=new T.Color(heart||bubble?0xffffff:color)
   if(spark)rgb.multiplyScalar(2.4)
   const size=(spark?.032:bubble?.054:.062)*(.62+.99*rand())*Math.min(1.4,strength)
   const duration=(spark?.72:1.08)*(.78+.58*rand())
   dust.push({src:pos.clone(),d:v(cos(a)*d,(spark?.017:.18)+sin(a)*d*(heart?.55:1),rand()*.04),
    glyph,size,duration,age:-rand()*.096,spin:rand()-.5,rgb})
  }
  if(dust.length>limit)dust.splice(0,dust.length-limit)
 }
 function step(dt){
  let count=0
  for(let i=dust.length-1;i>=0;i--){
   const b=dust[i],u=(b.age+=dt)/b.duration
   if(u<0)continue
   if(u>=1){dust.splice(i,1);continue}
   const k=1-(1-u)**2,s=b.glyph===1
   place.setXYZ(count,b.src.x+b.d.x*k+.021*sin(7*u+b.spin*6),b.src.y+b.d.y*k+u*u*(s?-.107:.124),b.src.z+b.d.z*k)
   kind.setXYZW(count,b.spin*(.73+u*1.23),b.size*Math.min(1,10*u)*(1-.39*u),b.glyph,1-smooth((u-.54)/.46))
   tint.setXYZ(count++,b.rgb.r,b.rgb.g,b.rgb.b)
  }
  bits.visible=count>0;geo.instanceCount=count
  if(count)place.needsUpdate=kind.needsUpdate=tint.needsUpdate=true
 }
 function clear(){dust.length=0;bits.visible=false}
 return {step,puff,clear}
}
export function starButtons(scene){
 const disk=texture(384,384,c=>{
  c.translate(192,192)
  const a=c.createRadialGradient(0,0,0,0,0,184)
  a.addColorStop(0,'#ffffcb');a.addColorStop(.19,'#ffce5ee3');a.addColorStop(.4,'#ffaf4389');a.addColorStop(.64,'#ffbe441f');a.addColorStop(1,'#de752a00')
  c.fillStyle=a;c.fillRect(-192,-192,384,384)
  c.shadowColor='#ffdb70';c.shadowBlur=9;c.strokeStyle='#fff5ccdc';c.lineWidth=3
  for(let j=0;j<3;j++){
   const k=j*tau/3
   c.beginPath();c.arc(0,0,102,k,k+1.38);c.stroke()
   c.fillStyle='#fff5d7';c.beginPath();c.arc(cos(k+1.76)*102,sin(k+1.76)*102,5,0,tau);c.fill()
  }
 })
 const material=mat(0xffc344,{specular:0xffffd4,emissive:0xffa300,emissiveIntensity:.7,shininess:35})
 return Array.from({length:3},(_,i)=>{
  const o=group(scene),edge=star(o,lit(0x8b4424),.073,0,0,0),gem=star(o,material,.066,0,0,.009)
  const glint=star(o,lit(0xfff7ca),.043,0,.002,.017)
  const light=add(o,new T.Sprite(new T.SpriteMaterial({map:disk,transparent:true,depthWrite:false})),0,0,-.015)
  light.scale.setScalar(.366);o.visible=false
  return {o,light,step(t){
   light.material.rotation=-.82*t+i*1.47
   edge.rotation.y=gem.rotation.y=glint.rotation.y=.3*sin(t*3.2+i)
   o.rotation.z=.14*sin(t*3.62+i)
  }}
 })
}
export function winner(scene){
 const o=group(scene)
 const metal=mat(0xffcc55,{emissive:0xffb02c,emissiveIntensity:.48,specular:0xffedb2})
 const frost=lit(0xfff7cb)
 ring(o,metal,.104,.0061,0,0,0).rotation.x=PI/2
 ring(o,frost,.102,.002,0,-.008,0).rotation.x=PI/2
 for(let j=0;j<10;j++){
  const a=tau*j/10,x=.101*sin(a),z=.101*cos(a)
  const jewel=star(o,j%2?frost:metal,j%2?.011:.019,x,j%2?.006:.016,z)
  jewel.rotation.y=a
 }
 glow(o,0xffb53b,.36,0,0,0,.54)
 o.visible=false;return o
}

