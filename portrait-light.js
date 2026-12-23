import {Vector3} from 'three'

// Shading follows garment coordinates, so the nap stays attached when a
// performer turns. Keep a single program across the different finishes.
// The original sewn parts of the star crew are rigid. A Wind sleeve
// interpolates at the shoulder, with up to four joint lanes at a cuff.
function skinProgram(shader,style){
 const blend=style==='crew'?'':`if(skinWeight.y>0.0){
   pose=skinWeight.x*pose+skinWeight.y*getBoneMatrix(skinIndex.y);
   if(skinWeight.z>0.0)pose+=skinWeight.z*getBoneMatrix(skinIndex.z);
   if(skinWeight.w>0.0)pose+=skinWeight.w*getBoneMatrix(skinIndex.w);
  }`
 shader.vertexShader=shader.vertexShader
  .replace('#include <skinbase_vertex>',`
   #ifdef USE_SKINNING
    mat4 pose=getBoneMatrix(skinIndex.x);
    `+blend+`
   #endif
  `)
  .replace('#include <skinnormal_vertex>',`
   #ifdef USE_SKINNING
    objectNormal=mat3(bindMatrixInverse)*(mat3(pose)*(mat3(bindMatrix)*objectNormal));
   #endif
  `)
  .replace('#include <skinning_vertex>',`
   #ifdef USE_SKINNING
    transformed=(bindMatrixInverse*(pose*(bindMatrix*vec4(transformed,1.)))).xyz;
   #endif
  `)
}
// A portrait has one skeleton of at most 22 bones. Its palette fits
// comfortably within the guaranteed WebGL2 vertex uniform budget.
// Supply the live full-precision matrices once per material, instead
// of fetching four bone texels per active influence at every vertex.
// Small shared props keep the normal Three.js skinning path.
function uniformsFor(material,count){
 const pose={value:null}
 let previous
 material.onBeforeRender=(_renderer,_scene,_camera,_geometry,actor)=>{
  const data=actor.skeleton?.boneMatrices
  if(!data||data===previous)return
  previous=data
  pose.value=data.length===count*16?data:data.subarray(0,count*16)
 }
 return shader=>{
  shader.uniforms.uJoints=pose
  shader.vertexShader=shader.vertexShader.replace('#include <skinning_pars_vertex>',`
   #ifdef USE_SKINNING
    uniform mat4 bindMatrix,bindMatrixInverse;
    uniform mat4 uJoints[`+count+`];
    mat4 getBoneMatrix(const in float i){return uJoints[int(i)];}
   #endif
  `)
 }
}
export function surfaceLight(material,src,pendant=false,style='still'){
 const name=src.name,rough=src.roughness,metal=src.metalness>.3||/metal|brass|铜|电镀|银/.test(name)
 const lacquer=!metal&&(rough<.33||/眼睛|eye|lacquer|lens|星光/.test(name))
 const soft=(!metal&&!lacquer&&(/fur|fleece|mohair|velour|Nap|Tuft|绒|织|Pile/.test(name)||rough>=.7))
 const fibre=soft?(/fur|绒|Nap|Tuft|mohair|Pile/.test(name)?.68:.41):0
 const coat=metal?.72:lacquer?.91:soft?.014:rough<.53?.17:.055
 const finish=new Vector3(fibre,coat,metal?1:0)
 const joints=({pendant:15,wind:9,crew:22})[style]
 const bind=joints?uniformsFor(material,joints):null
 const before=material.onBeforeCompile
 material.onBeforeCompile=function(shader){
  before.call(this,shader)
  bind?.(shader)
  if(!pendant&&style!=='still')skinProgram(shader,style)
  shader.uniforms.uFinish={value:finish}
  shader.vertexShader='varying vec3 garment;\n'+shader.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\n garment=position*'+(pendant?'141.0':'0.0075')+';')
  shader.fragmentShader='uniform vec3 uFinish;\nvarying vec3 garment;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 eyeDir=normalize(vViewPosition);
   float grazing=1.-clamp(dot(normal,eyeDir),0.,1.);
   float edge=grazing*grazing;
   vec3 tint=sqrt(max(vec3(.0),diffuseColor.rgb));
   vec2 warp=vec2(garment.x+.39*garment.z,garment.y-.51*garment.z);
   float cover=1.-smoothstep(.35,1.38,max(length(dFdx(warp)),length(dFdy(warp))));
   if(uFinish.x>.01){
    float thread=sin(6.28*warp.y+.45*sin(3.14*warp.x))*cos(3.14*warp.x);
    outgoingLight*=1.+.115*uFinish.x*cover*thread;
    outgoingLight+=(.026+.26*edge)*uFinish.x*(tint+vec3(.068,.060,.047));
   }else{
    vec3 r=reflect(-eyeDir,normal);
    float sky=max(0.,dot(r,vec3(-.419,.599,.681)));
    float candle=max(0.,dot(r,vec3(.783,.263,.563)));
    vec3 lobes=vec3(.79,.88,1.)*pow(sky,48.)+vec3(1.,.78,.49)*pow(candle,85.);
    vec3 glaze=mix(vec3(1.),tint,uFinish.z);
    outgoingLight+=glaze*uFinish.y*(.16*edge+.49*lobes+.065*max(0.,r.y));
   }
   #include <opaque_fragment>
  `)
 }
 material.customProgramCacheKey=()=> (pendant?'orbit-thread-5-':'orbit-textile-5-')+style
 return material
}
