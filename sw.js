const id='kino26-v2'
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(id)
 await c.addAll(['./','./icon.png','./small.png','./app.webmanifest'])
 const res=await c.match('./')
 if(!(await res.text()).includes('kinoref26.1')) throw Error('未認証')
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 let u=new URL(e.request.url)
 if(e.request.method!=='GET'||u.origin!==location.origin)return
 e.respondWith((async()=>{const c=await caches.open(id)
 const entry=e.request.mode==='navigate'&&(u.pathname===new URL('./',location.href).pathname||u.pathname.endsWith('/index.html'))
 return (await c.match(entry?'./':e.request,{ignoreSearch:true}))||fetch(e.request)})())
})
