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

function compileShip(source){
 function change(key,replacement){
  if(source.indexOf(key)<0||source.indexOf(key)!==source.lastIndexOf(key))throw Error('Check renderer adapter for Three r180: '+key)
  source=source.replace(key,()=>replacement)
 }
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
  const shipColor=new Color()
  const shipVarying=new Set(['modelViewMatrix','normalMatrix','modelMatrix','receiveShadow','diffuse','opacity','emissive','specular','shininess','alphaTest','bumpScale','reflectivity','mapTransform','bumpMapTransform','emissiveMapTransform'])
  const shipSamplers=new Set(['map','emissiveMap','bumpMap','envMap','directionalShadowMap'])
  const shipShared=new Set(['projectionMatrix','viewMatrix','isOrthographic','cameraPosition','flipEnvMap','envMapRotation','ambientLightColor','lightProbe','directionalLights','directionalLightShadows','directionalShadowMatrix','pointLights','pointLightShadows','hemisphereLights','spotLights','spotLightShadows','rectAreaLights'])
  ${shipMap}
  ${shipProgram}
  ${setter}`)
 change('const program = setProgram( camera, scene, geometry, material, object );',
  'const program = object.shipSurface===material&&scene.shipCamera===camera?shipProgram(camera,scene,geometry,material,object):setProgram(camera,scene,geometry,material,object);')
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
 change('updateBuffers = needsUpdate( object, geometry, program, index );',
 `const a=geometry.attributes
  if(object.shipSurface===material&&!forceUpdate&&state.shipReady===index&&
     state.shipPosition===a.position&&state.shipNormal===a.normal&&state.shipUV===a.uv&&state.shipColor===a.color)updateBuffers=false;
  else{
   updateBuffers=needsUpdate(object,geometry,program,index)
   state.shipReady=object.shipSurface===material?index:undefined
   state.shipPosition=a.position;state.shipNormal=a.normal;state.shipUV=a.uv;state.shipColor=a.color
  }`)
 change('renderer.render( drawStart, drawCount );',
  `const range = object.shipSpans;
    if(range&&scene.shipCamera===camera&&!material.wireframe&&index&&extensions.has('WEBGL_multi_draw')){
     renderer.renderMultiDraw(range.starts,range.counts,range.length);
    }else renderer.render( drawStart, drawCount );`)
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
