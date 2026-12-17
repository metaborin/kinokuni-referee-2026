const id='kino26-v11'
const home=new URL('./',self.location.href).href
const assets=['./','./icon.png','./small.png','./app.webmanifest']
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const files=await Promise.all(assets.map(async path=>{
  const res=await fetch(new URL(path,home),{cache:'reload'})
  if(!res.ok||path==='./'&&!(await res.clone().text()).includes('kino26-v11'))throw Error('更新待ち')
  return [new URL(path,home).href,res]
 }))
 const c=await caches.open(id)
 await Promise.all(files.map(([key,res])=>c.put(key,res)))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim()
 await Promise.all(['kino26-v10','kino26-v9','kino26-v8','kino26-v7','kino26-v6','kino26-v5','kino26-v4','kino26-v2','kino26-rules-v3'].map(n=>caches.delete(n)))
})()))
self.addEventListener('fetch',event=>{
 const u=new URL(event.request.url)
 if(u.searchParams.has('version_check'))return
 if(event.request.method!=='GET'||!u.href.startsWith(home))return
 event.respondWith((async()=>{
  const c=await caches.open(id)
  const index=u.pathname===new URL(home).pathname||u.pathname===new URL('index.html',home).pathname
  return await c.match(index?home:event.request,{ignoreSearch:true})||fetch(event.request)
 })())
})

self.addEventListener('message',e=>{if(e.data==='check-version')e.ports[0]?.postMessage(id)})
