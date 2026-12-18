/* Tournoi EPS — hors ligne. La page est redemandée à GitHub à chaque ouverture si le réseau répond
   (3 s max, sans reprendre une copie gardée par le navigateur) ; sinon elle s'ouvre depuis l'appareil.
   Les autres fichiers sont servis depuis l'appareil et mis à jour en arrière-plan. */
const CACHE='tournoi-eps-v2.03';
// Toutes les applis partagent le même stockage (même adresse github.io) : on n'efface QUE les anciennes versions de CETTE appli.
const MES_CACHES=/^tournoi-eps-v\d+(?:\.\d+)?$/;
const SHELL=['./','index.html','tournoi_eps_v1.html','test-tournoi.html','eps-maj.js','manifest.webmanifest',
  'icon-32.png','icon-180.png','icon-192.png','icon-512.png','apple-touch-icon.png','icon.svg',
  'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/jsqr/1.4.0/jsQR.min.js'];
const CDN=/(^|\.)(cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|unpkg\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/;
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE);
  await Promise.all(SHELL.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})));self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(MES_CACHES.test(k)&&k!==CACHE)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(r.mode==='navigate'&&u.origin===location.origin){e.respondWith((async()=>{const c=await caches.open(CACHE);
    try{const net=await Promise.race([fetch(r.url,{cache:'no-cache',credentials:'same-origin'}),new Promise((_,no)=>setTimeout(no,3000))]);
      if(net&&net.ok){c.put(u.pathname,net.clone());return net}throw 0}
    catch(x){return (await c.match(u.pathname))||(await c.match(r,{ignoreSearch:true}))||(await c.match('tournoi_eps_v1.html'))||fetch(r)}})());return}
  if(u.origin===location.origin||CDN.test(u.hostname)){e.respondWith((async()=>{const c=await caches.open(CACHE);
    const hit=await c.match(r,{ignoreSearch:u.origin===location.origin});
    const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res}).catch(()=>null);
    if(hit){e.waitUntil(net);return hit}
    return (await net)||Response.error()})())}
});
