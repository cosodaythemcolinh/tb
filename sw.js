const name374='tb374-'+self.registration.scope
const files374=['./','./index.html','./app.webmanifest','./icon192.png','./icon512.png']
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(name374).then(c=>c.addAll(files374)))})
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==name374&&/^tb(1[4-9]|2[0-9]|281|291|3[0-9]|3[0-9][0-9])-/.test(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 if(e.request.url.includes('cloud_config.json')||e.request.url.includes('?upd='))return
 if(!files374.some(f=>new URL(f,self.registration.scope).href===e.request.url))return
 e.respondWith(caches.open(name374).then(async cache=>{
  try{let reply=await fetch(e.request);if(reply.ok)await cache.put(e.request,reply.clone());return reply}
  catch{return await cache.match(e.request)||Response.error()}
 }))
})
