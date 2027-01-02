// PPS School PWA service worker. Update ke baad V ka number badlein (pps-v3 ...).
const V='pps-v2',SHELL=['./','./index.html','./portal.html','./manifest.json','./portal.webmanifest','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
if(r.mode==='navigate'){const key=new Request(u.origin+u.pathname);e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(V).then(k=>k.put(key,c));return x}).catch(()=>caches.match(key).then(h=>h||caches.match('./index.html'))));return}
const ok=u.origin===location.origin||/cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com/.test(u.host);if(!ok)return;
e.respondWith(caches.match(r).then(h=>{const n=fetch(r).then(x=>{if(x&&(x.ok||x.type==='opaque')){const c=x.clone();caches.open(V).then(k=>k.put(r,c))}return x}).catch(()=>h);return h||n}))});
