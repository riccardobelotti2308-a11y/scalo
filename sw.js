const C='scalo-mxxlihjj';
// Aggiornamento leggero: scarica il gioco una sola volta, riusa le icone già salvate, poi ricarica la pagina aperta.
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(C);const r=await fetch('index.html',{cache:'no-cache'});if(!r.ok)throw new Error('offline');await c.put('index.html',r.clone());await c.put('./',r);
for(const f of ['manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png']){try{const o=await caches.match(f);if(o)await c.put(f,o);else{const n=await fetch(f);if(n.ok)await c.put(f,n);}}catch(x){}}
await self.skipWaiting();})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const k=await caches.keys();const old=k.filter(x=>x!==C);await Promise.all(old.map(x=>caches.delete(x)));await self.clients.claim();
if(old.length){const cs=await self.clients.matchAll({type:'window'});cs.forEach(w=>{try{w.navigate(w.url)}catch(x){}});}})())});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(C).then(x=>x.put(e.request,c));return n}).catch(()=>caches.match('index.html'))))});
