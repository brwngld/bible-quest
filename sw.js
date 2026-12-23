// Lets the game open with no connection once it has been opened online.
const CACHE = 'bible-quest-d0b33abf7c', FAR = ['https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js'];
const FILES = ['./','art/adam_leaf.webp','art/adam_life.webp','art/adam_light.webp','art/adam_skin.webp','art/cherub.webp','art/eagle.webp','art/elephant.webp','art/elephant_life.webp','art/eve_leaf.webp','art/eve_life.webp','art/eve_light.webp','art/eve_skin.webp','art/fish.webp','art/giraffe.webp','art/giraffe_life.webp','art/great.webp','art/ground.webp','art/hart.webp','art/hart_life.webp','art/her.webp','art/her_big.webp','art/hills.webp','art/him.webp','art/him_big.webp','art/horse.webp','art/horse_life.webp','art/lamb.webp','art/lamb_life.webp','art/lion.webp','art/lion_life.webp','art/ox.webp','art/ox_life.webp','art/sea.webp','art/serpent.webp','art/sky.jpg','art/small.webp','art/trees.webp','icon-180.png','icon-512.png','index.html','manifest.json','src/creation.js','src/garden.js','src/genesis1.js','src/land.js','src/lens.js','src/life.js','src/main.js','src/shape.js','src/sound.js','src/story.js','src/together.js','voice/all.mp3','voice/lines.json'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll([...FILES.map(f => new Request(f, { cache: 'no-cache' })), ...FAR])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('bible-quest-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// Network first, so a new version shows up straight away; the saved copy is the fallback.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); } return r; }).catch(() => caches.match(e.request).then(r => r || Response.error())));
});
