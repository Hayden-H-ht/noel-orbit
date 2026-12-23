// Collect the whole series before starting another lap. The small printed
// carton odds are references, separate from the ship's collection rules.
export function drawBag(entries,copies,secret,weight=()=>1,random=Math.random){
 const minimum=Math.min(...entries.map(copies))
 const available=entries.filter(e=>copies(e)===minimum)
 const special=available.filter(secret),normal=available.filter(e=>!secret(e))
 const group=!normal.length||special.length&&random()<.125?special:normal
 let needle=random()*group.reduce((s,x)=>s+weight(x),0)
 for(const entry of group)if((needle-=weight(entry))<0)return entry
 return group[group.length-1]
}
