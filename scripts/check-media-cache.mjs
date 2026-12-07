import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const handlers = new Map();
const stored = new Map();
const requests = [];
let now = Date.now();
const key = value => typeof value === "string" ? value : value.url;
const cache = {
  async match(value) { return stored.get(key(value))?.clone(); },
  async put(value, response) { stored.set(key(value), response.clone()); },
  async delete(value) { return stored.delete(key(value)); },
  async keys() { return [...stored.keys()].map(url => new Request(url)); },
};
vm.runInNewContext(fs.readFileSync("public/media-cache-worker.js", "utf8"), {
  self: { location: { origin: "https://studio.test" }, addEventListener: (name, handler) => handlers.set(name, handler) },
  caches: { open: async () => cache }, URL, Headers, Request, Response, Map, Date: { now: () => now },
  fetch: async (url, options) => {
    requests.push({ url: key(url), options });
    return new Response(new Uint8Array([1, 2, 3]), { status: key(url).includes("failed") ? 502 : 200, headers: { "content-type": "image/jpeg", "content-length": "3", "cache-control": "public, max-age=86400" } });
  },
});
async function image(url, overrides = {}) {
  let response;
  handlers.get("fetch")({ request: { url, method: "GET", destination: "image", headers: new Headers(), referrer: "https://studio.test/work", ...overrides }, respondWith: promise => { response = promise; } });
  return response ? await response : null;
}
const source = "https://res.cloudinary.com/studio/image/upload/v123/portrait.jpg";
assert.deepEqual([...new Uint8Array(await (await image(source, { headers: new Headers({ Accept: "image/webp" }) })).arrayBuffer())], [1, 2, 3]);
await image(source);
assert.equal(requests.length, 1, "Repeat views must not make another origin request");
assert.equal(requests[0].url, "https://studio.test/media/cloudinary/studio/image/upload/v123/portrait.jpg");
assert.equal(requests[0].options.credentials, "omit");
assert.equal(requests[0].options.headers.Accept, "image/webp", "Keep browser format negotiation intact");
now += 2 * 86400000;
await image(source);
assert.equal(requests.length, 1, "Versioned images stay cached beyond one day");
const unversioned = "https://res.cloudinary.com/studio/image/upload/portrait.jpg";
await image(unversioned); now += 86400001; await image(unversioned);
assert.equal(requests.length, 3, "Unversioned images refresh after a day");
await image("https://res.cloudinary.com/studio/image/upload/failed.jpg");
await image("https://res.cloudinary.com/studio/image/upload/failed.jpg");
assert.equal(requests.length, 5, "Failures are never cached");
assert.equal(await image(source, { referrer: "https://studio.test/admin/blogs" }), null);
assert.equal(await image(source, { headers: new Headers({ Range: "bytes=0-100" }) }), null);
assert.equal(await image("https://studio.test/api/contact"), null);
assert.equal(await image(source, { destination: "video" }), null);
assert.equal(await image(source, { headers: new Headers({ Authorization: "test" }) }), null);
for (let index = 0; index < 100; index++) await image(`https://res.cloudinary.com/studio/image/upload/v123/${index}.jpg`);
assert.ok(stored.size <= 96, "The public image cache must stay bounded");
console.log("PASS: repeat image hits, unchanged bytes, CDN routing, expiry, failed requests, range/admin/API exclusions and bounded storage.");
