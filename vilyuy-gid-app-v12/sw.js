/* Вилюй.Гид — service worker: оболочка приложения работает офлайн, плитки карты кэшируются по мере просмотра */
const V='vg-v12',TILES='vg-tiles-v1',MAXT=600;
const SHELL=['./','index.html','d.html','m.html','audio.js','radio.js','radio_audio.js','manifest.webmanifest','lib/leaflet.js','lib/leaflet.css','lib/images/marker-icon.png','lib/images/marker-icon-2x.png','lib/images/marker-shadow.png','lib/images/layers.png','lib/images/layers-2x.png','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==TILES).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
async function trim(c){const k=await c.keys();if(k.length>MAXT)await Promise.all(k.slice(0,k.length-MAXT).map(x=>c.delete(x)))}
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin){e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)));return}
 if(/arcgisonline|opentopomap|openstreetmap\.org\/.*\.png|tile\./.test(u.href)){
  e.respondWith(caches.open(TILES).then(async c=>{const m=await c.match(r);
   const net=fetch(r).then(x=>{if(x&&(x.ok||x.type==='opaque')){c.put(r,x.clone());trim(c)}return x}).catch(()=>m);
   return m||net}));return}
 /* маршруты и геокодинг — только сеть */
});
