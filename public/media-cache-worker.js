/* Public images only. Never cache HTML, APIs, admin requests or video ranges. */
const CACHE_NAME = "sparklines-public-images-v1";
const MAX_ENTRIES = 96;
const MAX_BYTES = 128 * 1024 * 1024;
const MAX_IMAGE_BYTES = 12 * 1024 * 1024;
const pending = new Map();

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", event => event.waitUntil((async () => {
  for (const name of await caches.keys()) if (name.startsWith("sparklines-public-images-") && name !== CACHE_NAME) await caches.delete(name);
  await self.clients.claim();
})()));

function imageDeliveryUrl(request) {
  if (request.method !== "GET" || request.destination !== "image" || request.headers.has("range") || request.headers.has("authorization")) return null;
  if (request.referrer && new URL(request.referrer).pathname.startsWith("/admin")) return null;
  const url = new URL(request.url);
  if (url.origin === self.location.origin && (url.pathname === "/_next/image" || url.pathname.startsWith("/media/cloudinary/"))) return url;
  if (url.protocol === "https:" && url.hostname === "res.cloudinary.com" && /^\/[^/]+\/(image|video)\/upload\//.test(url.pathname)) return new URL(`/media/cloudinary${url.pathname}${url.search}`, self.location.origin);
  return null;
}

async function trim(cache) {
  const keys = await cache.keys();
  const sizes = await Promise.all(keys.map(async key => Number((await cache.match(key))?.headers.get("x-studio-image-bytes")) || 0));
  let bytes = sizes.reduce((sum, size) => sum + size, 0);
  let count = keys.length;
  for (let index = 0; index < keys.length && (count > MAX_ENTRIES || bytes > MAX_BYTES); index++) {
    await cache.delete(keys[index]); bytes -= sizes[index]; count--;
  }
}

async function imageResponse(url, request) {
  const cache = await caches.open(CACHE_NAME);
  const key = url.href;
  const saved = await cache.match(key);
  const source = url.pathname === "/_next/image" ? url.searchParams.get("url") || "" : url.pathname;
  const ttl = /\/v\d+\//.test(source) ? 31536000000 : 86400000;
  if (saved && Date.now() - Number(saved.headers.get("x-studio-saved-at")) < ttl) return saved;
  const response = await fetch(key, { credentials: "omit", headers: { Accept: request.headers.get("accept") || "*/*" } });
  const bytes = Number(response.headers.get("content-length")) || 2 * 1024 * 1024;
  if (response.status !== 200 || !response.headers.get("content-type")?.startsWith("image/") || /no-store|private/.test(response.headers.get("cache-control") || "") || bytes > MAX_IMAGE_BYTES) return response;
  const headers = new Headers(response.headers);
  headers.set("x-studio-saved-at", String(Date.now()));
  headers.set("x-studio-image-bytes", String(bytes));
  headers.delete("content-encoding"); headers.delete("content-length");
  const stored = new Response(response.clone().body, { status: 200, headers });
  try { await cache.put(key, stored); await trim(cache); } catch { /* Quota limits must never stop an image loading. */ }
  return response;
}

self.addEventListener("fetch", event => {
  const url = imageDeliveryUrl(event.request);
  if (!url) return;
  event.respondWith((async () => {
    try {
      if (!pending.has(url.href)) pending.set(url.href, imageResponse(url, event.request).finally(() => pending.delete(url.href)));
      return (await pending.get(url.href)).clone();
    } catch { return fetch(event.request); }
  })());
});
