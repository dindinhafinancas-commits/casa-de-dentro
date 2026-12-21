// Keeps the app opening without internet. Nothing the person writes passes through here.
const CACHE = 'casa-de-dentro-202612211141';
const HOME = '/casa-de-dentro/';
const FILES = ["/casa-de-dentro/","/casa-de-dentro/_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","/casa-de-dentro/_expo/static/css/web-5ea5f2c2bccb663450ce62506d29a3e4.css","/casa-de-dentro/_expo/static/js/web/+not-found-675c066fbb24d053b44523fbb80d14a1.js","/casa-de-dentro/_expo/static/js/web/[id]-49b897f3d544fe80d26f1654be23bae6.js","/casa-de-dentro/_expo/static/js/web/[id]-73ceb0244ccefc790aca69f467114558.js","/casa-de-dentro/_expo/static/js/web/[id]-9cb5ea39bfcc321b2db11622e1671fa6.js","/casa-de-dentro/_expo/static/js/web/__common-723d3238cd90c21f532d3d4db944315d.js","/casa-de-dentro/_expo/static/js/web/__expo-metro-runtime-a75cbb0a3bb0b930e7b6db73a09a7b53.js","/casa-de-dentro/_expo/static/js/web/_layout-129aed86602fc26d69f95e107e9e6f5b.js","/casa-de-dentro/_expo/static/js/web/_layout-5e684412d562cbdde45b47ed3b868615.js","/casa-de-dentro/_expo/static/js/web/_layout-c1d6d72aed2945a508f3f82c3ff683b8.js","/casa-de-dentro/_expo/static/js/web/alegria-0adc327fff1af1244c58bf9e53920d20.js","/casa-de-dentro/_expo/static/js/web/backup-e6946d5ba9f53db31016532c33c8d458.js","/casa-de-dentro/_expo/static/js/web/biblioteca-b2cbe400fa56046fee90549a25c15591.js","/casa-de-dentro/_expo/static/js/web/boas-vindas-571015e54e8c135d131f0b4a76e3ec18.js","/casa-de-dentro/_expo/static/js/web/caminho-df7e8e9334530ca9ed081d06fbf22e72.js","/casa-de-dentro/_expo/static/js/web/conta-honra-64108f450cca0c56f0fb3139b7cfd083.js","/casa-de-dentro/_expo/static/js/web/desafios-71ba0319b22c97c27d26ab1b5cd22782.js","/casa-de-dentro/_expo/static/js/web/escrever-2e97d5582fdb13f46227dfc7ddbe9ddb.js","/casa-de-dentro/_expo/static/js/web/index-116bbae6ee0675aba914d207efb7441d.js","/casa-de-dentro/_expo/static/js/web/index-80d6bde262a810768f7fc2589336d4c3.js","/casa-de-dentro/_expo/static/js/web/mais-bd910cc50af96ad7fee8f9313b60c082.js","/casa-de-dentro/_expo/static/js/web/minhas-perguntas-ba607e4927a6e9908826676735cbab86.js","/casa-de-dentro/_expo/static/js/web/pedidos-4648bc10074e4e4465e2d85deb62c035.js","/casa-de-dentro/_expo/static/js/web/pergunta-6ecc9d098ee136375bb41850ed98473c.js","/casa-de-dentro/_expo/static/js/web/sobre-816d5b774702f406fa5e83c59dbc8daf.js","/casa-de-dentro/icons/icon-180.png","/casa-de-dentro/icons/icon-192.png","/casa-de-dentro/icons/icon-512.png","/casa-de-dentro/manifest.webmanifest"];
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all([
    c.add(new Request(HOME, { cache: 'reload' })),
    ...FILES.slice(1).map((f) => c.add(f).catch(() => {})),
  ])));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith('casa-de-dentro-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || !url.pathname.startsWith(HOME)) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() => caches.match(HOME)));
    return;
  }
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return res;
  })));
});