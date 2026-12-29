const CACHE="gym-app-v0.26.3";
const ICON_CACHE="gym-icons-v2";
/* exercises-db.json is NOT precached: the library is embedded (LIB_ALL),
   so precaching it duplicated ~0.8 MB. Notification icon icon-192.png is. */
const ASSETS=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png","./icon-192.svg","./icon-512.svg"];
self.addEventListener("install",e=>{
  /* index.html precache is mandatory: if it fails, install fails and the
     old SW + old cache keep serving (no half-updated app). Other assets
     are best-effort individually. */
  e.waitUntil(caches.open(CACHE).then(async c=>{
    await c.add("./index.html");
    await Promise.allSettled(ASSETS.filter(u=>u!=="./index.html").map(u=>c.add(u)));
    const hit=await c.match("./index.html");
    if(!hit)throw new Error("index precache missing");
  }).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{
  /* only delete old caches after the new cache is verified complete */
  const c=await caches.open(CACHE);
  const hit=await c.match("./index.html");
  if(hit){const keys=await caches.keys();
    await Promise.all(keys.filter(k=>k!==CACHE&&k!==ICON_CACHE).map(k=>caches.delete(k)));}
  await self.clients.claim();})());});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const url=new URL(e.request.url);
  if(url.origin!==self.location.origin)return;
  if(url.search.includes("probe=")||url.search.includes("check="))return; /* rate-limit probe goes to network */
  if(url.pathname.includes("/assets/icons/")){
    /* stale-while-revalidate; bump ICON_CACHE to force fresh exercise icons */
    e.respondWith(caches.open(ICON_CACHE).then(c=>c.match(e.request).then(hit=>{
      const net=fetch(e.request).then(res=>{if(res.ok)c.put(e.request,res.clone());return res;}).catch(()=>hit);
      return hit||net;})));
    return;}
  /* cache-first: instant load, background refresh for next open */
  e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true}).then(hit=>{
    const net=fetch(e.request).then(res=>{
      if(res.ok)c.put(e.request,res.clone());
      return res;
    }).catch(()=>hit);
    if(hit){e.waitUntil(net.catch(()=>{}));return hit;}
    return net.then(res=>res&&res.ok?res:(e.request.mode==="navigate"?caches.match("./index.html").then(r=>r||res):res))
      .catch(()=>caches.match("./index.html"));
  })));
});

self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{for(const c of cs){if("focus" in c)return c.focus();}return clients.openWindow("./");}));});
