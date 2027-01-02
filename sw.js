// Encadreur — service worker (hors ligne). Changez CACHE à chaque mise à jour du site.
const CACHE = 'encadreur-v3.1.0';
const MPC = 'encadreur-mp-1'; // modèles de détection (≈ 16 Mo) : gardés d'une version à l'autre
const IAC = 'encadreur-ia-1'; // IA (≈ 72 Mo) : téléchargée et vérifiée par l'app elle-même, gardée aussi
const CORE = ['./', './index.html'];
const EXTRA = ['./manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './ia-auto.bin', './polices.bin'];
self.addEventListener('install', e => {
  // Les fichiers secondaires manquants (icônes…) ne bloquent pas l'installation
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(CORE).then(() => Promise.all(EXTRA.map(u => c.add(u).catch(() => null)))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== MPC && k !== IAC).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const fromNet = (req, ms) => new Promise((res, rej) => {
  const t = setTimeout(rej, ms);
  fetch(req).then(r => { clearTimeout(t); res(r); }, err => { clearTimeout(t); rej(err); });
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin || /\/ia-(?!auto)[\w-]+\.bin/.test(req.url)) return;
  if (req.mode === 'navigate') {
    // Réseau d'abord (pour recevoir les mises à jour), cache si hors ligne
    e.respondWith(fromNet(new Request(req.url, { cache: 'no-cache' }), 4000).then(r => {
      if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put('./index.html', cp)); }
      return r;
    }).catch(() => caches.match('./index.html').then(r => r || caches.match('./'))));
    return;
  }
  const store = /(face_mesh|selfie_segmentation|visage\.bin)/.test(req.url) ? MPC : CACHE;
  e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
    if (res.ok) { const cp = res.clone(); caches.open(store).then(c => c.put(req, cp)); }
    return res;
  })));
});
