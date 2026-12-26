const V='hopfmann-650f1ec81a';
const CORE=['./','manifest.webmanifest','icon-180.png','icon-512.png',"vendor/fonts.css", "vendor/ph/regular/style.css", "vendor/ph/fill/style.css", "vendor/leaflet.css", "vendor/leaflet.js", "vendor/confetti.js", "vendor/gsap.min.js", "vendor/SplitText.min.js", "vendor/ph/regular/Phosphor.woff2", "vendor/ph/fill/Phosphor-Fill.woff2", "app-00f7c899f15b.bin"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('hopfmann-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/bgdata/'))return;
  if(e.request.mode==='navigate'){   // Seite: zuerst Netz, damit Updates sofort ankommen
    e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put('./',c)))}return r}).catch(()=>caches.match('./')));return}
  e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(e.request,c)).catch(()=>{}))}return r})));
});
