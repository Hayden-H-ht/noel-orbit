// Serialized by build.mjs into the site's small, stable worker URL.
// Only the public entry and three immutable launch packs are managed.
// All models, media, deep-link state and user data stay outside this cache.
export function boardingCache(assets,layout){
 const base=new URL(self.registration.scope)
 const home=base.href,index=new URL('index.html',base).href
 const prefix='noel-orbit:'+base.pathname+':'
 const version=prefix+assets[0][1]
 const packs=new Set(assets.slice(1).map(([path])=>new URL(path,base).href))
 const open=()=>caches.open(version)

 async function valid(response,expected){
  if(!response?.ok||response.status!==200)return
  const bytes=await response.arrayBuffer()
  const sum=await crypto.subtle.digest('SHA-256',bytes)
  if(Array.from(new Uint8Array(sum),x=>x.toString(16).padStart(2,'0')).join('')!==expected)return
  // A fetch body is already decoded. Drop wire encodings and the
  // response URL so ?boxes, ?place and ?snacks remain the active URL.
  const headers=new Headers(response.headers)
  for(const key of ['content-encoding','content-length','transfer-encoding','vary'])headers.delete(key)
  return new Response(bytes,{headers})
 }
 async function fromPage(staged,url,hash){
  const response=await staged.match(url)
  if(!response)return
  if(url!==home)return valid(response,hash)
  const code=await response.blob(),parts=[]
  let offset=0
  for(const [gap,bytes] of layout){
   parts.push(gap,code.slice(offset,offset+bytes))
   offset+=bytes
  }
  if(offset!==code.size)return
  return valid(new Response(new Blob(parts,{type:'text/html;charset=utf-8'})),hash)
 }
 async function update(){
  const cache=await open()
  const staged=await caches.has(prefix+'handoff')?await caches.open(prefix+'handoff'):null
  const aliases=new Set([home,index])
  for(const tab of await self.clients.matchAll({type:'window',includeUncontrolled:true})){
   const u=new URL(tab.url)
   if(u.origin+u.pathname===home||u.origin+u.pathname===index)aliases.add(u.href)
  }
  for(const [path,hash] of assets){
   const url=new URL(path,base).href
   if(await cache.match(url))continue
   // Consume the already downloaded HTTP cache whenever possible. On a
   // version change only the files that changed should require a GET.
   let hit=staged&&await fromPage(staged,url,hash).catch(()=>null)
   if(!hit)for(const source of url===home?aliases:[url]){
    try{
     hit=await valid(await fetch(source,{mode:'same-origin',cache:'only-if-cached'}),hash)
     if(hit)break
    }catch{}
   }
   if(!hit){
    // WebKit can reject only-if-cached even with a warm HTTP cache.
    // Avoid a network re-fetch during the first install.
    const policy=self.registration.active?'reload':'force-cache'
    hit=await valid(await fetch(url,{mode:'same-origin',cache:policy,priority:'low'}),hash)
   }
   if(!hit)throw Error('A complete matching release is not available yet')
   await cache.put(url,hit)
  }
  await self.skipWaiting()
 }
 self.addEventListener('install',event=>event.waitUntil(update()))
 self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key)
  await self.clients.claim()
 })()))
 async function respond(request,key,fresh){
  let hit
  try{hit=await (await open()).match(key)}catch{}
  if(!hit)return fetch(request)
  if(!fresh)return hit
  // Explicit reloads may see a new release immediately. If a route
  // hangs or goes offline, restore the last verified page promptly.
  const controller=new AbortController()
  const timer=setTimeout(()=>controller.abort(),1750)
  try{
   const response=await fetch(request,{signal:controller.signal})
   if(response.ok)return response
  }catch{}finally{clearTimeout(timer)}
  return hit
 }
 self.addEventListener('fetch',event=>{
  const request=event.request
  if(request.method!=='GET'||request.headers.has('range'))return
  if(packs.has(request.url)){
   event.respondWith(respond(request,request.url,false))
   return
  }
  if(request.mode!=='navigate')return
  const url=new URL(request.url),page=url.origin+url.pathname
  if(page!==home&&page!==index)return
  const fresh=['reload','no-cache','no-store'].includes(request.cache)||url.searchParams.has('v')
  event.respondWith(respond(request,home,fresh))
 })
}
