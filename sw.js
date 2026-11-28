// Service worker de CORA: guarda la app y los audios para usarla sin internet.
// Al agregar audios nuevos, súbelos a la carpeta audio/nah/, anótalos en AUDIOS
// y cambia la versión (CACHE) para que los teléfonos descarguen la actualización.
const CACHE = "cora-v96";
const AUDIOS = [
  // "audio/nah/duele-cabeza.mp3",
];
const BASE = ["./", "index.html", "nah-servicios.js", "manifest.json", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "img/tramites/llave-2.png", "img/tramites/llave-3.png", "img/tramites/curp-2.png", "img/tramites/curp-3.png", "img/tramites/curp-4.png", "img/tramites/acta-1.png", "img/tramites/acta-2.png", "img/tramites/acta-3.png", "img/tramites/acta-4.png", "img/tramites/acta-5.png", "img/tramites/sesion-1.png", "img/tramites/sesion-2.png", "img/tramites/sesion-3.png", "img/tramites/sesion-4.png", "img/tramites/sesion-5.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all([...BASE, ...AUDIOS].map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  if (new URL(e.request.url).pathname.endsWith("config.js")) {
    e.respondWith(fetch(e.request).then(res => { const c2 = res.clone(); caches.open(CACHE).then(c => c.put(e.request, c2)); return res; })
      .catch(() => caches.match(e.request).then(h => h || new Response("", {headers: {"Content-Type": "text/javascript"}}))));
    return;
  }
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match("index.html")))
  );
});
