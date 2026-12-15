const PREFIX="rutina-", CACHE=PREFIX+"17155f4b";
const FILES=["./", "apple-touch-icon.png", "cerrado.gif", "curl.gif", "deadbug.gif", "floorpress.gif", "icon-192.png", "icon-512.png", "icon-maskable.png", "index.html", "inverso.gif", "lateral.gif", "manifest.webmanifest", "martillo.gif", "muneca.gif", "plancha.gif", "press.gif", "remo.gif", "remodb.gif", "st_antebrazo.gif", "st_biceps.gif", "st_espalda.gif", "st_hombro.gif", "st_pecho.gif", "st_triceps.gif", "supinacion.gif", "supino.gif", "twist.gif", "veintiuno.gif"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"}))))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(PREFIX)&&n!==CACHE).map(n=>caches.delete(n))))));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
  e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));});
