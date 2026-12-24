import * as T from 'three'

// Capture only the stationary, opaque furniture in a close-up. A color
// screenshot alone would hide the sky or let snow pass through the walls.
// Keep the original hardware depth too, at precisely the same pixel grid.
export function roomDepth(renderer,scene,camera,flat){
 const lights=[],lightLayers=[],fixed=[],history=[],anchors=[]
 const copy=new T.Scene(),uniforms={colorMap:{value:null},zMap:{value:null}}
 const material=new T.ShaderMaterial({uniforms,depthFunc:T.AlwaysDepth,blending:T.NoBlending,
  vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`uniform sampler2D colorMap;
   uniform highp sampler2D zMap;
   void main(){
    ivec2 p=ivec2(gl_FragCoord.xy);
    gl_FragColor=texelFetch(colorMap,p,0);
    gl_FragDepth=texelFetch(zMap,p,0).r;
   }`})
 const geometry=new T.PlaneGeometry(2,2)
 copy.add(new T.Mesh(geometry,material))
 let storage,valid=false,registered=false
 function register(roots,excluded){
  const live=new Set(excluded)
  function visit(o){
   if(!o||live.has(o))return
   if(o.isMesh&&!o.isSkinnedMesh&&!o.material.transparent&&!o.material.isShaderMaterial&&
      !Array.isArray(o.material)&&o.layers.mask===1)fixed.push(o)
   for(const child of o.children)visit(child)
  }
  for(const root of roots){anchors.push(root);visit(root)}
  registered=true
 }
 function invalidate(){valid=false}
 function discard(){
  invalidate()
  storage?.dispose();storage=null
  uniforms.colorMap.value=uniforms.zMap.value=null
  lightLayers.length=lights.length=history.length=0
 }
 function release(){discard();material.dispose();geometry.dispose()}
 // A new view, moved furniture, missing parcel or changed light invalidates
 // the entire exposure. Check visibility before changing any render layers.
 let at=0,shadow=false
 function track(o){
  if(o.isLight){
   if(o.shadow?.needsUpdate)shadow=true
   lightLayers[lights.length]=o.layers.mask
   lights.push(o)
  }
  let h=history[at]
  if(!h)history[at]=h={matrix:new T.Matrix4(),color:new T.Color(),ground:new T.Color()}
  at++
  if(h.object!==o||!h.matrix.equals(o.matrixWorld)||h.intensity!==o.intensity||
    o.color&&!h.color.equals(o.color)||o.groundColor&&!h.ground.equals(o.groundColor)){
   valid=false
   h.object=o;h.intensity=o.intensity
   h.matrix.copy(o.matrixWorld)
   if(o.color)h.color.copy(o.color)
   if(o.groundColor)h.ground.copy(o.groundColor)
  }
 }
 function draw(target,fixedOnly=false){
  if(!registered||camera.layers.mask!==1)return false
  if(scene.matrixWorldAutoUpdate)scene.updateMatrixWorld()
  at=0;shadow=false
  lights.length=0
  for(const o of anchors)if(o.visible)track(o)
  scene.traverseVisible(o=>{if(o.isLight)track(o)})
  if(at!==history.length){valid=false;history.length=at}
  // A depth map for the sun must include both moving and stationary
  // casters. Always give the renderer the complete scene on those updates.
  if(renderer.shadowMap.enabled&&shadow)invalidate()
  if(!storage){
   const {width,height}=target
   storage=new T.WebGLRenderTarget(width,height,{type:target.texture.type,
    depthTexture:new T.DepthTexture(width,height,T.UnsignedIntType)})
   uniforms.colorMap.value=storage.texture
   uniforms.zMap.value=storage.depthTexture
  }
  const old=scene.background,auto=renderer.autoClear,update=scene.matrixWorldAutoUpdate
  try{
   scene.matrixWorldAutoUpdate=false
   for(const o of fixed)o.layers.mask=2
   if(!valid){
    for(const o of lights)o.layers.enable(1)
    camera.layers.mask=2
    renderer.setRenderTarget(storage)
    const map=renderer.shadowMap,render=map.render
    // The sun uses the full inventory of casters. Only the subsequent
    // eye pass is limited to stationary surfaces. Restore the shadow map
    // hook before returning to the moving props and the foreground.
    if(map.enabled&&shadow)map.render=function(sources,world,view){
     const mask=view.layers.mask
     view.layers.mask=3
     try{return render.call(this,sources,world,view)}
     finally{view.layers.mask=mask}
    }
    try{renderer.render(scene,camera)}
    finally{map.render=render}
    valid=true
    camera.layers.mask=1
   }
   if(fixedOnly)return true
   renderer.setRenderTarget(target)
   renderer.render(copy,flat)
   renderer.autoClear=false
   scene.background=null
   renderer.render(scene,camera)
   return true
  }finally{
   scene.matrixWorldAutoUpdate=update
   scene.background=old;renderer.autoClear=auto
   camera.layers.mask=1
   for(const o of fixed)o.layers.mask=1
   for(let i=0;i<lights.length;i++)lights[i].layers.mask=lightLayers[i]
  }
 }
 function pending(){return registered&&(!valid||renderer.shadowMap.enabled&&lights.some(o=>o.shadow?.needsUpdate))}
 return {register,draw,pending,invalidate,discard,release,prime:()=>renderer.compile(copy,flat)}
}
