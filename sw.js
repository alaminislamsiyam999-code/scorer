const C='scorer-v5';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png','tutorial.mp4','tutorial-two.mp4'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||r.url.includes('firebasedatabase.app'))return;
 e.respondWith(fetch(r).then(res=>{if(res.status===200){const x=res.clone();caches.open(C).then(c=>c.put(r,x))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})))});
