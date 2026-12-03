"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, FileText, Search, Save } from "lucide-react";
import { useRouter } from "next/navigation";
import { AdminHeader } from "./AdminHeader";
import { uploadBlogImage } from "./RichTextEditor";
import VaphersEditor from "./VaphersEditor";
import { siteConfig } from "@/config/site";
import {
  BLOG_FOLDERS,
  DEFAULT_BLOG_FOLDER,
  DEFAULT_SUBCATEGORIES_BY_FOLDER,
  getBlogFolderMeta,
  type BlogFolder,
} from "@/lib/blog/taxonomy";
import type { BlogInput, BlogPost } from "@/lib/blog/types";
import { blogAuthor } from "@/lib/blog/authors";

const empty: BlogInput = {
  title: "",
  slug: "",
  folder: DEFAULT_BLOG_FOLDER,
  contentHtml: "<p></p>",
  metaTitle: "",
  metaDescription: "",
  featuredImage: "",
  imageAlt: "",
  authorName: "Sparklines Studio",
  authorBio: "",
  categories: [],
  status: "draft",
  scheduledAt: null,
};

type TaxonomyState = {
  authors: string[];
  subcategoriesByFolder: Record<BlogFolder, string[]>;
};

const initialTaxonomy: TaxonomyState = {
  authors: ["Sparklines Studio"],
  subcategoriesByFolder: {
    "video-marketing": [...DEFAULT_SUBCATEGORIES_BY_FOLDER["video-marketing"]],
    seo: [...DEFAULT_SUBCATEGORIES_BY_FOLDER.seo],
    "paid-ads": [...DEFAULT_SUBCATEGORIES_BY_FOLDER["paid-ads"]],
  },
};

