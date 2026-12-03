const assert = require("node:assert/strict");
const { test } = require("node:test");
const fs = require("node:fs");
const path = require("node:path");
const { createRequire } = require("node:module");
const { createHash } = require("node:crypto");
const ts = require("typescript");

function load(relative) {
  const file = path.resolve(__dirname, "..", relative);
  const compiled = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
  });
  const module = { exports: {} };
  new Function("require", "module", "exports", compiled.outputText)(createRequire(file), module, module.exports);
  return module.exports;
}

const { assignBlogThumbnails, blogThumbnail } = load("src/lib/blog/thumbnail.ts");
test("each 20 fallback covers differs, uploads take priority, and the cycle repeats", () => {
  const posts = Array.from({ length: 41 }, (_, index) => ({ slug: `post-${index}`, title: "Article", featuredImage: index === 10 ? " /upload.jpg " : "" }));
  const assigned = assignBlogThumbnails(posts);
  const generated = assigned.filter((post) => !post.featuredImage);
  assert.equal(new Set(generated.slice(0, 20).map((post) => post.thumbnailVariant)).size, 20);
  assert.equal(generated[20].thumbnailVariant, generated[0].thumbnailVariant);
  assert.equal(blogThumbnail(assigned[10]).src, "/upload.jpg");
  assert.ok(blogThumbnail(generated[0]).src.includes("v=3&variant=0"));
});

test("all 20 thumbnail variants render as distinct PNGs", async () => {
  const { GET } = load("src/app/blog-thumbnail/[slug]/route.tsx");
  const hashes = new Set();
  for (let variant = 0; variant < 20; variant++) {
    const response = await GET(new Request(`https://example.com/blog-thumbnail/example?variant=${variant}`), { params: Promise.resolve({ slug: "example" }) });
    const bytes = Buffer.from(await response.arrayBuffer());
    assert.equal(response.status, 200);
    assert.equal(bytes.subarray(1, 4).toString(), "PNG");
    hashes.add(createHash("sha256").update(bytes).digest("hex"));
  }
  assert.equal(hashes.size, 20);
});
