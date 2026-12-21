// «Моя школа»: работа без интернета. Версия меняется при каждой сборке — старый кэш удаляется.
const V='myschool-d74a44a12b',FILES=["./", "apple-touch-icon.png", "fonts/iJWKBXyIfDnIV7nBrXyw023e.woff2", "fonts/iJWKBXyIfDnIV7nFrXyw023e1Ik.woff2", "fonts/rubik.css", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "index.html", "manifest.webmanifest"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 // страница: сначала сеть (чтобы приходили обновления), без сети — из кэша
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>{const y=x.clone();caches.open(V).then(c=>c.put('./',y));return x}).catch(()=>caches.match('./',{ignoreSearch:true}).then(x=>x||caches.match('index.html'))));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(x=>x||fetch(r)))});
