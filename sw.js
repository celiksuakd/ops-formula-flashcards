// Offline support: own files network-first (fresh when online, cached copy offline); fonts cache-first.
const C='opsfc-v2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','icon.svg','manifest.webmanifest'])));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET')return;
  const own=new URL(req.url).origin===location.origin;
  e.respondWith(caches.open(C).then(async c=>{
    if(own){
      try{const r=await fetch(req,{cache:'no-cache'});if(r.ok)c.put(req,r.clone());return r;}
      catch(_){return (await c.match(req))||(await c.match('index.html'));}
    }
    const hit=await c.match(req); if(hit)return hit;
    const r=await fetch(req); if(r&&(r.ok||r.type==='opaque'))c.put(req,r.clone()); return r;
  }));
});
