// Network first, so updates show at once; the saved copy is used offline.
const CACHE='chords-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','manifest.webmanifest','icon.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const host=new URL(e.request.url).host;
  if(e.request.method!=='GET'||(host!==location.host&&!/^fonts\./.test(host)))return; // searches are never cached
  e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{}));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())));
});
