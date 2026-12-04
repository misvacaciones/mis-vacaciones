const C='relevos-v39',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png'];
// Instalar: guarda una copia fresca (sin pasar por la cache del navegador) y se activa al momento.
self.addEventListener('install',e=>{self.skipWaiting();
  e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
// Activar: borra las copias de versiones anteriores y toma el control de las pestanas abiertas.
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// Siempre intenta la red sin usar la cache del navegador; si no hay conexion, usa la copia guardada.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{
    if(r.ok&&new URL(e.request.url).origin===location.origin){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}
    return r}).catch(()=>caches.match(e.request)))});
