const C='hlavou-e0359fd2',CORE=['./','index.html','manifest.webmanifest'],ICONS=['icon-180.png','icon-192.png','icon-512.png'];
/* cache:'reload' obchází mezipaměť prohlížeče, jinak by se s novou verzí mohla uložit stará stránka */
const get=u=>new Request(u,{cache:'reload'}),hit=(c,u)=>c.match(u,{ignoreSearch:true,ignoreVary:true});
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await c.addAll(CORE.map(get));await Promise.allSettled(ICONS.map(u=>c.add(get(u))));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('hlavou-')&&k!==C)await caches.delete(k);await self.clients.claim()})()));
/* stránka se ptá na offline-status; odpovědět umí jen tento skript, takže odpověď dokazuje, že opravdu běží */
const status=async()=>{const c=await caches.open(C);let ok=true;for(const u of CORE)if(!await hit(c,u)){try{await c.add(get(u))}catch{ok=false}}return new Response(JSON.stringify({ok,v:C}),{headers:{'content-type':'application/json'}})};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
if(r.url.endsWith('/offline-status'))return e.respondWith(status());
e.respondWith((async()=>{const c=await caches.open(C),h=await hit(c,r)||(r.mode==='navigate'?await hit(c,'index.html'):null);return h||fetch(r)})())});
