// Lets the game open with no connection once it has been opened online.
const CACHE = 'bible-quest-da2ccc7851', FAR = ['https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js'];
const FILES = ['./','art/adam_him.bin','art/adam_leaf.bin','art/adam_light.bin','art/adam_serpent.bin','art/adam_skin.bin','art/amber.bin','art/bear.bin','art/camel.bin','art/cherub.webp','art/dove.bin','art/eagle.bin','art/elephant.bin','art/eve_her.bin','art/eve_leaf.bin','art/eve_light.bin','art/eve_skin.bin','art/fish.bin','art/giraffe.bin','art/great.webp','art/gull.bin','art/hart.bin','art/her_big.webp','art/him_big.webp','art/horse.bin','art/lamb.bin','art/leopard.bin','art/lion.bin','art/ox.bin','art/small.webp','art/trees.webp','art/whale.bin','icon-180.png','icon-512.png','index.html','manifest.json','src/creation.js','src/deeper.js','src/eden.js','src/garden.js','src/genesis1.js','src/land.js','src/lens.js','src/life.js','src/main.js','src/moves.js','src/rig.js','src/shape.js','src/sound.js','src/story.js','src/together.js','src/wayside.js','voice/all.mp3','voice/lines.json'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll([...FILES.map(f => new Request(f, { cache: 'no-cache' })), ...FAR])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('bible-quest-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// Network first, so a new version shows up straight away; the saved copy is the fallback.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); } return r; }).catch(() => caches.match(e.request).then(r => r || Response.error())));
});
