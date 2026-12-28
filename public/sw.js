/* Sajilo Nepali offline support.
   - The page, lessons and audio list: network first (so updates show up), cached copy when offline.
   - Audio clips and pictures: cached the first time they are used (their URLs change when the file changes).
   - Safari asks for audio in byte ranges, so cached clips are answered with the requested slice. */
const SHELL = "sn-shell-v1", MEDIA = "sn-media-v1";
const CORE = ["/", "/lessons.js", "/audio-manifest.js", "/audio-13.js", "/audio-15.js", "/content-13.js", "/content-16.js", "/stores.js", "/audio-16.js", "/audio-18.js", "/img-manifest.js", "/coloring-manifest.js", "/fonts/baloo2-devanagari-e3e5fc.woff2", "/fonts/baloo2-latin-983902.woff2", "/fonts/baloo2-latin-ext-b5a7e4.woff2", "/fonts/fonts.css", "/fonts/nunito-latin-57f464.woff2", "/fonts/nunito-latin-ext-2a3013.woff2", "/manifest.webmanifest", "/icon-192.png", "/apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== SHELL && k !== MEDIA).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

async function sliced(res, range) {
  const buf = await res.arrayBuffer(), size = buf.byteLength;
  const m = /^bytes=(\d*)-(\d*)$/.exec(range || "");
  if (!m) return new Response(buf, { status: 200, headers: { "content-type": res.headers.get("content-type") || "audio/mpeg", "accept-ranges": "bytes", "content-length": String(size) } });
  let start = m[1] === "" ? Math.max(0, size - Number(m[2])) : Number(m[1]);
  let end = m[1] !== "" && m[2] !== "" ? Math.min(Number(m[2]), size - 1) : size - 1;
  if (start >= size || start > end) return new Response(null, { status: 416, headers: { "content-range": `bytes */${size}` } });
  return new Response(buf.slice(start, end + 1), { status: 206, headers: {
    "content-type": res.headers.get("content-type") || "audio/mpeg", "accept-ranges": "bytes",
    "content-range": `bytes ${start}-${end}/${size}`, "content-length": String(end - start + 1) } });
}

async function media(req) {
  const url = req.url, cache = await caches.open(MEDIA);
  let res = await cache.match(url);
  const isAudio = url.includes("/audio/");
  if (!res) {
    res = await fetch(url);                       // whole file, no range, so it can be cached
    if (res.ok && res.status === 200) await cache.put(url, res.clone());
  } else if (!isAudio) {
    // Pictures keep the same name when replaced, so refresh the saved copy in the background.
    fetch(url).then(r => { if (r.ok && r.status === 200) cache.put(url, r); }).catch(() => {});
  }
  return isAudio ? sliced(res, req.headers.get("range")) : res;
}

async function networkFirst(req) {
  const cache = await caches.open(SHELL);
  // Only the app's own page is kept as "/" (so ?story= and other links work offline); other pages (privacy, support,
  // /book1) are kept under their own address, so opening them never replaces the app's offline copy.
  const p = new URL(req.url).pathname, app = req.mode === "navigate" && (p === "/" || p === "/index.html");
  try {
    const res = await fetch(req);
    if (res.ok && !res.redirected) cache.put(app ? "/" : req, res.clone());
    return res;
  } catch (err) {
    return (await cache.match(app ? "/" : req, { ignoreSearch: true })) || (req.mode === "navigate" && !app ? null : await cache.match("/")) || Response.error();
  }
}

async function fonts(req) {
  const cache = await caches.open(MEDIA), hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req); if (res.ok) cache.put(req, res.clone()); return res;
}

self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const u = new URL(req.url);
  if (u.hostname === "fonts.googleapis.com" || u.hostname === "fonts.gstatic.com") { e.respondWith(fonts(req)); return; }
  if (u.origin !== self.location.origin) return;
  if (u.pathname.startsWith("/audio/") || u.pathname.startsWith("/fonts/") || /\.(png|svg|webp)$/.test(u.pathname)) { e.respondWith(media(req)); return; }
  e.respondWith(networkFirst(req));
});
