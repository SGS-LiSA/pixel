/* Con internet apre sempre la versione più nuova; senza internet (o se la rete è lenta) usa la copia salvata. */
const CACHE='gocciolina-c4585cef';
const FILES=['./','manifest.webmanifest','icona-180.png','icona-192.png','icona-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('gocciolina-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  if(e.request.mode!=='navigate'){e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));return}
  /* le altre app stanno in sottocartelle e si gestiscono da sole */
  const casa=new URL('./',location).pathname,qui=new URL(e.request.url).pathname;if(qui!==casa&&qui!==casa+'index.html')return;
  const rete=fetch('./',{cache:'no-cache'}).then(async r=>{if(!r.ok)throw new Error('rete');const c=await caches.open(CACHE);await c.put('./',r.clone());return r});
  const salvata=()=>caches.match('./');
  e.respondWith(Promise.race([rete,new Promise(ok=>setTimeout(ok,4000))]).then(r=>r||salvata()).catch(salvata).then(r=>r||rete));
  e.waitUntil(rete.catch(()=>{}));});
