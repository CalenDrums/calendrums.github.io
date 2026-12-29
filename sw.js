const C="drums-v0.13.2";const FONTS=["atkinson-400.woff", "atkinson-700.woff", "bigshoulders-700.woff", "bigshoulders-800.woff", "jetbrains-500.woff", "jetbrains-700.woff"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","chart.umd.min.js","vexflow.js","xlsx.full.min.js",...FONTS])));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
  const isPage=e.request.mode==="navigate"||/(\/|index\.html|sw\.js)$/.test(new URL(e.request.url).pathname);
  if(isPage){e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request).then(h=>h||caches.match("index.html"))));return}
  e.respondWith(caches.match(e.request).then(hit=>{const net=fetch(e.request).then(r=>{if(r&&(r.ok||r.type==="opaque")){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>hit);return hit||net}))});
