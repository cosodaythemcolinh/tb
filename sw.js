const name377='tb377-'+self.registration.scope
const files377=['./','./index.html','./app.webmanifest','./icon192.png','./icon512.png']
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(name377).then(c=>c.addAll(files377)))})
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==name377&&/^tb(1[4-9]|2[0-9]|281|291|3[0-9]|3[0-9][0-9])-/.test(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 if(e.request.url.includes('cloud_config.json')||e.request.url.includes('?upd='))return
 if(!files377.some(f=>new URL(f,self.registration.scope).href===e.request.url))return
 e.respondWith(caches.open(name377).then(async cache=>{
  try{let reply=await fetch(e.request);if(reply.ok)await cache.put(e.request,reply.clone());return reply}
  catch{return await cache.match(e.request)||Response.error()}
 }))
})
