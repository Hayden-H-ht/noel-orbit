// Retain the same shader, material, GL state and vertex streams. Only the
// ship's conventional indexed meshes participate. A light/camera update
// is needed once per program per render, not once per material switch.
// These functions are scoped inside Three's renderer by the build step.
import {readFileSync} from 'node:fs'

// Materials build many variants with different prefixes. Reuse only the
// expanded body for exactly the same source, light counts and clipping.
// ShaderChunk is immutable in this build. Prefixes and linking stay native.
function shipShader(source,p){
 const key=[p.numDirLights,p.numSpotLights,p.numSpotLightMaps,p.numRectAreaLights,
  p.numPointLights,p.numHemiLights,p.numDirLightShadows,p.numSpotLightShadows,
  p.numSpotLightShadowsWithMaps,p.numPointLightShadows,p.numClippingPlanes,p.numClipIntersection].join(',')
 const hit=shipSources.get(source)
 if(hit&&hit.key===key)return hit.body
 let body=resolveIncludes(source)
 body=replaceLightNums(body,p)
 body=replaceClippingPlaneNums(body,p)
 body=unrollLoops(body)
 if(hit||shipSources.size<40)shipSources.set(source,{key,body})
 return body
}
function shipMap(uniform,map,other){
 if(map!==other&&map.matrixAutoUpdate)map.updateMatrix()
 uniform.setValue(_gl,map.matrix)
}
function shipProgram(camera,scene,geometry,material,object){
 const entry=properties.get(material)
 const program=entry.currentProgram
 const serial=_this.info.render.frame
 if(program&&program.shipFrame===serial&&program.shipCamera===camera&&
    entry.__version===material.version&&!scene.fog&&!entry.fog&&!_clippingEnabled&&program.shipSamplers&&
    (!material.envMap||(program.shipEnv===material.envMap&&!material.envMapRotation.x&&!material.envMapRotation.y&&!material.envMapRotation.z))&&
    (!entry.needsLights||entry.lightsStateVersion===currentRenderState.state.lights.state.version)){
  const uniforms=program.getUniforms().map
  if(state.useProgram(program.program)||material.id!==_currentMaterialId){
   _currentMaterialId=material.id
   textures.resetTextureUnits()
   if(uniforms.diffuse)uniforms.diffuse.setValue(_gl,material.color)
   if(uniforms.opacity)uniforms.opacity.setValue(_gl,material.opacity)
   if(uniforms.emissive&&uniforms.specular&&uniforms.shininess){
    uniforms.emissive.setValue(_gl,shipColor.copy(material.emissive).multiplyScalar(material.emissiveIntensity))
    uniforms.specular.setValue(_gl,material.specular)
    uniforms.shininess.setValue(_gl,Math.max(material.shininess,.0001))
   }
   if(uniforms.alphaTest)uniforms.alphaTest.setValue(_gl,material.alphaTest)
   if(uniforms.bumpScale)uniforms.bumpScale.setValue(_gl,material.side===1?-material.bumpScale:material.bumpScale)
   if(uniforms.reflectivity)uniforms.reflectivity.setValue(_gl,material.reflectivity)
   if(uniforms.mapTransform)shipMap(uniforms.mapTransform,material.map)
   if(uniforms.bumpMapTransform)shipMap(uniforms.bumpMapTransform,material.bumpMap,material.map)
   if(uniforms.emissiveMapTransform)shipMap(uniforms.emissiveMapTransform,material.emissiveMap,material.map)
   const values=entry.uniforms
   for(const u of program.shipSamplers){
    const id=u.id
    u.setValue(_gl,id==='envMap'?entry.envMap:id==='directionalShadowMap'?values[id].value:material[id],textures)
   }
  }
  if(uniforms.receiveShadow){
   entry.receiveShadow=object.receiveShadow
   uniforms.receiveShadow.setValue(_gl,object.receiveShadow)
  }
  if(uniforms.modelViewMatrix)uniforms.modelViewMatrix.setValue(_gl,object.modelViewMatrix)
  if(uniforms.normalMatrix)uniforms.normalMatrix.setValue(_gl,object.normalMatrix)
  if(uniforms.modelMatrix)uniforms.modelMatrix.setValue(_gl,object.matrixWorld)
  return program
 }
 const next=setProgram(camera,scene,geometry,material,object)
 next.shipFrame=serial
 next.shipCamera=camera
 next.shipEnv=material.envMap
 if(next.shipSamplers===undefined){
  const seq=next.getUniforms().seq
  const u=next.getUniforms().map
  const allowed=(!u.emissive||u.specular&&u.shininess)&&seq.every(u=>shipShared.has(u.id)||shipVarying.has(u.id)||shipSamplers.has(u.id))
  next.shipSamplers=allowed?seq.filter(u=>shipSamplers.has(u.id)):false
 }
 return next
}