export function BlogEditor({ post }: { post?: BlogPost }) {
  const router = useRouter();
  const [form, setForm] = useState<BlogInput>(() =>
    post
      ? {
          ...post,
          status:
            post.status === "scheduled" &&
            post.scheduledAt &&
            Date.parse(post.scheduledAt) <= Date.now()
              ? "published"
              : post.status,
        }
      : empty,
  );
  const [dirty, setDirty] = useState(false),
    [busy, setBusy] = useState(false),
    [uploading, setUploading] = useState(false),
    [error, setError] = useState(""),
    [notice, setNotice] = useState("");
  const [slugEdited, setSlugEdited] = useState(!!post),
    [savedSlug, setSavedSlug] = useState(post?.slug || ""),
    [mobile, setMobile] = useState(false),
    [sourceMode, setSourceMode] = useState(false);
  const [taxonomy, setTaxonomy] = useState<TaxonomyState>(initialTaxonomy);
  const [newAuthor, setNewAuthor] = useState(""),
    [newCategory, setNewCategory] = useState("");
  const coverRef = useRef<HTMLInputElement>(null);
  const [persistedStatus, setPersistedStatus] = useState(form.status);
  const [autosaveMessage, setAutosaveMessage] = useState("");
  const clientDraftId = useRef<string | null>(null);
  const formRef = useRef(form);
  useEffect(() => { formRef.current = form; }, [form]);
  const savedSlugRef = useRef(savedSlug);
  const saveInFlight = useRef<Promise<void> | null>(null);
  const saveRef = useRef<(automatic?: boolean) => Promise<void>>(async () => {});
  const recoveryKey = useRef(`sparklines:blog-recovery:${post?.slug || "new"}`);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(recoveryKey.current);
      if (!raw) return;
      const recovered = JSON.parse(raw);
      if (recovered.form && typeof recovered.form.contentHtml === "string" &&
          (!post || recovered.savedAt > Date.parse(post.updatedAt))) {
        clientDraftId.current = recovered.clientDraftId || null;
        setForm(recovered.form);
        setSavedSlug(recovered.slug || post?.slug || "");
        savedSlugRef.current = recovered.slug || post?.slug || "";
        setPersistedStatus(post?.status || recovered.status || "draft");
        setDirty(recovered.dirty !== false);
        setNotice(recovered.dirty === false ? "Resumed your autosaved draft." : "Recovered your unsaved writing from this browser.");
      }
    } catch { /* Storage may be unavailable; server saving still works. */ }
  }, [post]);

  useEffect(() => {
    if (!dirty) return;
    try {
      localStorage.setItem(recoveryKey.current, JSON.stringify({ clientDraftId: clientDraftId.current, form, slug: savedSlugRef.current, status: persistedStatus, savedAt: Date.now() }));
    } catch { queueMicrotask(() => setAutosaveMessage("Browser recovery unavailable. Save your changes before leaving.")); }
  }, [form, dirty, persistedStatus]);

  useEffect(() => {
    if (!dirty || persistedStatus !== "draft") return;
    const timer = window.setTimeout(() => void saveRef.current(true), 1800);
    const retry = window.setInterval(() => void saveRef.current(true), 15000);
    return () => { window.clearTimeout(timer); window.clearInterval(retry); };
  }, [form, dirty, persistedStatus]);

  useEffect(() => {
    const guard = (e: BeforeUnloadEvent) => {
      if (!dirty) return;
      if (persistedStatus === "draft") {
        try {
          localStorage.setItem(recoveryKey.current, JSON.stringify({ clientDraftId: clientDraftId.current, form: formRef.current, slug: savedSlugRef.current, status: persistedStatus, savedAt: Date.now() }));
          void saveRef.current(true);
          return;
        } catch { /* Keep the exit warning if browser recovery is unavailable. */ }
      }
      e.preventDefault();
    };
    const flush = () => {
      if (document.visibilityState === "hidden" && dirty && persistedStatus === "draft") void saveRef.current(true);
    };
    window.addEventListener("beforeunload", guard);
    document.addEventListener("visibilitychange", flush);
    return () => {
      window.removeEventListener("beforeunload", guard);
      document.removeEventListener("visibilitychange", flush);
    };
  }, [dirty, persistedStatus]);

  useEffect(() => {
    fetch("/api/admin/blog-taxonomy")
      .then(async (r) => {
        const data = await r.json();
        if (!r.ok) throw new Error(data.error);
        setTaxonomy({
          authors: data.authors ?? ["Sparklines Studio"],
          subcategoriesByFolder: data.subcategoriesByFolder ?? initialTaxonomy.subcategoriesByFolder,
        });
      })
      .catch((e) => setError(e.message));
  }, []);

  const update = <K extends keyof BlogInput>(key: K, value: BlogInput[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setDirty(true);
    setNotice("");
  };

  const save = async (automatic = false) => {
    if (saveInFlight.current) {
      if (automatic) return;
      await saveInFlight.current;
    }
    const snapshot = formRef.current;
    if (automatic && !snapshot.title.trim() && !snapshot.contentHtml.replace(/<[^>]*>/g, "").trim()) return;
    const payload = automatic ? { ...snapshot, status: "draft" as const, scheduledAt: null } : { ...snapshot };
    if (payload.status === "draft") {
      payload.title ||= "Untitled draft";
      payload.slug ||= `draft-${crypto.randomUUID()}`;
    }
    const previousSlug = savedSlugRef.current;
    if (!previousSlug) clientDraftId.current ??= crypto.randomUUID();
    const requestBody = JSON.stringify({ ...payload, clientDraftId: clientDraftId.current });
    try { localStorage.setItem(recoveryKey.current, JSON.stringify({ clientDraftId: clientDraftId.current, form: snapshot, slug: previousSlug, status: persistedStatus, savedAt: Date.now() })); } catch { /* Server saving remains available. */ }
    const operation = (async () => {
    setBusy(true);
    if (!automatic) { setError(""); setNotice(""); }
    setAutosaveMessage(automatic ? "Saving draft…" : "Saving…");
    try {
      const response = await fetch(
        "/api/admin/blogs" + (previousSlug ? "/" + previousSlug : ""),
        {
          method: previousSlug ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: requestBody,
          keepalive: automatic && new Blob([requestBody]).size < 60000,
        },
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      const unchanged = JSON.stringify(formRef.current) === JSON.stringify(snapshot);
      setDirty(!unchanged);
      setSavedSlug(data.slug);
      savedSlugRef.current = data.slug;
      setPersistedStatus(data.status);
      setAutosaveMessage(unchanged ? "All changes saved" : "Unsaved changes");
      if (!automatic && (!post || post.slug !== data.slug)) {
        const oldRecoveryKey = recoveryKey.current;
        recoveryKey.current = `sparklines:blog-recovery:${data.slug}`;
        if (oldRecoveryKey !== recoveryKey.current) {
          try { localStorage.removeItem(oldRecoveryKey); } catch { /* Optional browser storage. */ }
        }
      }
      if (unchanged) {
        if (!automatic) setForm((current) => ({ ...current, slug: data.slug, status: data.status }));
        else if (!snapshot.slug) setForm((current) => ({ ...current, slug: data.slug }));
        try {
          if (automatic && !post) localStorage.setItem(recoveryKey.current, JSON.stringify({ clientDraftId: clientDraftId.current, form: { ...snapshot, slug: snapshot.slug || data.slug }, slug: data.slug, status: data.status, savedAt: Date.now(), dirty: false }));
          else localStorage.removeItem(recoveryKey.current);
        } catch { /* Optional browser storage. */ }
      } else {
        try { localStorage.setItem(recoveryKey.current, JSON.stringify({ clientDraftId: clientDraftId.current, form: formRef.current, slug: data.slug, status: data.status, savedAt: Date.now() })); } catch { /* Optional browser storage. */ }
      }
      if (!automatic) setNotice(
        data.status === "draft"
          ? "Draft saved."
          : data.status === "scheduled"
            ? "Post scheduled successfully."
            : "Post published successfully.",
      );
      if (!automatic && (!post || post.slug !== data.slug))
        router.replace("/admin/blogs/" + data.slug);
      if (!automatic) router.refresh();
    } catch (e) {
      const message = e instanceof Error ? e.message : "Could not save post.";
      if (!automatic) setError(message);
      setAutosaveMessage(automatic ? `Autosave failed: ${message} Your writing is kept in browser recovery when available.` : "Save failed — please retry.");
    } finally {
      setBusy(false);
    }
    })();
    saveInFlight.current = operation;
    await operation;
    saveInFlight.current = null;
  };
  useEffect(() => { saveRef.current = save; });

  const addTerm = async (kind: "author" | "subcategory") => {
    const name = (kind === "author" ? newAuthor : newCategory).trim();
    if (!name) return;
    setBusy(true);
    setError("");
    try {
      const r = await fetch("/api/admin/blog-taxonomy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          kind === "author" ? { kind, name } : { kind, folder: form.folder, name },
        ),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error);
      if (kind === "author") {
        setTaxonomy((t) => ({
          ...t,
          authors: [...new Set([...t.authors, name])],
        }));
        update("authorName", name);
        setNewAuthor("");
      } else {
        setTaxonomy((t) => ({
          ...t,
          subcategoriesByFolder: {
            ...t.subcategoriesByFolder,
            [form.folder]: [
              ...new Set([...(t.subcategoriesByFolder[form.folder] ?? []), name]),
            ],
          },
        }));
        update("categories", [...new Set([...form.categories, name])]);
        setNewCategory("");
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not add entry.");
    } finally {
      setBusy(false);
    }
  };

  const selectedDate = form.status === "scheduled" ? form.scheduledAt : form.publishedAt;
  const dateValue = selectedDate
    ? new Date(
        new Date(selectedDate).getTime() -
          new Date(selectedDate).getTimezoneOffset() * 60000,
      )
        .toISOString()
        .slice(0, 16)
    : "";

  const folderSubcategories = [
    ...new Set([
      ...(taxonomy.subcategoriesByFolder[form.folder] ??
        DEFAULT_SUBCATEGORIES_BY_FOLDER[form.folder]),
      ...form.categories,
    ]),
  ];

  const words = form.contentHtml
    .replace(/<[^>]*>/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return (
    <>
      <AdminHeader />
      <main className="publishing-editor">
        <header className="editor-page-header">
          <div className="editor-breadcrumb"><Link href="/admin/blogs" aria-label="Back to posts"><ArrowLeft size={18} /></Link><div><small>CONTENT STUDIO</small><h1>{post ? "Edit article" : "New article"}</h1></div></div>
          <div className="editor-page-actions">
            <span className="editor-save-state" role="status">{busy ? "Saving…" : dirty ? "Unsaved changes" : <><Check size={14} /> {savedSlug ? "All changes saved" : "New draft"}</>}</span>
            <button className="admin-primary" disabled={busy || uploading} onClick={() => void save()}><Save size={15} />{busy ? "Saving…" : form.status === "draft" ? "Save draft" : form.status === "scheduled" ? "Schedule post" : persistedStatus === "published" ? "Update post" : "Publish post"}</button>
          </div>
        </header>
        {autosaveMessage && <p className="editor-autosave-notice" role="status">{autosaveMessage}</p>}
        {error && (
          <p role="alert" className="admin-error">
            {error}
          </p>
        )}
        {notice && (
          <p role="status" className="admin-success">
            {notice}
          </p>
        )}
        <div className="publishing-columns">
          <div className="publishing-canvas">
            <div className="editor-section-heading"><span><FileText size={16} />Article content</span><a href="#search-appearance"><Search size={14} />Search appearance</a></div>
            <VaphersEditor
              content={form.contentHtml}
              onChange={(html) => update("contentHtml", html)}
              title={form.title}
              sourceMode={sourceMode}
              onSourceModeChange={setSourceMode}
              onTitleChange={(title) => {
                setForm((f) => ({
                  ...f,
                  title,
                  ...(!slugEdited
                    ? {
                        slug: title
                          .toLowerCase()
                          .normalize("NFKD")
                          .replace(/[\u0300-\u036f]/g, "")
                          .replace(/[^a-z0-9]+/g, "-")
                          .replace(/^-|-$/g, ""),
                      }
                    : {}),
                }));
                setDirty(true);
              }}
            />
            <p className="publishing-word-count">
              {words} words · {Math.max(1, Math.ceil(words / 220))} min read
            </p>
            <section className="seo-panel" id="search-appearance" aria-labelledby="search-appearance-heading">
              <div className="seo-section-label"><Search size={16} /> DISCOVERY & SEO</div>
              <h2 id="search-appearance-heading">Search appearance</h2>
              <p>Determine how your post should look in the search results.</p>
              <div className="seo-device">
                <button
                  type="button"
                  aria-pressed={!mobile}
                  onClick={() => setMobile(false)}
                >
                  Desktop
                </button>
                <button
                  type="button"
                  aria-pressed={mobile}
                  onClick={() => setMobile(true)}
                >
                  Mobile
                </button>
              </div>
              <div className={"seo-preview" + (mobile ? " seo-mobile" : "")}>
                <small>{siteConfig.name}</small>
                <p>
                  {siteConfig.url}/blog/{form.folder}/{form.slug}
                </p>
                <h3>
                  {form.metaTitle ||
                    form.title ||
                    "Enter a title — Sparklines Studio"}
                </h3>
                <p>
                  {form.metaDescription ||
                    "Add a meta description to show readers what your post is about."}
                </p>
              </div>
              <label>
                SEO title
                <input
                  maxLength={180}
                  value={form.metaTitle}
                  placeholder={form.title}
                  onChange={(e) => update("metaTitle", e.target.value)}
                />
              </label>
              <meter min={0} max={60} value={form.metaTitle.length} />
              <small>{form.metaTitle.length} / 60 recommended characters</small>
              <label>
                Slug
                <input
                  maxLength={180}
                  value={form.slug}
                  onChange={(e) => {
                    setSlugEdited(true);
                    update(
                      "slug",
                      e.target.value
                        .toLowerCase()
                        .replace(/\s+/g, "-")
                        .replace(/[^a-z0-9-]/g, ""),
                    );
                  }}
                />
              </label>
              <label>
                Meta description
                <textarea
                  rows={3}
                  maxLength={320}
                  value={form.metaDescription}
                  onChange={(e) => update("metaDescription", e.target.value)}
                />
              </label>
              <meter min={0} max={160} value={form.metaDescription.length} />
              <small>
                {form.metaDescription.length} / 160 recommended characters
              </small>
            </section>
          </div>
          <aside className="publishing-sidebar">
            <div className="sidebar-panel-heading"><span>Post settings</span><span className={`admin-status admin-status-${persistedStatus}`}>{persistedStatus}</span></div>
            <section>
              <small>POST TITLE</small>
              <h3>{form.title || "Untitled Post"}</h3>
            </section>
            <section>
              <h2>Folder</h2>
              <label>
                Publish directory
                <select
                  aria-label="Blog folder"
                  value={form.folder}
                  onChange={(e) => update("folder", e.target.value as BlogFolder)}
                >
                  {BLOG_FOLDERS.map((folder) => (
                    <option key={folder.slug} value={folder.slug}>
                      {folder.label} (/blog/{folder.slug})
                    </option>
                  ))}
                </select>
              </label>
              <small
                style={{
                  display: "block",
                  marginTop: 6,
                  fontWeight: 500,
                  letterSpacing: 0,
                  wordBreak: "break-all",
                }}
              >
                /blog/{form.folder}/{form.slug || "your-slug"}
              </small>
            </section>
            <section>
              <h2>Sub-categories</h2>
              <small style={{ display: "block", marginBottom: 10 }}>
                FOR {getBlogFolderMeta(form.folder).label.toUpperCase()}
              </small>
              <div className="category-checklist">
                {folderSubcategories.map((name) => (
                  <label key={name}>
                    <input
                      type="checkbox"
                      checked={form.categories.includes(name)}
                      onChange={(e) =>
                        update(
                          "categories",
                          e.target.checked
                            ? [...form.categories, name]
                            : form.categories.filter((c) => c !== name),
                        )
                      }
                    />
                    {name}
                  </label>
                ))}
                {!folderSubcategories.length && (
                  <p>No sub-categories yet. Add your first below.</p>
                )}
              </div>
              <div className="publishing-add">
                <input
                  aria-label="New sub-category"
                  maxLength={40}
                  placeholder="New sub-category"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                />
                <button
                  disabled={busy || !newCategory.trim()}
                  onClick={() => void addTerm("subcategory")}
                >
                  Add
                </button>
              </div>
            </section>
            <section>
              <h2>Featured image</h2>
              {form.featuredImage ? (
                <img
                  src={form.featuredImage}
                  alt={form.imageAlt || "Featured image"}
                />
              ) : (
                <div className="cover-placeholder">No featured image</div>
              )}
              <input
                hidden
                ref={coverRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  e.target.value = "";
                  if (!file) return;
                  setUploading(true);
                  setError("");
                  try {
                    update("featuredImage", await uploadBlogImage(file));
                  } catch (e) {
                    setError(e instanceof Error ? e.message : "Upload failed.");
                  } finally {
                    setUploading(false);
                  }
                }}
              />
              <button
                className="admin-secondary"
                disabled={uploading}
                onClick={() => coverRef.current?.click()}
              >
                {uploading ? "Uploading…" : "Upload image"}
              </button>
              {form.featuredImage && (
                <button
                  className="admin-text-button"
                  onClick={() => update("featuredImage", "")}
                >
                  Remove image
                </button>
              )}
              <label>
                Image description
                <input
                  maxLength={200}
                  value={form.imageAlt}
                  onChange={(e) => update("imageAlt", e.target.value)}
                />
              </label>
            </section>
            <section>
              <h2>Author</h2>
              <select
                aria-label="Author"
                value={form.authorName}
                onChange={(e) => {
                  const author = blogAuthor(e.target.value);
                  setForm((current) => ({ ...current, authorName: e.target.value, authorBio: author?.bio || "", authorImage: author?.image || "" }));
                  setDirty(true);
                  setNotice("");
                }}
              >
                {[...new Set(["Asad", "Saif", ...taxonomy.authors, form.authorName])].map(
                  (name) => (
                    <option key={name}>{name}</option>
                  ),
                )}
              </select>
              <div className="publishing-add">
                <input
                  aria-label="New author name"
                  placeholder="New author name"
                  maxLength={100}
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                />
                <button
                  disabled={busy || !newAuthor.trim()}
                  onClick={() => void addTerm("author")}
                >
                  Add
                </button>
              </div>
              <label>
                Author bio
                <textarea
                  maxLength={500}
                  rows={3}
                  value={form.authorBio || blogAuthor(form.authorName)?.bio || ""}
                  onChange={(e) => update("authorBio", e.target.value)}
                />
              </label>
              <label>
                Author photo URL
                <input value={form.authorImage ?? blogAuthor(form.authorName)?.image ?? ""} onChange={(e) => update("authorImage", e.target.value)} placeholder="https://…" />
              </label>
              {(form.authorImage || blogAuthor(form.authorName)?.image) && <img src={form.authorImage || blogAuthor(form.authorName)?.image} alt={`${form.authorName} author portrait`} width={128} height={160} style={{ width: 128, height: 160, objectFit: "contain" }} />}
            </section>
            <section>
              <h2>Publish</h2>
              <label>
                Status
                <select
                  value={form.status}
                  onChange={(e) =>
                    update("status", e.target.value as BlogInput["status"])
                  }
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="scheduled">Scheduled</option>
                </select>
              </label>
              {(
                <label>
                  Publish date & time (local)
                  <input
                    type="datetime-local"
                    value={dateValue}
                    onChange={(e) =>
                      update(
                        form.status === "scheduled" ? "scheduledAt" : "publishedAt",
                        e.target.value
                          ? new Date(e.target.value).toISOString()
                          : null,
                      )
                    }
                  />
                  <small>{form.status === "scheduled" ? "The post goes live at this time." : "Leave blank to keep the existing date, or use the current time for a new post. Future dates require Scheduled status."}</small>
                </label>
              )}
              <button
                className="admin-primary"
                disabled={busy || uploading}
                onClick={() => void save()}
              >
                {busy
                  ? "Saving…"
                  : form.status === "draft"
                    ? "Save draft"
                    : form.status === "scheduled"
                      ? "Schedule post"
                      : savedSlug
                        ? "Update post"
                        : "Publish post"}
              </button>
              {savedSlug && (
                <Link
                  target="_blank"
                  href={"/admin/blogs/preview/" + savedSlug}
                  className="admin-secondary"
                  style={{ width: "100%", marginTop: 10 }}
                >
                  Preview saved post ↗
                </Link>
              )}
            </section>
          </aside>
        </div>
      </main>
    </>
  );
}
