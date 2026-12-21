import {T,scene,camera} from './world.js'
export function pipeline(renderer,w,h){
 const hdr=renderer.extensions.has('EXT_color_buffer_float')
 const target=new T.WebGLRenderTarget(w,h,{samples:hdr?Math.min(4,renderer.capabilities.maxSamples):0,depthTexture:new T.DepthTexture(w,h),type:hdr?T.HalfFloatType:T.UnsignedByteType})
 const quad=new T.Scene(),flat=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const shader=new T.ShaderMaterial({uniforms:{colorTex:{value:target.texture},depthTex:{value:target.depthTexture},adapt:{value:0},nearLayer:{value:0},pixel:{value:new T.Vector2(1/w,1/h)}},
 vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`uniform sampler2D colorTex,depthTex;uniform float nearLayer,adapt;uniform vec2 pixel;varying vec2 u;
 float depth(vec2 p){return .025/(1.-texture2D(depthTex,p).x*(1.-.025/850.));}
 float shadow(vec2 p,float d){
 float h=d-depth(p);
 return smoothstep(.008,.09,h)*(1.-smoothstep(.12,.57,h));
 }
 void main(){
 vec3 c=texture2D(colorTex,u).rgb;
 // Local contrast limited by the surrounding range, avoiding halos on the lights.
 vec2 dx=vec2(pixel.x,0.),dy=vec2(0.,pixel.y);
 vec3 a=texture2D(colorTex,u-dx).rgb,b=texture2D(colorTex,u+dx).rgb;
 vec3 e=texture2D(colorTex,u-dy).rgb,four=texture2D(colorTex,u+dy).rgb;
 vec3 diff=c-(a+b+e+four)*.25;
 vec3 limit=.14*c+.002;
 c=max(vec3(0.),c+clamp(.42*diff,-limit,limit));
 vec3 bloom=vec3(0.);
 float d=depth(u),occ=0.;
 vec2 dir=vec2(.707);
 float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))));
 for(int i=0;i<16;i++){
 dir=mat2(-.737,.676,-.676,-.737)*dir;
 float f=(float(i)+noise)/16.;
 vec2 offset=dir*pixel;
 if(d<12.)occ+=shadow(u+offset*(f*.085/(max(d,.6)*pixel.y)),d);
 vec3 nearby=texture2D(colorTex,u+offset*(1.+f*f*.022/pixel.y)).rgb;
 bloom+=min(vec3(2.),max(nearby-.6,vec3(0.)))*(1.-.48*f);
 }
 c*=1.-min(.7,occ*.064);
 c+=bloom*.021;
 if(nearLayer>.001&&d>40.)c*=.73;
 c*=mix(1.,.43+.57*smoothstep(.74,3.75,max(c.r,max(c.g,c.b))),adapt);
 c=c/(1.+.24*c);
 c=pow(c,vec3(.52,.53,.51));
 float falloff=dot(u-.5,u-.5);
 c*=1.08-.55*falloff;
 c+=(noise-.5)*.002;
 gl_FragColor=vec4(c,1.);
 }`})
 quad.add(new T.Mesh(new T.PlaneGeometry(2,2),shader))
 return {size(w,h){target.setSize(w,h);shader.uniforms.pixel.value.set(1/w,1/h)},draw(layer,adapt=0){
 shader.uniforms.adapt.value=adapt
 renderer.setRenderTarget(target);renderer.render(scene,camera)
 if(layer){
  const clear=renderer.autoClear
  renderer.autoClear=false;renderer.clearDepth()
  renderer.render(layer.scene,layer.camera)
  renderer.autoClear=clear
 }
 shader.uniforms.nearLayer.value=layer?1:0
 renderer.setRenderTarget(null);renderer.render(quad,flat)
 }}
}
