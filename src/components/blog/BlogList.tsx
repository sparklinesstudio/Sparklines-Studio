"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowLeft, ArrowRight, Search, Asterisk, X } from "lucide-react";
import { blogThumbnail } from "@/lib/blog/thumbnail";
import {
  BLOG_FOLDERS,
  blogPostPath,
  getBlogFolderMeta,
  type BlogFolder,
} from "@/lib/blog/taxonomy";
import type { BlogPost } from "@/lib/blog/types";

const pageSize = 9;
const date = (post: BlogPost) =>
  new Date(post.publishedAt || post.createdAt).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });

type BlogListProps = {
  posts: BlogPost[];
  activeFolder?: BlogFolder;
  subcategories?: string[];
  initialSubcategory?: string;
};

export function BlogList({
  posts,
  activeFolder,
  subcategories = [],
  initialSubcategory = "",
}: BlogListProps) {
  const folderMeta = activeFolder ? getBlogFolderMeta(activeFolder) : null;
  const [query, setQuery] = useState("");
  const [selectedFolder, setSelectedFolder] = useState<"all" | BlogFolder>("all");
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>(
    initialSubcategory && subcategories.includes(initialSubcategory) ? initialSubcategory : "all",
  );
  const [page, setPage] = useState(1);

  const folderSubcategories = useMemo(() => {
    if (!activeFolder) return [];
    return [...new Set([...subcategories, ...posts.flatMap((p) => p.categories)])];
  }, [activeFolder, subcategories, posts]);

  const featured = posts[0];
  const searching = activeFolder
    ? !!query.trim() || selectedSubcategory !== "all"
    : !!query.trim() || selectedFolder !== "all";

  const matches = posts.filter((post) => {
    if (!activeFolder && selectedFolder !== "all" && post.folder !== selectedFolder) return false;
    if (activeFolder && selectedSubcategory !== "all" && !post.categories.includes(selectedSubcategory)) {
      return false;
    }
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return [
      post.title,
      post.metaDescription,
      getBlogFolderMeta(post.folder).label,
      ...post.categories,
    ]
      .join(" ")
      .toLowerCase()
      .includes(q);
  });

  const archive = searching ? matches : matches.filter((post) => post.id !== featured?.id);
  const pages = Math.max(1, Math.ceil(archive.length / pageSize));
  const visible = archive.slice((page - 1) * pageSize, page * pageSize);

  const clear = () => {
    setQuery("");
    setSelectedFolder("all");
    setSelectedSubcategory("all");
    setPage(1);
  };

  return (
    <>
      <section className="journal-hero">
        <div className="journal-hero-paper">
          <div className="journal-hero-copy">
            <h1>
              <span>Sparklines Studio</span>
              <em>{folderMeta ? folderMeta.label : "Blog"}</em>
            </h1>
            <p>
              {folderMeta
                ? folderMeta.description
                : "Find clear answers about video marketing, SEO, and paid ads. Start with a question you are already asking."}
            </p>
            <a href="#journal-archive" className="journal-explore">
              Find your next read <ArrowRight size={18} />
            </a>
          </div>
          {featured && (
            <div className="journal-featured-wrap">
              <span className="journal-featured-label">
                The studio pick <Asterisk size={20} />
              </span>
              <BlogCard post={featured} featured />
              <span className="journal-featured-note">A little insight goes a long way.</span>
            </div>
          )}
          <Asterisk className="journal-hero-spark" size={95} strokeWidth={1.2} aria-hidden="true" />
        </div>
      </section>

      <div className="journal-ticker" aria-hidden="true">
        <span>Video Marketing</span>
        <Asterisk size={22} />
        <span>SEO</span>
        <Asterisk size={22} />
        <span>Paid Ads</span>
        <Asterisk size={22} />
        <span>Closer to the craft</span>
      </div>

      <section id="journal-archive" className="journal-archive">
        <div className="journal-archive-heading">
          <div>
            <h2>
              Curious minds.
              <br />
              <em>Start here.</em>
            </h2>
          </div>
          <label className="journal-search">
            <Search size={20} />
            <span className="sr-only">Search studio stories</span>
            <input
              type="search"
              value={query}
              placeholder="Find a story, idea or topic…"
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setQuery("");
                  setPage(1);
                }}
              >
                <X size={17} />
              </button>
            )}
          </label>
        </div>

        <div className="journal-filter-row">
          {!activeFolder ? (
            <div className="journal-topics" aria-label="Filter stories by category">
              <button
                type="button"
                aria-pressed={selectedFolder === "all"}
                onClick={() => {
                  setSelectedFolder("all");
                  setPage(1);
                }}
              >
                All stories<span>{posts.length}</span>
              </button>
              {BLOG_FOLDERS.map((folder) => (
                <button
                  type="button"
                  key={folder.slug}
                  aria-pressed={selectedFolder === folder.slug}
                  onClick={() => {
                    setSelectedFolder(folder.slug);
                    setPage(1);
                  }}
                >
                  {folder.label}
                  <span>{posts.filter((post) => post.folder === folder.slug).length}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="journal-topics" aria-label={`Filter ${folderMeta?.label} stories by sub-category`}>
              <button
                type="button"
                aria-pressed={selectedSubcategory === "all"}
                onClick={() => {
                  setSelectedSubcategory("all");
                  setPage(1);
                }}
              >
                All {folderMeta?.label}
                <span>{posts.length}</span>
              </button>
              {folderSubcategories.map((sub) => (
                <button
                  type="button"
                  key={sub}
                  aria-pressed={selectedSubcategory === sub}
                  onClick={() => {
                    setSelectedSubcategory(sub);
                    setPage(1);
                  }}
                >
                  {sub}
                  <span>{posts.filter((post) => post.categories.includes(sub)).length}</span>
                </button>
              ))}
            </div>
          )}

          <p className="journal-results" role="status">
            {searching
              ? `${matches.length} ${matches.length === 1 ? "story" : "stories"} found`
              : `${posts.length} ${posts.length === 1 ? "story" : "stories"} to explore`}
          </p>
        </div>

        {visible.length ? (
          <div className="journal-grid">
            {visible.map((post, index) => (
              <BlogCard key={post.id} post={post} index={index} />
            ))}
          </div>
        ) : (
          <div className="journal-empty">
            <Asterisk size={46} />
            <h3>{posts.length ? "A new direction?" : "Good stories are on their way."}</h3>
            <p>
              {posts.length
                ? "Try another category or a different search."
                : "Explore our work while our next studio note takes shape."}
            </p>
            {posts.length ? (
              <button type="button" onClick={clear}>
                Explore all stories <ArrowRight size={17} />
              </button>
            ) : (
              <Link href="/work">
                See our work <ArrowUpRight size={17} />
              </Link>
            )}
          </div>
        )}

        {pages > 1 && (
          <nav className="journal-pagination" aria-label="Article pages">
            <button type="button" disabled={page === 1} onClick={() => setPage(page - 1)}>
              <ArrowLeft size={17} />
              Previous
            </button>
            <span>
              {String(page).padStart(2, "0")} / {String(pages).padStart(2, "0")}
            </span>
            <button type="button" disabled={page === pages} onClick={() => setPage(page + 1)}>
              Next
              <ArrowRight size={17} />
            </button>
          </nav>
        )}
      </section>

      <section className="journal-outro">
        <Asterisk size={55} strokeWidth={1.3} />
        <h2>
          Enough reading.
          <br />
          <em>Let’s make something.</em>
        </h2>
        <Link href="/contact">
          Tell us your idea <ArrowUpRight size={22} />
        </Link>
      </section>
    </>
  );
}

export function BlogCard({
  post,
  featured = false,
  index = 0,
}: {
  post: BlogPost;
  featured?: boolean;
  index?: number;
}) {
  const image = blogThumbnail(post);
  const folderLabel = getBlogFolderMeta(post.folder).label;
  return (
    <article
      className={"journal-card " + (featured ? "journal-card-featured" : "journal-card-" + (index % 3))}
    >
      <Link href={blogPostPath(post)} className="journal-card-link">
        <div className="journal-card-photo">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={
              featured
                ? "(max-width: 800px) 90vw, 40vw"
                : "(max-width: 650px) 90vw, (max-width: 1000px) 45vw, 30vw"
            }
            priority={featured}
            className="object-cover"
            unoptimized={image.generated}
          />
          <span className="journal-card-open" aria-hidden="true">
            <ArrowUpRight size={22} />
          </span>
        </div>
        <div className="journal-card-copy">
          <div className="journal-card-meta">
            <span>{folderLabel}</span>
            <time dateTime={post.publishedAt || post.createdAt}>{date(post)}</time>
          </div>
          <h2>{post.title}</h2>
          {!featured && <p>{post.metaDescription}</p>}
          <span className="journal-card-read">
            Read the story <ArrowUpRight size={16} />
          </span>
        </div>
      </Link>
    </article>
  );
}
