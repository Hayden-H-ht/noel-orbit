import {BoxGeometry,Vector3,BufferAttribute,BufferGeometry} from 'three'

// The 5×5 grid on each face of a two-segment bevel has the same normals
// and arc angles at every size. Keep the six UV seams and exact winding.
// Calculate angles once, retaining doubles until the attributes are packed.
let grid
function panelGrid(){
 const source=new BoxGeometry(1,1,1,5,5,5),p=source.attributes.position,n=p.count
 const signs=new Int8Array(3*n),normal=new Float64Array(3*n)
 const axes=new Uint8Array(2*n),reverse=new Uint8Array(2*n),outer=new Uint8Array(2*n)
 const angle=new Float64Array(2*n)
 const unit=new Vector3(),face=new Vector3(),projected=new Vector3()
 for(let i=0;i<n;i++){
  unit.fromBufferAttribute(p,i)
  for(let d=0;d<3;d++){
   const x=unit.getComponent(d),s=Math.sign(x)
   signs[3*i+d]=s
   unit.setComponent(d,x-s*.1)
  }
  unit.normalize().toArray(normal,3*i)
  const plane=Math.floor(i/36),perpendicular=plane>>1
  face.set(0,0,0).setComponent(perpendicular,plane%2?-1:1)
  const u=perpendicular===0?2:0,v=perpendicular===1?2:1
  reverse[2*i]=+(plane!==0&&plane!==5)
  reverse[2*i+1]=+(plane!==2)
  for(let component=0;component<2;component++){
   const k=2*i+component,axis=component?v:u
   axes[k]=axis
   projected.copy(unit).setComponent(component?u:v,0).normalize()
   outer[k]=+(projected.getComponent(axis)>0)
   angle[k]=1-projected.angleTo(face)/(Math.PI/4)
  }
 }
 return {signs,normal,axes,reverse,outer,angle,source}
}
export function roundPanel(width,height,depth,radius){
 grid??=panelGrid()
 const {signs,normal,axes,reverse,outer,angle,source}=grid
 const r=Math.min(radius,width/2,height/2,depth/2)
 const flat=[width*.5-r,height*.5-r,depth*.5-r],arc=Math.PI*.5*r
 const ratio=[],middle=[]
 for(let d=0;d<3;d++){
  const len=2*flat[d]
  ratio[d]=.5*arc/(arc+len)
  middle[d]=len/(arc+len)
 }
 const point=new Float32Array(normal.length),uv=new Float32Array(angle.length)
 for(let i=0;i<point.length;i++)point[i]=flat[i%3]*signs[i]+normal[i]*r
 for(let i=0;i<uv.length;i++){
  const d=axes[i],a=ratio[d],t=angle[i]
  const c=outer[i]?t*a:middle[d]+a+a*(1-t)
  uv[i]=reverse[i]?1-c:c
 }
 const geometry=new BufferGeometry()
 geometry.setIndex(source.index.clone())
 geometry.setAttribute('position',new BufferAttribute(point,3))
 geometry.setAttribute('normal',new BufferAttribute(new Float32Array(normal),3))
 geometry.setAttribute('uv',new BufferAttribute(uv,2))
 for(const g of source.groups)geometry.addGroup(g.start,g.count,g.materialIndex)
 return geometry
}
