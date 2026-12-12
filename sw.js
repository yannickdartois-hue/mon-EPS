/* Hors ligne : l'appli est gardée sur l'appareil à la première ouverture avec internet,
   puis s'ouvre sans connexion. La page est rechargée depuis GitHub dès que le réseau répond (3 s max) ;
   les autres fichiers sont servis depuis l'appareil et mis à jour en arrière-plan. */
const CACHE='mon-eps-v2.16';
// Toutes les applis partagent le même stockage (même adresse github.io) : on n'efface QUE les anciennes versions de CETTE appli.
const MES_CACHES=/^(?:mon\-eps\-v)\d+(?:\.\d+)?$/;

const SHELL=['./','eps-maj.js','index.html','confidentialite.html','polices/archivo.woff2','polices/atkinson-400.woff2','polices/atkinson-700.woff2','manifest.webmanifest','icon-32.png','icon-180.png','icon-192.png','icon-512.png','icons/mes-classes.png','icons/releve-notes.png','mes-classes/icon-32.png','mes-classes/icon-180.png','mes-classes/icon-192.png','releve-notes/icon-32.png','releve-notes/icon-180.png','releve-notes/icon-192.png','mes-classes/mode-emploi-listes-de-classes.pdf'];
const FILES=[];
const CDN=/(^|\.)(cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|unpkg\.com|cdn\.tailwindcss\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/;
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE);
  await Promise.all(SHELL.concat(FILES).map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})));self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(MES_CACHES.test(k)&&k!==CACHE)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(r.mode==='navigate'&&u.origin===location.origin){e.respondWith((async()=>{const c=await caches.open(CACHE);
    /* Seule la page d'accueil du portail est rangée sous « index.html » : une autre page du dossier
       (atelier, test…) ne doit jamais la remplacer dans le cache. */
    const racine=new URL('./',location).pathname,estRacine=u.pathname===racine||u.pathname===racine+'index.html';
    try{const net=await Promise.race([fetch(r),new Promise((_,no)=>setTimeout(no,3000))]);if(net&&net.ok){c.put(estRacine?'index.html':r,net.clone());return net}throw 0}
    catch(x){return (estRacine?((await c.match('index.html'))||(await c.match('./'))):(await c.match(r,{ignoreSearch:true})))||fetch(r)}})());return}
  if(u.origin===location.origin||CDN.test(u.hostname)){e.respondWith((async()=>{const c=await caches.open(CACHE);
    const hit=await c.match(r,{ignoreSearch:u.origin===location.origin});
    const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res}).catch(()=>null);
    if(hit){e.waitUntil(net);return hit}
    return (await net)||Response.error()})())}
});
