const CACHE="nutritrack-v78";
const FILES=["./","./index.html","./styles.css?v=78","./app.js","./manifest.json","./icon.svg?v=78","./apple-touch-icon.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(caches.open(CACHE).then(cache=>cache.match(e.request).then(cached=>cached||fetch(e.request).then(response=>{
    if(response.ok&&new URL(e.request.url).origin===location.origin)cache.put(e.request,response.clone());
    return response;
  }).catch(()=>e.request.mode==="navigate"?cache.match("./index.html"):Response.error())))));
});