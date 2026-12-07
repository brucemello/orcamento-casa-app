/* sw.js — guarda as telas no aparelho (abre rápido e como app) e troca de versão quando o usuário aceitar. */
const VERSAO = '635ac69·07/1208:01';
const CACHE = 'oc-' + VERSAO;
const ARQUIVOS = ['./', 'index.html', 'api.js', 'config.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'demo.js'];

// versão nova assume sozinha (o app recarrega quando estiver parado)
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'ativar') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // API e fontes: sempre rede
  // rede primeiro (sempre a versão mais nova); sem internet, usa a cópia guardada
  e.respondWith(fetch(e.request, { cache: 'no-store' }).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request.mode === 'navigate' ? 'index.html' : e.request, c)); }
    return r;
  }).catch(() => caches.match(e.request.mode === 'navigate' ? 'index.html' : e.request, { ignoreSearch: true })));
});
