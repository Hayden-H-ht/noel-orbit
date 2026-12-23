import catalog from './POP MART五视图/全系列/data/catalog-models.json' with {type:'json'}

// Order of the original localStorage identifiers is independent of the reference sheets.
// The espresso and mermaid secrets are 05-01 and 07-01. Never use an array offset as a SKU.
export const POP_MART_CATALOG=catalog.models
const names=[...new Set(POP_MART_CATALOG.map(entry=>entry.series))]
const ink=[0x305891,0x9c232f,0x69adbb,0x655e59,0x935d4c,0x6da2a3,0xe76328]
const foil=[0xffd167,0xffdd9d,0xffc457,0xeee5d2,0xffdeba,0xf0d399,0xffed5f]
export const POP_MART_SERIES=names.map((name,index)=>{
 const items=POP_MART_CATALOG.filter(entry=>entry.series===name)
 const regular=items.filter(e=>e.type===1),secret=items.filter(e=>e.type===2)
 const denominator=index===1?80:72
 if(secret.length!==1||regular.length!==(index===1?10:6)||items.some(e=>Number(e.id.slice(0,2))!==index+1))
  throw Error('系列数据不匹配 '+name)
 return {name,index,items,regular,secret:secret[0],denominator,color:ink[index],accent:foil[index]}
})
const catalogById=new Map(POP_MART_CATALOG.map(x=>[x.id,x]))
if(catalogById.size!==53||POP_MART_SERIES.length!==7)throw Error('盲盒清单不完整')
export const seriesOf=entry=>entry.wind?{index:7}:entry.star?{index:8}:POP_MART_SERIES[Number(entry.id.slice(0,2))-1]
// These are the two separate odds printed on the original packaging.
export function popRate(entry){
 const series=seriesOf(entry)
 return '1/'+(entry.type===2?series.denominator:series.regular.length)
}
// First check for the secret. Only the remaining outcomes are split across regulars.
export function chooseInBox(index,random=Math.random){
 const group=POP_MART_SERIES[index]
 if(!group)throw RangeError('找不到这个盒子的系列')
 if(random()<1/group.denominator)return group.secret
 return group.regular[Math.floor(random()*group.regular.length)]
}
// Sample evidence in box-text-sources.md. Never present multiple speculative bags together.
const packets=new Set(['01-01','02-02','07-03','07-05'])
const sealed=new Set(['01-04','03-06','06-04'])
export function contentsOf(entry){
 if(entry.wind)return {cord:false,sachet:true,pouch:'棕金封口袋',parts:'毛绒挂件',card:'异形角色卡'}
 if(entry.star)return {cord:true,sachet:false,pouch:'星纹抽绳袋',parts:'星愿玩偶',card:'星愿收藏卡'}
 const id=entry.id,{index}=seriesOf(entry)
 const cord=!sealed.has(id)&&index!==3&&index!==4
 return {cord,sachet:packets.has(id),pouch:cord?'抽绳袋':'密封内袋',
   parts:({'01-05':'毛绒头套','01-07':'飞行翼','02-10':'花环门与迷你圣诞挂饰','02-11':'可摘松树帽'})[id]||''}
}
import {drawBag} from './draw-bag.js'
export function popmartInventory(update=()=>{},storage){
 const key='noel.orbit.popmart.v2',seen=new Set(),counts=POP_MART_CATALOG.map(()=>0)
 try{storage??=globalThis.localStorage}catch{}
 try{
  const ids=JSON.parse(storage?.getItem(key)||'[]')
  if(Array.isArray(ids))for(const id of ids)if(catalogById.has(id))seen.add(id)
 }catch{}
 let c={}
 try{c=JSON.parse(storage?.getItem(key+'.counts')||'{}')}catch{}
 for(const [i,x] of POP_MART_CATALOG.entries()){
  counts[i]=Math.max(seen.has(x.id)?1:0,Number.isSafeInteger(c?.[x.id])?c[x.id]:0)
  if(counts[i]>0)seen.add(x.id)
 }
 const remaining=()=>POP_MART_CATALOG.length-seen.size
 function record(series,entry){
  if(!POP_MART_SERIES[series]?.items.includes(entry))throw RangeError('玩偶与外盒不符')
  const i=POP_MART_CATALOG.indexOf(entry),fresh=!seen.has(entry.id)
  seen.add(entry.id);counts[i]++
  try{
   storage?.setItem(key+'.counts',JSON.stringify(Object.fromEntries(POP_MART_CATALOG.map((x,j)=>[x.id,counts[j]]))))
   storage?.setItem(key,JSON.stringify([...seen]))
  }catch{}
  update(remaining(),entry)
  return {fresh,count:counts[i],remaining:remaining()}
 }
 update(remaining())
 function reserve(index){
  return drawBag(POP_MART_SERIES[index].items,e=>counts[POP_MART_CATALOG.indexOf(e)],e=>e.type===2)
 }
 return {seen,counts,reserve,record,byId:key=>catalogById.get(key),get remaining(){return remaining()},get total(){return POP_MART_CATALOG.length}}
}
