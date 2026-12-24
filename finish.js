import * as T from 'three'
import {scene,camera} from './world.js'
import {variant} from './upload.js'
import {roomDepth} from './room-depth.js'
import {fabricPass} from './fabric-pass.js'
export function pipeline(renderer,w,h){
 const hdr=renderer.extensions.has('EXT_color_buffer_float')
 const touch=globalThis.matchMedia?.('(pointer:coarse)')?.matches
 // Keep the original full-resolution multisampling on the foreground.
 const format={samples:hdr?Math.min(4,renderer.capabilities.maxSamples):0,type:hdr?T.HalfFloatType:T.UnsignedByteType}
 const target=new T.WebGLRenderTarget(w,h,{...format,depthTexture:new T.DepthTexture(w,h)})
 const pins=new Set()
 let fabric
 function startFabrics(view){
  if(touch)return
  fabric=fabricPass(renderer,view(),format,pins)
  return fabric.start()
 }
 function idleFabrics(view,busy){
  if(!touch||fabric||busy())return
  fabric=fabricPass(renderer,view(),format,pins)
  fabric.idle(busy)
 }
 const quad=new T.Scene(),flat=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const room=roomDepth(renderer,scene,camera,flat)
 const shader=new T.ShaderMaterial({uniforms:{colorTex:{value:target.texture},roomMap:{value:null},depthTex:{value:target.depthTexture},adapt:{value:0},nearLayer:{value:0},pixel:{value:new T.Vector2(1/w,1/h)}},
 vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`uniform sampler2D colorTex,roomMap,depthTex;uniform float nearLayer,adapt;uniform vec2 pixel;varying vec2 u;
 float depth(vec2 p){return .025/(1.-texture2D(depthTex,p).x*(1.-.025/850.));}
 float shadow(vec2 p,float d){
 float h=d-depth(p);
 return smoothstep(.008,.09,h)*(1.-smoothstep(.12,.57,h));
 }
 void main(){
 float d=depth(u);
 vec3 c=texture2D(colorTex,u).rgb;
 float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))));
 if(d>40.&&nearLayer>1.5){
  // A soft cabin behind sharp foreground geometry. Sample the room only
  // so no edge, thread or card lettering is included in the defocus.
  vec2 r=pixel*min(8.5,.008/pixel.y);
  vec3 behind=texture2D(roomMap,u).rgb;
  vec3 room=behind*2.;
  for(int i=0;i<6;i++){
   float a=float(i)*1.04719755;
   room+=texture2D(roomMap,u+r*vec2(cos(a),sin(a))).rgb;
  }
  room*=.125;
  float shade=nearLayer>2.5?.255:.53;
  vec3 backdrop=room*shade+vec3(.008,.004,.009);
  vec3 effects=max(vec3(0.),c-behind*(nearLayer>2.5?.355:1.));
  c=mix(c,backdrop+effects,.92);
 }else{

 // Local contrast limited by the surrounding range, avoiding halos on the lights.
 vec2 dx=vec2(pixel.x,0.),dy=vec2(0.,pixel.y);
 vec3 a=texture2D(colorTex,u-dx).rgb,b=texture2D(colorTex,u+dx).rgb;
 vec3 e=texture2D(colorTex,u-dy).rgb,four=texture2D(colorTex,u+dy).rgb;
 vec3 diff=c-(a+b+e+four)*.25;
 vec3 limit=.14*c+.002;
 c=max(vec3(0.),c+clamp(.42*diff,-limit,limit));
 vec3 bloom=vec3(0.);
 float occ=0.;
 vec2 dir=vec2(.707);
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
 }
 c*=mix(1.,.43+.57*smoothstep(.74,3.75,max(c.r,max(c.g,c.b))),adapt);
 c=c/(1.+.24*c);
 c=pow(c,vec3(.52,.53,.51));
 float falloff=dot(u-.5,u-.5);
 c*=1.08-.55*falloff;
 c+=(noise-.5)*.002;
 gl_FragColor=vec4(c,1.);
 }`})
 quad.add(new T.Mesh(new T.PlaneGeometry(2,2),shader))
 // The cabin is its own layer behind the paper box and performers. When the
 // camera is still, reuse its color for a few frames. This never reuses a
 // foreground frame, depth or pose. Motion, focus changes and photos force
 // a fresh render. Both targets have the same size and linear color space.
 let cabin=null,lastTime=-1,previousLayer=null,expires=0,fullAt=-1
 const canCache=()=>target.width*target.height<=(touch?2400000:5500000)
 function backingStore(){
  if(!cabin){
   cabin=new T.WebGLRenderTarget(target.width,target.height,{type:target.texture.type})
   renderer.initRenderTarget(cabin)
  }
  return cabin
 }
 const snapshot=new T.Scene()
 snapshot.background=target.texture
 let surfaceReady=false
 // Prime the actual background shader in a 1-pixel pass on an idle frame.
 // Reserve one short-lived buffer on smaller surfaces between interactions.
 function prepareBackdrop(){
  if(surfaceReady||renderer.getContext().isContextLost())return
  const previous=renderer.getRenderTarget(),surface=new T.WebGLRenderTarget(1,1,format)
  try{
   renderer.setRenderTarget(surface)
   renderer.render(snapshot,flat)
   surfaceReady=true
   if(canCache()&&target.width*target.height<=(touch?1000000:2200000)&&fullAt>=0){
    backingStore()
    expires=fullAt+12
   }
  }finally{
   renderer.setRenderTarget(previous)
   surface.dispose()
  }
 }
 // Keep the soft, stationary room below a quarter of the CPU time.
 // Only the distant sky, motes and idle glow can use this cadence. A
 // throw, camera movement or photo bypasses it. The foreground is live.
 let roomCost=0
 const pov=new T.Matrix4(),projection=new T.Matrix4()
 function discard(){
  fullAt=-1
  room.discard()
  if(!cabin)return
  cabin.dispose();cabin=null
  previousLayer=null
 }
 function drawRoom(layer,time,refresh,stamp){
  if(!layer||!canCache()){
   room.invalidate()
   renderer.setRenderTarget(target);renderer.render(scene,camera)
   previousLayer=null
   if(cabin&&time>expires)discard()
   fullAt=layer?-1:time
   if(!layer){pov.copy(camera.matrixWorld);projection.copy(camera.projectionMatrix)}
   return
  }
  backingStore()
  expires=time+2
  camera.updateMatrixWorld()
  // Before the first lift the resolved buffer still contains the whole
  // unobscured cabin. Its color can be used on the first frame of a
  // stationary hand-off. Always draw the live box, depth and lighting.
  // Force an updated room without the removed item on the next frame.
  const first=fullAt>=0&&time>=fullAt&&time-fullAt<.09&&layer.phase==='sealed'&&
    !refresh&&pov.equals(camera.matrixWorld)&&projection.equals(camera.projectionMatrix)
  fullAt=-1
  const ceiling=1/(touch?12:18)
  const interval=Math.max(1/(touch?24:30),Math.min(roomCost*.0038,ceiling))
  // If an upload, input or animation has already used this frame's CPU
  // time, keep that frame for the foreground. Use the earliest free slot
  // within the existing room interval, and never wait on camera motion.
  const age=time-lastTime
  const spent=stamp==null?0:performance.now()-stamp
  const due=age>=ceiling||(age>=interval-Math.min(.014,interval*.17)&&spent<6)
  const still=!refresh&&time>=lastTime&&pov.equals(camera.matrixWorld)&&projection.equals(camera.projectionMatrix)
  if(!still||first||!previousLayer)room.invalidate()
  if(first){
   // Use the same linear, full-resolution shader as the foreground.
   // The copy helper keeps framebuffers from the previous WebGL context,
   // which become invalid when a mobile browser restores a sleeping tab.
   renderer.setRenderTarget(cabin)
   renderer.render(snapshot,flat)
   previousLayer=null
  }else if(still&&previousLayer&&room.pending()&&age<ceiling&&(!due||age+.018<ceiling)){
   // Update the sunlight and furniture on a free frame between two
   // exposures of the distant room. The foreground never waits for it.
   room.draw(cabin,true)
  }else if(refresh||!previousLayer||time<lastTime||due||
     !pov.equals(camera.matrixWorld)||!projection.equals(camera.projectionMatrix)){
   // On the first unobscured view (the lifted gift has left its
   // location), draw the cabin directly. Build its depth cache on
   // the next free frame instead of stacking both jobs at pickup.
   const entering=!previousLayer
   previousLayer=layer;lastTime=time
   pov.copy(camera.matrixWorld);projection.copy(camera.projectionMatrix)
   const started=performance.now()
   if(entering||!still||!room.draw(cabin)){
    renderer.setRenderTarget(cabin);renderer.render(scene,camera)
   }
   const cost=Math.min(55,performance.now()-started)
   roomCost=roomCost ? .76*roomCost+.24*cost : cost
  }
  // Put the cached color behind the real 3D objects in the same pass.
  // This avoids an extra fullscreen color/depth resolve on a tiled GPU.
  const foreground=layer.scene,background=foreground.background
  renderer.setRenderTarget(target)
  foreground.background=cabin.texture
  try{renderer.render(foreground,layer.camera)}
  finally{foreground.background=background}
  return true
 }
 function warm(){
  const previous=renderer.getRenderTarget()
  let compilation
  try{
   renderer.setRenderTarget(target)
   // Repeated trim, parcels and ornaments share materials. One example
   // per shader variant is enough to start the GL links. Each mesh
   // still uses its own material, paint and maps on every visible pass.
   // The temporary list is read only and never reparents the objects.
   const pass=new T.Group(),seen=new Set()
   scene.traverse(o=>{
    if(!o.material||!o.geometry)return
    const materials=Array.isArray(o.material)?o.material:[o.material]
    const g=o.geometry
    for(const m of materials){
     if(!m||m.visible===false)continue
     const key=variant(o,m,scene)
     if(seen.has(key))continue
     seen.add(key)
     if(o.material===m&&!o.children.length)pass.children.push(o)
     else pass.add(o.isSprite?new T.Sprite(m):o.isPoints?new T.Points(g,m):
      o.isSkinnedMesh?new T.SkinnedMesh(g,m):new T.Mesh(g,m))
    }
   })
   compilation=renderer.compileAsync(pass,camera,scene)
   room.prime()
  }finally{renderer.setRenderTarget(previous)}
  return Promise.all([compilation,renderer.compileAsync(quad,flat)])
 }
 // Run a hidden 1×1 pass while full-size images are still travelling.
 // WebGL links several variants and uploads geometry only on first draw.
 function prime(){
  const previous=renderer.getRenderTarget()
  try{
   renderer.setRenderTarget(target)
   renderer.render(scene,camera)
  }finally{renderer.setRenderTarget(previous)}
 }
 // Retire the old context's GPU handles while it is still lost. Three
 // removes its disposal callbacks and can upload the same live CPU data
 // again after restoration, including skeletons and high detail geometry.
 function contextLost(...stages){
  surfaceReady=false
  fabric?.release();fabric=null
  for(const m of pins)m.dispose()
  pins.clear()
  discard()
  room.release()
  target.dispose()
  const resources=new Set()
  function texture(t){
   if(t?.isTexture&&!t.isRenderTargetTexture)resources.add(t)
  }
  for(const stage of [scene,quad,...stages])stage.traverse(o=>{
   if(o.geometry)resources.add(o.geometry)
   if(o.shadow?.map){o.shadow.map.dispose();o.shadow.map=null}
   texture(o.skeleton?.boneTexture)
   if(!o.material)return
   for(const mat of Array.isArray(o.material)?o.material:[o.material]){
    if(resources.has(mat))continue
    resources.add(mat)
    Object.values(mat).forEach(texture)
    if(mat.uniforms)for(const u of Object.values(mat.uniforms))texture(u.value)
   }
  })
  for(const item of resources)item.dispose()
 }
 return {fixed:room.register,warm,prime,prepareBackdrop,contextLost,startFabrics,idleFabrics,invalidate(){room.invalidate();previousLayer=null},size(w,h){if(target.width===w&&target.height===h)return;discard();target.setSize(w,h);shader.uniforms.pixel.value.set(1/w,1/h)},draw(layer,adapt=0,time=0,refresh=false,stamp){
 shader.uniforms.adapt.value=adapt
 const combined=drawRoom(layer,time,refresh,stamp)
 if(layer&&!combined){
  const clear=renderer.autoClear
  renderer.autoClear=false;renderer.clearDepth()
  renderer.render(layer.scene,layer.camera)
  renderer.autoClear=clear
 }
 shader.uniforms.nearLayer.value=combined?(layer.phase?3:2):layer?1:0
 shader.uniforms.roomMap.value=combined?cabin.texture:null
 renderer.setRenderTarget(null);renderer.render(quad,flat)
 }}
}
