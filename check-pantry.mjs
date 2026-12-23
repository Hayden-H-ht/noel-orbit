import assert from 'node:assert/strict'
import {BufferAttribute,BufferGeometry,Euler,Quaternion,Vector3} from 'three'
import {makeConfections} from './confectionery.js'
import {sweets,servings} from './pantry.js'
import {menus} from './duet-score.js'
import {dice} from './textiles.js'

// Advancing the drawing sequence past worker-painted textiles must leave
// all subsequent patterns exactly as they would be on a single thread.
for(const seed of [0,161225,0xffffffff]){
 const serial=dice(seed),fast=dice(seed)
 for(const n of [0,1,2,31,851,65537,512*512*4]){
  for(let i=0;i<n;i++)serial()
  fast.skip(n)
  assert.equal(fast.state(),serial.state())
  assert.equal(fast(),serial())
 }
}
const meshes=makeConfections()
assert.equal(meshes.length,menus.length+servings.length)
assert.equal(new Set(menus).size,sweets.length)
assert.equal(sweets.length,18)
assert.equal(servings.flat().length,27)
assert.deepEqual(menus.slice(0,7),['莓果糖','薄荷糖','橙子糖','葡萄糖','黑巧克力','榛子巧克力','白巧克力'])
const counts=menus.map(()=>0)
for(const {position,normal,color,index,ranges} of meshes){
 assert.equal(position.length,normal.length)
 assert.equal(position.length,color.length)
 const geometry=new BufferGeometry()
 geometry.setAttribute('position',new BufferAttribute(position,3))
 geometry.setIndex(new BufferAttribute(index,1))
 geometry.computeVertexNormals()
 assert.deepEqual(normal,geometry.attributes.normal.array)
 assert(position.every(Number.isFinite)&&normal.every(Number.isFinite)&&color.every(Number.isFinite))
 assert(index.length>0&&index.length%3===0)
 assert(index.every(n=>n<position.length/3))
 let end=0
 for(const [first,length,id] of ranges){
  assert.equal(first,end)
  assert(id>=0&&id<5&&length%3===0)
  end+=length
 }
 assert.equal(end,index.length)
}
for(const [j,tray] of servings.entries()){
 const paper=meshes[menus.length+j]
 assert.equal(paper.ranges.length,1)
 assert.equal(paper.ranges[0][2],4)
 for(const [id,x,z,yaw,pitch] of tray){
  const {position}=meshes[id]
  assert.equal(menus[id],sweets[id].name)
  assert(sweets[id].taste)
  counts[id]++
  const q=new Quaternion().setFromEuler(new Euler(pitch,yaw,-pitch*.43,'YXZ'))
  const v=new Vector3(),offset=new Vector3(x,-55,z)
  for(let k=0;k<position.length;k+=3){
   v.fromArray(position,k).multiplyScalar(1000).applyQuaternion(q).add(offset)
   assert(v.x>=-600&&v.x<=-68&&v.y>=-103&&v.y<110&&Math.abs(v.z)<=487,menus[id]+' outside tray '+j)
  }
 }
}
assert(counts.every(n=>n>0)&&counts.slice(0,7).every(n=>n>=2))
console.log('Pantry OK',counts.reduce((a,b)=>a+b),'servings,',menus.length,'flavours')
