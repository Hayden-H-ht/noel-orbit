const key='noel.pangbao.denim.v1'
let denim=false
try{denim=localStorage.getItem(key)==='1'}catch{}
export const blueCap=()=>denim
const melodyKey='noel.melody.flower.v1'
let flower=false
try{flower=localStorage.getItem(melodyKey)==='1'}catch{}
export const blueFlower=()=>flower
export function changeOutfit(id=15){
 if(id===0){
  flower=!flower
  try{localStorage.setItem(melodyKey,flower?'1':'0')}catch{}
  return
 }
 if(id!==15)return
 denim=!denim
 try{localStorage.setItem(key,denim?'1':'0')}catch{}
}

