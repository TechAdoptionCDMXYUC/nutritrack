const CACHE="nutritrack-v79";
const ASSETS=[
  "./",
  "./index.html?v=79",
  "./styles.css?v=79",
  "./app.js?v=79",
  "./manifest.json",
  "./icon.svg?v=79",
  "./apple-touch-icon.png?v=79"
];
self.addEventListener("install",event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await Promise.allSettled(ASSETS.map(async url=>{
      try{
        const response=await fetch(url,{cache:"reload"});
        if(response.ok) await cache.put(url,response);
      }catch(error){}
    }));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate",event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key.startsWith("nutritrack-")&&key!==CACHE).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch",event=>{
  const request=event.request;
  if(request.method!=="GET"||new URL(request.url).origin!==self.location.origin)return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    try{
      const response=await fetch(request,{cache:"no-store"});
      if(response.ok) await cache.put(request,response.clone());
      return response;
    }catch(error){
      const cached=await cache.match(request);
      if(cached)return cached;
      if(request.mode==="navigate"){
        const fallback=await cache.match("./index.html?v=79")||await cache.match("./");
        if(fallback)return fallback;
      }
      return Response.error();
    }
  })());
});
