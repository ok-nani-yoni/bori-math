/* 오프라인에서도 열리도록 앱 파일을 저장해 둔다. 파일을 고치면 VERSION 숫자와 index.html의 ?v= 숫자를 올린다. */
const VERSION = 'v69';
const FILES = ['./', 'index.html', 'engine.js', 'art.js', 'bgart.js', 'app.js', 'bgm.mp3', 'bgm2.mp3', 'bgm3.mp3', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'assets/bori-idle.png', 'assets/bori-happy.png', 'assets/bori-back.png', 'assets/mongle.png', 'assets/mongle-back.png', 'assets/banana.png', 'assets/dock-face.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && !k.startsWith('carrot-')).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // 네트워크 먼저, 안 되면 저장본 (새 버전이 바로 반영되게)
  // 브라우저 저장본을 건너뛰고 서버에 새 버전이 있는지 꼭 확인한다
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => {
    if (r.ok && new URL(e.request.url).origin === location.origin) { const c = r.clone(); caches.open(VERSION).then(x => x.put(e.request, c)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(m => m || caches.match('index.html'))));
});
