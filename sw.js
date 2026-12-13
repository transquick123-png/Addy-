const CACHE = 'transquick-pwa-v28';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css',
  './js/app.js',
  './js/home.js',
  './pages/book.html',
  './pages/ticket.html',
  './pages/map.html',
  './pages/wallet.html',
  './pages/account.html',
  './pages/settings.html',
  './pages/admin.html',
  './assets/favicon.png',
  './assets/logo.webp',
  './assets/line1.webp',
  './assets/line2.webp',
  './assets/line3.webp',
  './assets/id_front.png',
  './assets/id_back.png',
  './assets/birth_cert.jpg',
  './assets/metro_logo.png',
  './assets/mot_logo.png',
  './assets/mascot.png',
  './assets/voice/tutor_0.mp3',
  './assets/voice/tutor_1.mp3',
  './assets/voice/tutor_2.mp3',
  './assets/voice/tutor_3.mp3',
  './assets/voice/tutor_4.mp3',
  './assets/voice/tutor_5.mp3',
  './assets/voice/faq_0.mp3',
  './assets/voice/faq_1.mp3',
  './assets/voice/faq_2.mp3',
  './assets/voice/faq_3.mp3',
  './assets/voice/faq_4.mp3',
  './assets/voice/faq_5.mp3',
  './assets/voice/ph/direct.mp3',
  './assets/voice/ph/f_0.mp3',
  './assets/voice/ph/f_10.mp3',
  './assets/voice/ph/f_12.mp3',
  './assets/voice/ph/f_15.mp3',
  './assets/voice/ph/f_18.mp3',
  './assets/voice/ph/f_20.mp3',
  './assets/voice/ph/f_21_6.mp3',
  './assets/voice/ph/f_27.mp3',
  './assets/voice/ph/f_36.mp3',
  './assets/voice/ph/f_5.mp3',
  './assets/voice/ph/f_6.mp3',
  './assets/voice/ph/f_7_5.mp3',
  './assets/voice/ph/fare_is.mp3',
  './assets/voice/ph/ticket_from.mp3',
  './assets/voice/ph/to.mp3',
  './assets/voice/ph/transfer_at.mp3',
  './assets/voice/ph/trip_from.mp3',
  './assets/ads/ad_poster.jpg',
  './assets/ads/monorail.jpg',
  './assets/ads/brt.png',
  './assets/ads/lrt.jpg'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request).then(res => {
      if (res && res.status === 200 && e.request.url.startsWith(self.location.origin)) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
