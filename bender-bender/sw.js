// Works with no signal, which is most job sites. Everything comes from the phone; a new version is fetched in the
// background, only the files that changed, and is used the next time the page is opened. If the signal drops
// halfway, what did come in is kept and the rest is fetched next time.
//
// The list is written by web/build.sh.
const KEPT = 'bender-files';
const FILES = {
  'assets/asphalt.webp': '359fe7ed2e0dacb7',
  'assets/block_wall.webp': 'be1137df0df98c9c',
  'assets/boot.bin': 'd450b2ba74f774f4',
  'assets/box.bin': 'e0d6ae9ba912a279',
  'assets/concrete.webp': 'f942e45b7f8d0e13',
  'assets/concrete_n.webp': '62b1997ec868e6a6',
  'assets/deck.webp': 'ea181968e226e065',
  'assets/drywall.webp': '16cd9fba8e3f4bc9',
  'assets/emt.webp': '84e2b17ad74d2c3f',
  'assets/emt_n.webp': 'afc9374825cc0a19',
  'assets/fist.bin': '2d4b7b58156c0ab3',
  'assets/galvanized.webp': '6ec73ded33c832d8',
  'assets/hero.webp': '97fef02d5e3490f4',
  'assets/light.webp': '0883822eab240031',
  'assets/lumber.webp': '94aac9075835cefc',
  'assets/osb.webp': '65a5cb30651c45bc',
  'assets/primer.webp': '1252478f10517f38',
  'assets/print.webp': 'cc3c433ac64150a1',
  'assets/room.json': 'dc123edde9d896c6',
  'assets/sky.webp': 'f6bb444d63538daa',
  'core.wasm': 'b8c9e76007358690',
  'icon-180.png': 'f13f0381aba21dc1',
  'icon-512.png': 'e993d115547d60a4',
  'icon.svg': 'e7c4f5fe1c45e67c',
  'index.html': '2075d457c71ab2e5',
  'js/bender.js': 'bd549e23651b9aa6',
  'js/camera.js': '47927fda0663c473',
  'js/coach.js': 'cadba891389811a9',
  'js/core.js': 'f060738dcd140bd6',
  'js/device.js': 'c35d972cda4abb97',
  'js/free.js': '0a7084635ac4f551',
  'js/jobs.js': '11d9ef0dc50341d6',
  'js/judge.js': 'a2fa0948f6982dcf',
  'js/lesson.js': 'c948808af8ab12da',
  'js/main.js': 'dbe03a366123b01a',
  'js/models.js': '7d237e1f0abb539f',
  'js/motion.js': '6c8bd036bf55e3f0',
  'js/photo.js': '291225803f3b66e2',
  'js/plane.js': 'ffd9c7ee867d9a4b',
  'js/shop.js': '61822906390789c8',
  'js/sight.js': '3c6273cb1b18e2b1',
  'js/solid.js': 'bea82296327da142',
  'js/sound.js': 'de1866e975881e57',
  'js/stage.js': '60fb82b736c84075',
  'js/tape.js': 'a9d465349a3ba730',
  'js/ui.js': 'b3b8254c2f7f8f30',
  'manifest.json': '297f98c29e97703d',
  'style.css': '5629a2c28374df17',
  'vendor/three.js': '40779b1271c87b64',
};
const base = new URL('./', self.location).href;
const key = (name) => `${base}${name}?${FILES[name]}`;

async function right(body, print) {
  const sum = new Uint8Array(await crypto.subtle.digest('SHA-256', body));
  return [...sum.slice(0, 8)].map((b) => b.toString(16).padStart(2, '0')).join('') === print;
}

async function bring(cache, name) {
  if (await cache.match(key(name))) return;
  // What the browser fetched for the page a moment ago will do, if it is the right one.
  for (const how of ['default', 'reload']) {
    // Scripts are asked for the way the page does, by their fingerprint: nothing is fetched twice.
    const r = await fetch(/\.(js|css|wasm)$/.test(name) ? key(name) : base + name, { cache: how });
    if (!r.ok) throw new Error(`${name}: ${r.status}`);
    const body = await r.arrayBuffer();
    if (!await right(body, FILES[name])) continue;
    await cache.put(key(name), new Response(body, { headers: { 'content-type': r.headers.get('content-type') ?? '' } }));
    return;
  }
  // The server is between two versions: try again another time.
  throw new Error(`${name} is not the one listed`);
}

self.addEventListener('install', (e) => e.waitUntil((async () => {
  const cache = await caches.open(KEPT), left = Object.keys(FILES);
  let failed = null;
  await Promise.all([1, 2, 3, 4].map(async () => { while (left.length) await bring(cache, left.shift()).catch((x) => { failed = x; }); }));
  if (failed) throw failed;
})()));

self.addEventListener('activate', (e) => e.waitUntil((async () => {
  const cache = await caches.open(KEPT), keep = new Set(Object.keys(FILES).map(key));
  for (const r of await cache.keys()) if (!keep.has(r.url)) await cache.delete(r);
  for (const n of await caches.keys()) if (n.startsWith('bender-') && n !== KEPT) await caches.delete(n);
  await self.clients.claim();
})()));

/** The page asks for the new version while nothing is going on. */
self.addEventListener('message', (e) => { if (e.data === 'now') self.skipWaiting(); });

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(base)) return;
  const name = e.request.url.slice(base.length).replace(/[?#].*/, '') || 'index.html';
  if (!FILES[name]) return;
  e.respondWith((async () => (await (await caches.open(KEPT)).match(key(name))) ?? fetch(e.request))());
});
