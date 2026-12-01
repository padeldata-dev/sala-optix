// Universo Optix: funciona sin conexión una vez visitado.
// La página y su código (js/, css/) se piden siempre a la red primero (para ver siempre la última versión); lo demás se guarda al usarse.
const V = 'optix-v2', CDN = ['cdnjs.cloudflare.com', 'cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(['/', '/manifest.webmanifest'])).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || r.headers.has('range')) return;
  const same = u.origin === location.origin;
  if (same && (u.pathname.startsWith('/api/') || u.pathname.endsWith('.mp4'))) return;
  if (!same && !CDN.includes(u.hostname)) return;
  /* la página y su código (js/, css/) siempre de la red primero, para que nunca se mezclen versiones */
  if (same && (r.mode === 'navigate' || u.pathname === '/' || /\.(html|js|css)$/.test(u.pathname))) {
    e.respondWith(fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(V).then(ca => ca.put(r, c)); } return res; })
      .catch(() => caches.match(r).then(m => m || caches.match('/'))));
    return;
  }
  /* recursos: lo guardado al instante y se refresca por detrás */
  e.respondWith(caches.open(V).then(async ca => {
    const hit = await ca.match(r);
    const net = fetch(r).then(res => { if (res.ok || res.type === 'opaque') ca.put(r, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  }));
});
