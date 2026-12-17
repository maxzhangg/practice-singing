// Bump this version with each new release. A failed install keeps the previous cache.
const prefix='pitchroom-static-'+self.registration.scope+'-'
const version=prefix+'v1'
const assets=['./','index.html','style.css','app.mjs','pitch.mjs','pwa.mjs','manifest.webmanifest',
 'icon-180.png','icon-192.png','icon-512.png',
 ...['A2','C3','Ds3','Fs3','A3','C4','Ds4','Fs4','A4','C5','Ds5','Fs5','A5'].map(n=>'piano/'+n+'.mp3')]
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(version).then(cache=>cache.addAll(assets.map(path=>
  new Request(new URL(path,self.registration.scope),{cache:'reload'})))))
})
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key)
  await self.clients.claim()
 })())
})
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
 event.respondWith((async()=>{
  const cache=await caches.open(version)
  const hit=await cache.match(req,{ignoreSearch:req.mode==='navigate'})
  return hit||fetch(req)
 })())
})
