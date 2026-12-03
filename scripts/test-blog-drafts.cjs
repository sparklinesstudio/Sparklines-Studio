// Run with: node --test scripts/test-blog-drafts.cjs
const assert = require("node:assert/strict");
const { test } = require("node:test");
const fs = require("node:fs");
const path = require("node:path");
const { createRequire } = require("node:module");
const ts = require("typescript");

const records = [];
const matches = (record, query) => Object.entries(query).every(([key, value]) => record[key] === value);
const collection = {
  async createIndex() {},
  async deleteOne() {},
  async findOne(query) { return records.find((record) => matches(record, query)); },
  async updateOne(query, update, options = {}) {
    const existing = records.find((record) => matches(record, query));
    if (existing) { Object.assign(existing, update.$set); return; }
    if (!options.upsert) return;
    const record = { ...query, ...update.$setOnInsert, ...update.$set, _id: String(records.length + 1) };
    if (records.some((other) => other.slug === record.slug || other.clientDraftId === record.clientDraftId)) {
      throw Object.assign(new Error("Duplicate key"), { code: 11000 });
    }
    records.push(record);
  },
};

// Load server TypeScript without starting Next or connecting to MongoDB.
const modules = new Map();
function load(file) {
  if (modules.has(file)) return modules.get(file).exports;
  const module = { exports: {} };
  modules.set(file, module);
  const nativeRequire = createRequire(file);
  const requireSource = (name) => {
    if (name === "server-only") return {};
    if (name === "node:dns") return { setServers() {} };
    if (name === "mongodb") return { MongoClient: class {
      async connect() { return this; }
      db() { return { collection: () => collection }; }
    } };
    if (name.startsWith(".") || name.startsWith("@/")) {
      const target = name.startsWith("@/")
        ? path.resolve(__dirname, "../src", name.slice(2))
        : path.resolve(path.dirname(file), name);
      return load(target + ".ts");
    }
    return nativeRequire(name);
  };
  const compiled = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
  });
  new Function("require", "module", "exports", compiled.outputText)(requireSource, module, module.exports);
  return module.exports;
}

const { validateBlog, saveBlog } = load(path.resolve(__dirname, "../src/lib/blog/store.ts"));
const draft = { title: "Work in progress", slug: "work-in-progress", folder: "seo", contentHtml: "<p></p>", status: "draft" };

test("incomplete writing can be saved as a draft", () => {
  assert.equal(validateBlog(draft).status, "draft");
});

test("empty articles cannot be published or scheduled", () => {
  for (const status of ["published", "scheduled"]) {
    assert.throws(() => validateBlog({ ...draft, status, scheduledAt: "2099-01-01T00:00:00.000Z" }), /Write some article content/);
  }
});

test("all editorial widgets survive server sanitization", () => {
  for (const type of ["takeaway-note", "warning-note", "resource-note", "steps-note"]) {
    const contentHtml = `<div data-type="${type}" class="widget-container editorial-widget"><h3>Useful advice</h3><ul><li><p>Action to take</p></li></ul></div>`;
    const saved = validateBlog({ ...draft, contentHtml });
    assert.ok(saved.contentHtml.includes(`data-type="${type}"`));
    assert.ok(saved.contentHtml.includes("widget-container editorial-widget"));
    assert.ok(saved.contentHtml.includes("<h3>Useful advice</h3>"));
    assert.ok(saved.contentHtml.includes("<li><p>Action to take</p></li>"));
  }
});

test("publishing content preserves its published status and removes draft scheduling", () => {
  const saved = validateBlog({ ...draft, status: "published", contentHtml: "<p>Ready for readers.</p>", scheduledAt: "2099-01-01T00:00:00.000Z" });
  assert.equal(saved.status, "published");
  assert.equal(saved.scheduledAt, null);
});

test("widget HTML continues to strip scripts and unsafe links", () => {
  const saved = validateBlog({ ...draft, contentHtml: '<div data-type="resource-note" class="widget-container editorial-widget"><script>alert(1)</script><p><a href="javascript:alert(1)">Resource</a></p></div>' });
  assert.ok(!saved.contentHtml.includes("<script"));
  assert.ok(!saved.contentHtml.includes("javascript:"));
});

