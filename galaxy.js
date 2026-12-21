import * as T from 'three'
export function galaxy(stars,rand){
 // Sky-space coordinates stay fixed when the observer turns.
 const t={value:0},material=new T.ShaderMaterial({
 uniforms:{t},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.BackSide,
 vertexShader:`varying vec3 direction;void main(){
 direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,
 fragmentShader:`varying vec3 direction;uniform float t;
 float hash(vec2 p){
 vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);}
 float cloud(vec2 st){
 vec2 b=floor(st),f=fract(st);f=f*f*(3.-2.*f);
 return mix(mix(hash(b),hash(b+vec2(1,0)),f.x),mix(hash(b+vec2(0,1)),hash(b+1.),f.x),f.y);}
 float fbm(vec2 p){
 float total=0.,a=.52;
 for(int i=0;i<6;i++){total+=a*cloud(p);p=mat2(1.67,1.32,-1.32,1.67)*p+7.4;a*=.49;}
 return total;}
 void main(){
 vec3 d=normalize(direction);float y=d.y-.18*d.x+.155*d.z;float front=smoothstep(.79,.951,-d.z); y=mix(y,d.y-.186+.281*(d.x+.024),front);
 if(abs(y)>.57)discard;
 vec2 p=vec2(d.x-.28*d.z,y)*4.;
 float w=fbm(p*1.55+vec2(0.,t*.004));float a=y+.143*(w-.49);
 float b=fbm(p*4.+3.4*w);float lane=exp(-abs(a)*12.);
 float dust=1.-.79*smoothstep(.51,.69,b)*exp(-abs(a)*26.);
 float mist=pow(.24+w,2.)*(.54+b)*lane*dust;
 vec3 hue=mix(vec3(.048,.119,.26),vec3(.206,.076,.29),smoothstep(.24,.76,fbm(p*.89+5.6)));
 vec3 core=mix(vec3(.28,.43,.81),vec3(.92,.56,.31),smoothstep(.37,.83,w));
 gl_FragColor=vec4(hue*mist*1.24+core*.36*mist*exp(-abs(a+.038)*34.)*pow(b+.4,3.),1.);
 }`})
 stars.add(new T.Mesh(new T.SphereGeometry(500,40,24),material))
 const p=[],f=[],cols=[0x89caff,0xffe9bb,0xb6c5ff,0xe7d3ff].map(x=>new T.Color(x)),rgb=[]
 for(let i=0;i<21700;i++){
 const a=rand()*Math.PI*2,x=Math.sin(a),z=-Math.cos(a)
 const y=.18*x-.155*z+(rand()+rand()+rand()-1.5)*(i%3?.13:.32)
 const d=new T.Vector3(x,y,z).normalize().multiplyScalar(375+rand()*25)
 p.push(d.x,d.y,d.z);f.push(rand(),rand()*6.28,rand())
 rgb.push(...cols[i%4].toArray())
 }
 const geo=new T.BufferGeometry()
 for(let [key,data] of [['position',p],['seed',f],['hue',rgb]])geo.setAttribute(key,new T.Float32BufferAttribute(data,3))
 stars.add(new T.Points(geo,new T.ShaderMaterial({uniforms:{t},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:`attribute vec3 seed,hue;varying vec3 light;uniform float t;
 void main(){
 float b=pow(seed.x,7.);
 light=hue*(.07+.73*b)*(.64+.28*sin(t*(.62+seed.z)+seed.y));
 gl_PointSize=1.15+1.84*b+step(.994,b)*7.;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,
 fragmentShader:`varying vec3 light;void main(){
 vec2 p=2.*gl_PointCoord-1.;float d=dot(p,p);
 gl_FragColor=vec4(light,exp(-d*5.)+.27*exp(-64.*abs(p.x*p.y))*max(0.,1.-d));
 }`})))
 return time=>t.value=time
}