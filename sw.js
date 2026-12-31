/* Busca sempre a versão nova na rede e guarda uma cópia; sem internet, usa a cópia. */
const NOME = 'pulga-11', BASE = ['./', 'estilo.css', 'aprender.css', 'mascote.js', 'dedilhados.js', 'musicas.js', 'app.js', 'aulas.js', 'convites.js', 'sobre.js', 'aprender.js', 'inicio.js', 'favicon.svg', 'manifest.webmanifest', 'icones/192.png', 'fontes/bowlby-one.woff2', 'fontes/figtree.woff2'];
addEventListener('install', e => { skipWaiting(); e.waitUntil(caches.open(NOME).then(c => c.addAll(BASE))); });
addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(n => n != NOME).map(n => caches.delete(n)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const u = new URL(e.request.url), fonte = u.pathname.includes('/fontes/'); if (e.request.method != 'GET' || u.origin != location.origin || u.pathname.startsWith('/api/')) return;
  const guarda = r => { if (r.ok) { const c = r.clone(); caches.open(NOME).then(k => k.put(e.request, c)); } return r; };
  e.respondWith(fonte ? caches.match(e.request).then(r => r || fetch(e.request).then(guarda)) : fetch(e.request).then(guarda).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode == 'navigate' ? caches.match('./') : Response.error()))));
});
