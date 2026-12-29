/* Garde le site dans le téléphone pour qu'il marche sans réseau. En ligne, on prend toujours la dernière version. */
const C = "tabi-1", L = ["./","tabi.dat","app.css","fonts/archivo-latin-700-normal.woff2","fonts/archivo-latin-900-normal.woff2","fonts/archivo-OFL.txt","fonts/jetbrains-mono-latin-600-normal.woff2","fonts/jetbrains-mono-latin-700-normal.woff2","fonts/jetbrains-mono-OFL.txt","fonts/space-grotesk-latin-400-normal.woff2","fonts/space-grotesk-latin-500-normal.woff2","fonts/space-grotesk-latin-600-normal.woff2","fonts/space-grotesk-latin-700-normal.woff2","fonts/space-grotesk-latin-ext-400-normal.woff2","fonts/space-grotesk-OFL.txt","lib/leaflet-LICENSE.txt","lib/leaflet.css","lib/leaflet.js","index.html","porte.js","icone.png"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(L))); });
self.addEventListener("activate", e => e.waitUntil(clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  const old = () => caches.match(e.request, { ignoreSearch: true });
  e.respondWith(Promise.race([fetch(e.request, { cache: "no-cache" }), new Promise((_, n) => setTimeout(n, 5000))]).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; }).catch(() => old().then(r => r || fetch(e.request))));
});
