const CACHE="axt-v1.0";
const CORE=["./","index.html","style.css","config.js","app.js","manifest.json","icons/icon-192.png","images/banner.jpg","images/axtsmp.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("axt-")&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
/* network first, so site updates show immediately; cache only when offline. Other domains (Firebase, fonts) are untouched */
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,copy)))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==="navigate"?caches.match("index.html"):Response.error()))))});