// Cached state is scoped to one render and to opaque, ordinary ship
// materials. Any stencil/blend/depth override invalidates the shortcut.
function shipState(material,flip,enabled){
 const simple=enabled&&!material.transparent&&material.blending===NormalBlending&&
  material.depthTest&&material.depthWrite&&material.depthFunc===3&&material.colorWrite&&
  !material.stencilWrite&&!material.alphaToCoverage&&!material.polygonOffset
 if(simple){
  const key=material.side+(flip?4:0)
  if(shipStateKey===key&&shipStateFrame===_this.info.render.frame)return
  shipStateKey=key
  shipStateFrame=_this.info.render.frame
 }else shipStateKey=-1
 state.setMaterial(material,flip)
}
function shipAttributes(object,g){
 if(!object.shipSurface||object.shipSurface!==object.material||!g.attributes.position)return true
 const a=g.attributes
 let row=shipGeometry.get(g)
 if(!row){
  // Custom, instanced and interleaved streams retain native updates.
  if(Object.keys(a).some(k=>!['position','normal','uv','color'].includes(k)||a[k].isInterleavedBufferAttribute))return true
  row={}
  shipGeometry.set(g,row)
  g.addEventListener('dispose',releaseShip)
 }else if(row.p===a.position&&row.vp===a.position.version&&
  row.n===a.normal&&row.vn===a.normal?.version&&
  row.uv===a.uv&&row.vuv===a.uv?.version&&
  row.c===a.color&&row.vc===a.color?.version)return false
 row.p=a.position;row.vp=a.position.version
 row.n=a.normal;row.vn=a.normal?.version
 row.uv=a.uv;row.vuv=a.uv?.version
 row.c=a.color;row.vc=a.color?.version
 return true
}
// For the ordinary indexed hull, skip the instancing, wireframe and
// group branches. Never bypass the material hooks, VAO lifecycle or
// per-frame clip ranges. Index buffers are still owned by Three.
function shipDraw(camera,scene,geometry,material,object){
 const program=shipProgram(camera,scene,geometry,material,object)
 shipState(material,object.matrixWorld.determinant()<0,true)
 const index=geometry.index,r=geometry.drawRange
 const first=Math.max(0,r.start),count=Math.min(index.count,r.start+r.count)-first
 if(count<=0)return
 const cached=bindingStates.setup(object,material,program,geometry,index)
 const a=cached||attributes.get(index),spans=object.shipSpans
 if(spans&&scene.shipMulti){
  indexedBufferRenderer.setIndex(a)
  indexedBufferRenderer.setMode(_gl.TRIANGLES)
  indexedBufferRenderer.renderMultiDraw(spans.starts,spans.counts,spans.length)
 }else{
  _gl.drawElements(_gl.TRIANGLES,count,a.type,first*a.bytesPerElement)
  _this.info.update(count,_gl.TRIANGLES,1)
 }
}
function compileShip(source){
 function change(key,replacement){
  if(source.indexOf(key)<0||source.indexOf(key)!==source.lastIndexOf(key))throw Error('Check renderer adapter for Three r180: '+key)
  source=source.replace(key,()=>replacement)
 }
 // The renderer requires WebGL 2. Three only reads gl.VERSION to
 // decide whether lines are supported. Start with invalid cached
 // rectangles, so the first viewport/scissor are set unconditionally
 // instead of waiting on two synchronous reads from the device.
 change('const glVersion = gl.getParameter( gl.VERSION );',
  "const glVersion=typeof WebGL2RenderingContext!=='undefined'&&gl instanceof WebGL2RenderingContext?'WebGL 2.0':gl.getParameter(gl.VERSION);")
 change('const scissorParam = gl.getParameter( gl.SCISSOR_BOX );','const scissorParam=[-1,-1,-1,-1];')
 change('const viewportParam = gl.getParameter( gl.VIEWPORT );','const viewportParam=[-1,-1,-1,-1];')
 // Preserve diagnostics for every link failure. Successful programs
 // don't need three synchronous debug strings before the first frame.
 change('if ( renderer.debug.checkShaderErrors ) {',
  'if (renderer.debug.checkShaderErrors&&!gl.getProgramParameter(program,gl.LINK_STATUS)) {')
 const setter='function setProgram( camera, scene, geometry, material, object ) {'
 const includes='function resolveIncludes( string ) {'
 change(includes,`const shipSources=new Map()
${shipShader}
${includes}`)
 change(`vertexShader = resolveIncludes( vertexShader );
\tvertexShader = replaceLightNums( vertexShader, parameters );
\tvertexShader = replaceClippingPlaneNums( vertexShader, parameters );

\tfragmentShader = resolveIncludes( fragmentShader );
\tfragmentShader = replaceLightNums( fragmentShader, parameters );
\tfragmentShader = replaceClippingPlaneNums( fragmentShader, parameters );

\tvertexShader = unrollLoops( vertexShader );
\tfragmentShader = unrollLoops( fragmentShader );`,
  'vertexShader=shipShader(vertexShader,parameters);fragmentShader=shipShader(fragmentShader,parameters);')
 change(setter,`
  let shipStateFrame=-1,shipStateKey=-1
  ${shipState}
  ${shipDraw}
  const shipColor=new Color()
  const shipVarying=new Set(['modelViewMatrix','normalMatrix','modelMatrix','receiveShadow','diffuse','opacity','emissive','specular','shininess','alphaTest','bumpScale','reflectivity','mapTransform','bumpMapTransform','emissiveMapTransform'])
  const shipSamplers=new Set(['map','emissiveMap','bumpMap','envMap','directionalShadowMap'])
  const shipShared=new Set(['projectionMatrix','viewMatrix','isOrthographic','cameraPosition','flipEnvMap','envMapRotation','ambientLightColor','lightProbe','directionalLights','directionalLightShadows','directionalShadowMatrix','pointLights','pointLightShadows','hemisphereLights','spotLights','spotLightShadows','rectAreaLights'])
  ${shipMap}
  ${shipProgram}
  ${setter}`)
 const direct='this.renderBufferDirect = function ( camera, scene, geometry, material, object, group ) {'
 change(direct,direct+`
  if(object.shipSurface===material&&scene?.shipCamera===camera&&object.isMesh&&
     group===null&&geometry.index&&!material.wireframe)return shipDraw(camera,scene,geometry,material,object)`)
 change('state.setMaterial( material, frontFaceCW );','shipState(material,frontFaceCW,object.shipSurface===material&&scene.shipCamera===camera);')
 change('geometries.update( buffergeometry );','if(shipAttributes(object,buffergeometry))geometries.update( buffergeometry );')
 const objects='function WebGLObjects( gl, geometries, attributes, info ) {'
 change(objects,`${objects}
  const shipGeometry=new WeakMap()
  function releaseShip(e){
   shipGeometry.delete(e.target)
   e.target.removeEventListener('dispose',releaseShip)
  }
  ${shipAttributes}`)
 // The live portrait shader already reads the full Float32 joint
 // palette through uJoints. Only allocate a bone texture if a linked
 // shader (including an optional depth pass) actually samples it.
 change("if ( skeleton.boneTexture === null ) skeleton.computeBoneTexture();",
   "if(!p_uniforms.map.uJoints||p_uniforms.map.boneTexture)if(skeleton.boneTexture===null)skeleton.computeBoneTexture();")
 change('function projectObject( object, camera, groupOrder, sortObjects ) {',
  'function projectObject( object, camera, groupOrder, sortObjects ) {\n if(object.shipBounds&&!_frustum.intersectsSphere(object.shipBounds))return;')
 // The original star outfit uses skinIndex.x, leaving its authored
 // weights inactive in the linked shader. Retain them on the CPU and
 // let any future shader that reads them allocate the normal VBO.
 change('attributes.update( geometryAttributes[ name ], gl.ARRAY_BUFFER );',
  'if(!geometry.orbitSingleBone||name!=="skinWeight")attributes.update( geometryAttributes[ name ], gl.ARRAY_BUFFER );')
 change('const attribute = attributes.get( geometryAttribute );',
  `if(geometry.orbitSingleBone&&geometryAttribute===geometry.attributes.skinWeight){
    geometry.orbitSingleBone=false
    attributes.update(geometryAttribute,gl.ARRAY_BUFFER)
   }
   const attribute = attributes.get( geometryAttribute );`)
 // Keep a single source of truth for buffer deletion and restoration.
 // The VAO has been released if it is absent from bindingStates.
 const setup='function setup( object, material, program, geometry, index ) {'
 change(setup,setup+`
   if(index&&object.shipSurface===material&&!material.wireframe&&!forceUpdate){
    const row=bindingStates[geometry.id]?.[program.id]?.false
    const a=geometry.attributes
    if(row&&row.shipIndex===index&&row.shipVersion===index.version&&
       row.shipPosition===a.position&&row.shipNormal===a.normal&&row.shipUV===a.uv&&row.shipColor===a.color){
     if(currentState!==row){currentState=row;bindVertexArrayObject(row.object)}
     return row.shipElement
    }
   }`)
 change('updateBuffers = needsUpdate( object, geometry, program, index );',
  'state.shipIndex=null;updateBuffers=needsUpdate(object,geometry,program,index);')
 change('attributes.update( index, gl.ELEMENT_ARRAY_BUFFER );',`
   attributes.update(index,gl.ELEMENT_ARRAY_BUFFER)
   if(object.shipSurface===material&&!material.wireframe){
    const a=geometry.attributes
    state.shipPosition=a.position;state.shipNormal=a.normal;state.shipUV=a.uv;state.shipColor=a.color
    state.shipIndex=index;state.shipVersion=index.version;state.shipElement=attributes.get(index)
   }`)
 return source
}
export const shipRenderer={
 name:'ship-renderer',
 setup(api){
  api.onLoad({filter:/[/\\]three[/\\]build[/\\]three\.module\.js$/},({path})=>{
   const source=readFileSync(path,'utf8').replaceAll('\r\n','\n')
   return {contents:compileShip(source),loader:'js'}
  })
 }
}
