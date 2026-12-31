// PianoVibe offline support: keeps the app, its sounds, voice and icons on the device.
// Change VERSION whenever you upload new files. Devices then show "A new version is ready" with an Update button.
const VERSION = "pianovibe-v18";
const FILES = ["./", "index.html", "voice.json", "manifest.webmanifest", "fonts/NotoMusic-music.woff2", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png",   "samples/A3.mp3",  "samples/A4.mp3",  "samples/A5.mp3",  "samples/A6.mp3",  "samples/C3.mp3",  "samples/C4.mp3",  "samples/C5.mp3",  "samples/C6.mp3",  "samples/C7.mp3",  "samples/Ds3.mp3",  "samples/Ds4.mp3",  "samples/Ds5.mp3",  "samples/Ds6.mp3",  "samples/Fs3.mp3",  "samples/Fs4.mp3",  "samples/Fs5.mp3",  "samples/Fs6.mp3"];

self.addEventListener("install", e => {
  // fetch fresh copies, not ones the browser may have kept from before
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(u => new Request(u, { cache: "reload" })))));
});
self.addEventListener("message", e => { if (e.data === "skip") self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  // The page itself: try the network first so updates arrive, fall back to the saved copy offline
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put("index.html", copy)); return res; }).catch(() => caches.match("index.html")));
    return;
  }
  // Sounds, voice, icons and fonts: use the saved copy, fetch and save it if missing
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return res;
  })));
});
