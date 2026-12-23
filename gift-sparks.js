import * as T from 'three'

// 1,400 animated anisotropic Gaussian lights, using the original launch
// sequence. The blend is additive, so each can be drawn directly without
// sorting, a second renderer or a dedicated runtime for the first gift.
export function giftSparks(seed,palette){
 const n=seed.length/6,geometry=new T.InstancedBufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3))
 geometry.setIndex([0,1,2,0,2,3])
 const positions=new Float32Array(3*n),colors=new Float32Array(3*n),spread=new Float32Array(2*n)
 const tint=new T.Color()
 for(let i=0;i<n;i++){
  const k=6*i,a=seed[k]*2*Math.PI,z=seed[k+1]*2-1,w=Math.sqrt(1-z*z)
  const radius=.08+seed[k+3]**.7,size=.002+seed[k+2]*.008
  positions[3*i]=Math.cos(a)*w*radius;positions[3*i+1]=z*radius;positions[3*i+2]=Math.sin(a)*w*radius
  spread[2*i]=size;spread[2*i+1]=size*(1+4*seed[k+4])
  tint.setHex(palette[Math.floor(seed[k+5]*palette.length)]).toArray(colors,3*i)
 }
 for(const [key,array,width] of [['sparkPosition',positions,3],['sparkColor',colors,3],['spread',spread,2]])
  geometry.setAttribute(key,new T.InstancedBufferAttribute(array,width))
 geometry.instanceCount=n
 const material=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  uniforms:{power:{value:0}},
  vertexShader:`
   attribute vec3 sparkPosition,sparkColor;
   attribute vec2 spread;
   varying vec3 tint;varying vec2 r;
   void main(){
    tint=sparkColor;r=position.xy*3.;
    vec4 centre=modelViewMatrix*vec4(sparkPosition,1.);
    vec3 axis=normalize(mat3(modelViewMatrix)*sparkPosition);
    float s=length(modelViewMatrix[0].xyz);
    vec2 dir=axis.xy/max(.0001,length(axis.xy));
    centre.xy+=s*(vec2(dir.y,-dir.x)*r.x*spread.x+dir*r.y*mix(.75*spread.x,spread.y,length(axis.xy)));
    gl_Position=projectionMatrix*centre;
   }
  `,fragmentShader:`
   uniform float power;varying vec3 tint;varying vec2 r;
   void main(){
    gl_FragColor=vec4(tint,.92*power*exp(-.5*dot(r,r)));
   }
  `})
 const sparks=new T.Mesh(geometry,material)
 sparks.frustumCulled=false;sparks.visible=false;sparks.raycast=()=>{}
 Object.defineProperty(sparks,'opacity',{set(v){material.uniforms.power.value=v}})
 return sparks
}
