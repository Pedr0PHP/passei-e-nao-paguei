/* Com internet, busca sempre a versão nova. Sem internet, abre a última que ficou guardada. */
const C='pnp-1',BASE=['/','/icone.svg','/manifest.webmanifest','/icone-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const guarda=(r,k)=>{if(r&&(r.ok||r.type==='opaque')){const x=r.clone();caches.open(C).then(c=>c.put(k,x)).catch(()=>{})}return r};
self.addEventListener('fetch',e=>{
 const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(q.mode==='navigate'&&u.origin===location.origin){
  const rede=fetch(q).then(r=>u.pathname==='/'||u.pathname==='/index.html'?guarda(r,'/'):r);rede.catch(()=>{});
  const lenta=new Promise(ok=>setTimeout(ok,6000)).then(()=>caches.match('/')).then(r=>r||rede);
  e.respondWith(Promise.race([rede,lenta]).catch(()=>caches.match('/')));return}
 if(u.pathname.startsWith('/enem/')||u.host==='fonts.gstatic.com'||u.host==='fonts.googleapis.com')e.respondWith(caches.match(q).then(r=>r||fetch(q).then(x=>guarda(x,q))));
 else if(u.origin===location.origin)e.respondWith(fetch(q).then(x=>guarda(x,q)).catch(()=>caches.match(q)))});