test("retrying after a lost draft-save response updates the same article", async () => {
  process.env.MONGODB_URI = "mongodb://test-double";
  const id = "11bf77fa-ff1e-4304-b381-6783ff404044";
  const input = validateBlog(draft);
  await saveBlog(input, undefined, id);
  await saveBlog({ ...input, contentHtml: "<p>Latest writing.</p>" }, undefined, id);
  assert.equal(records.length, 1);
  assert.equal(records[0].contentHtml, "<p>Latest writing.</p>");

  // Publishing still succeeds when the browser never received the original slug.
  await saveBlog({ ...input, status: "published", contentHtml: "<p>Ready for readers.</p>" }, undefined, id);
  assert.equal(records.length, 1);
  assert.equal(records[0].status, "published");
  assert.ok(records[0].publishedAt instanceof Date);

  // A stale tab must never turn the now-published article back into a draft.
  await assert.rejects(saveBlog(input, undefined, id), { code: 11000 });
  assert.equal(records[0].status, "published");
  assert.equal(records[0].contentHtml, "<p>Ready for readers.</p>");
});

test("publish dates are validated and normalized", () => {
  const post = { ...draft, status: "published", contentHtml: "<p>Article</p>" };
  assert.equal(validateBlog({ ...post, publishedAt: "2020-01-02T12:30:00+05:30" }).publishedAt, "2020-01-02T07:00:00.000Z");
  assert.throws(() => validateBlog({ ...post, publishedAt: "invalid" }), /valid publish date/);
  assert.throws(() => validateBlog({ ...post, publishedAt: "2099-01-01T00:00:00Z" }), /Scheduled status/);
});

test("founder authors have default bios and transparent portraits, with editable overrides", () => {
  for (const authorName of ["Asad", "Saif"]) {
    const author = validateBlog({ ...draft, authorName });
    assert.ok(author.authorBio.includes(authorName));
    assert.ok(author.authorImage.includes(`${authorName}_-_Director`));
    const custom = validateBlog({ ...draft, authorName, authorBio: "Custom bio", authorImage: "/custom.png" });
    assert.equal(custom.authorBio, "Custom bio");
    assert.equal(custom.authorImage, "/custom.png");
  }
  assert.throws(() => validateBlog({ ...draft, authorImage: "javascript:alert(1)" }), /valid author image/);
});

test("image dimensions and captions survive saving", () => {
  const saved = validateBlog({ ...draft, contentHtml: '<figure style="width:100%;height:auto"><img src="/photo.png" style="width:360px;height:240px"><figcaption>Caption</figcaption></figure>' });
  assert.ok(saved.contentHtml.includes("width:360px"));
  assert.ok(saved.contentHtml.includes("height:240px"));
  assert.ok(saved.contentHtml.includes("<figcaption>Caption</figcaption>"));
});

test("custom dates survive publishing, editing, and unchanged updates", async () => {
  const input = validateBlog({ ...draft, slug: "custom-date", status: "published", contentHtml: "<p>Article</p>", publishedAt: "2020-01-02T07:00:00Z" });
  await saveBlog(input, undefined, "date-test");
  const saved = records.find((record) => record.slug === input.slug);
  assert.equal(saved.publishedAt.toISOString(), "2020-01-02T07:00:00.000Z");
  await saveBlog({ ...input, publishedAt: "2021-03-04T05:00:00Z" }, input.slug);
  assert.equal(saved.publishedAt.toISOString(), "2021-03-04T05:00:00.000Z");
  await saveBlog({ ...input, publishedAt: null }, input.slug);
  assert.equal(saved.publishedAt.toISOString(), "2021-03-04T05:00:00.000Z");
  await saveBlog({ ...input, status: "scheduled", scheduledAt: "2099-01-01T00:00:00Z" }, input.slug);
  assert.equal(saved.publishedAt, null);
});
