import "server-only";
import dns from "node:dns";
import { MongoClient, type Filter, type WithId } from "mongodb";
import { cache } from "react";
import { cleanHtml, textContent } from "./content";
import { isBlogFolder, normalizeBlogFolder, type BlogFolder } from "./taxonomy";
import type { BlogInput, BlogPost } from "./types";
import { blogAuthor } from "./authors";

try {
  if (typeof dns.setServers === "function") {
    dns.setServers((process.env.MONGODB_DNS_SERVERS || "1.1.1.1,8.8.8.8").split(","));
  }
} catch {
  // ignore in constrained runtime environments
}

type BlogDocument = Omit<BlogInput, "publishedAt"> & {
  clientDraftId?: string;
  createdAt: Date;
  updatedAt: Date;
  publishedAt: Date | null;
  deletedAt: Date | null;
};

type GoneBlogDocument = {
  slug: string;
  folder: BlogFolder | null;
  deletedAt: Date;
  reason?: string;
};

const state = globalThis as typeof globalThis & {
  studioMongo?: Promise<MongoClient>;
  studioBlogIndexes?: Promise<unknown>;
};

export class BlogError extends Error {
  constructor(message: string, public status = 400) {
    super(message);
  }
}

export const blogConfigured = () =>
  Boolean(process.env.MONGODB_URI && !process.env.MONGODB_URI.includes("<"));

export async function blogsCollection() {
  if (!blogConfigured()) throw new BlogError("Blog storage is not configured yet.", 503);
  if (!state.studioMongo) {
    state.studioMongo = (async () => {
      const options = { serverSelectionTimeoutMS: 8000, connectTimeoutMS: 8000, maxPoolSize: 10 };
      for (let attempt = 0; attempt < 2; attempt++) {
        const client = new MongoClient(process.env.MONGODB_URI!, options);
        try {
          return await client.connect();
        } catch (error) {
          await client.close();
          const code = error && typeof error === "object" && "code" in error ? String(error.code) : "";
          if (attempt === 0 && ["ECONNREFUSED", "ETIMEOUT", "EAI_AGAIN", "ENOTFOUND"].includes(code)) {
            try {
              dns.setServers((process.env.MONGODB_DNS_SERVERS || "1.1.1.1,8.8.8.8").split(","));
            } catch {
              /* use existing resolver */
            }
            continue;
          }
          throw error;
        }
      }
      throw new Error("Blog storage connection failed.");
    })().catch((error) => {
      state.studioMongo = undefined;
      throw error;
    });
  }
  const client = await state.studioMongo;
  const db = client.db(process.env.MONGODB_DB || "sparklines_blog");
  const collection = db.collection<BlogDocument>("blogs");

  if (!state.studioBlogIndexes) {
    state.studioBlogIndexes = Promise.all([
      collection.createIndex({ slug: 1 }, { unique: true }),
      collection.createIndex({ clientDraftId: 1 }, { unique: true, sparse: true }),
      collection.createIndex({ deletedAt: 1, status: 1, scheduledAt: 1, publishedAt: -1 }),
      collection.createIndex({ folder: 1, deletedAt: 1, status: 1, publishedAt: -1 }),
      db.collection<GoneBlogDocument>("goneBlogs").createIndex({ slug: 1, folder: 1 }, { unique: true }),
    ]).catch((error) => {
      state.studioBlogIndexes = undefined;
      throw error;
    });
  }
  await state.studioBlogIndexes;
  return collection;
}

export async function goneBlogsCollection() {
  await blogsCollection();
  const client = await state.studioMongo!;
  return client.db(process.env.MONGODB_DB || "sparklines_blog").collection<GoneBlogDocument>("goneBlogs");
}

export function publicFilter(): Filter<BlogDocument> {
  return {
    deletedAt: null,
    $or: [
      { status: "published" },
      { status: "scheduled", scheduledAt: { $lte: new Date().toISOString() } },
    ],
  };
}

function serialize(doc: WithId<BlogDocument>): BlogPost {
  const { _id, ...data } = doc;
  return {
    ...data,
    folder: normalizeBlogFolder(data.folder),
    id: _id.toString(),
    createdAt: new Date(data.createdAt).toISOString(),
    updatedAt: new Date(data.updatedAt).toISOString(),
    publishedAt: data.publishedAt
      ? new Date(data.publishedAt).toISOString()
      : data.status === "scheduled"
        ? data.scheduledAt
        : null,
    deletedAt: data.deletedAt ? new Date(data.deletedAt).toISOString() : null,
  };
}

export async function listBlogs(admin = false, folder?: BlogFolder): Promise<BlogPost[]> {
  if (!blogConfigured() && !admin) return [];
  try {
    const collection = await blogsCollection();
    const filter: Filter<BlogDocument> = admin
      ? folder
        ? { folder }
        : {}
      : folder
        ? { ...publicFilter(), folder }
        : publicFilter();
    return (await collection.find(filter).sort({ publishedAt: -1, createdAt: -1 }).toArray()).map(serialize);
  } catch (error) {
    if (!admin) {
      console.error("Blog storage is temporarily unavailable.");
      throw error;
    }
    throw error;
  }
}

// Query the same public visibility rules as the blog on every sitemap request.
// Project metadata only; article bodies do not need to be loaded for XML generation.
export async function listBlogSitemapEntries(): Promise<{ slug: string; folder: BlogFolder; lastModified: Date }[]> {
  if (!blogConfigured()) return [];
  const collection = await blogsCollection();
  const posts = await collection
    .find(publicFilter(), { projection: { slug: 1, folder: 1, createdAt: 1, updatedAt: 1, publishedAt: 1, scheduledAt: 1 } })
    .toArray();
  return posts.map((post) => ({
    slug: post.slug,
    folder: normalizeBlogFolder(post.folder),
    lastModified: new Date(
      Math.max(
        ...[post.createdAt, post.updatedAt, post.publishedAt || post.scheduledAt]
          .filter(Boolean)
          .map((value) => new Date(value!).getTime()),
      ),
    ),
  }));
}

export const findBlog = cache(async (slug: string, admin = false, folder?: BlogFolder): Promise<BlogPost | null> => {
  if (!blogConfigured()) return null;
  try {
    const collection = await blogsCollection();
    const filter: Filter<BlogDocument> = admin
      ? { slug }
      : folder
        ? { ...publicFilter(), slug, folder }
        : { ...publicFilter(), slug };
    const doc = await collection.findOne(filter);
    return doc ? serialize(doc) : null;
  } catch (error) {
    if (!admin) {
      console.error("Blog storage is temporarily unavailable.");
      throw error;
    }
    throw error;
  }
});

export function validateBlog(value: unknown): BlogInput {
  if (!value || typeof value !== "object") throw new BlogError("Invalid article.");
  const b = value as Record<string, unknown>;
  const str = (key: string, max: number, required = false) => {
    const v = typeof b[key] === "string" ? (b[key] as string).trim() : "";
    if (v.length > max || (required && !v)) throw new BlogError(`${key} is missing or too long.`);
    return v;
  };

  const title = str("title", 180, true);
  const slug = str("slug", 180, true);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new BlogError("Use lowercase words separated by hyphens for the URL slug.");
  }

  const folder = b.folder;
  if (!isBlogFolder(folder)) {
    throw new BlogError("Choose a valid blog folder (Video Marketing, SEO, or Paid Ads).");
  }

  const contentHtml = cleanHtml(str("contentHtml", 120000, true));
  if (b.status !== "draft" && !textContent(contentHtml)) throw new BlogError("Write some article content first.");

  const status = b.status;
  if (!["draft", "published", "scheduled"].includes(String(status))) {
    throw new BlogError("Choose a valid publishing status.");
  }

  const scheduledAt = str("scheduledAt", 40);
  const publishedAt = str("publishedAt", 40);
  if (publishedAt && !Number.isFinite(Date.parse(publishedAt))) {
    throw new BlogError("Choose a valid publish date.");
  }
  if (status === "published" && publishedAt && Date.parse(publishedAt) > Date.now()) {
    throw new BlogError("Use Scheduled status to publish at a future date.");
  }
  if (
    status === "scheduled" &&
    (!scheduledAt || !Number.isFinite(Date.parse(scheduledAt)) || Date.parse(scheduledAt) <= Date.now())
  ) {
    throw new BlogError("Choose a future publishing date.");
  }

  const featuredImage = str("featuredImage", 2000);
  if (featuredImage && !/^https?:\/\//i.test(featuredImage) && !featuredImage.startsWith("/")) {
    throw new BlogError("Enter a valid image URL or upload to Cloudinary.");
  }

  const categories = Array.isArray(b.categories)
    ? [...new Set(b.categories.filter((v): v is string => typeof v === "string").map((v) => v.trim()).filter(Boolean))]
    : [];
  if (categories.length > 10 || categories.some((c) => c.length > 40)) {
    throw new BlogError("Use up to 10 sub-categories, each under 40 characters.");
  }
  const authorName = str("authorName", 100) || "Sparklines Studio";
  const author = blogAuthor(authorName);
  const authorImage = str("authorImage", 2000) || author?.image || "";
  if (authorImage && !/^https?:\/\//i.test(authorImage) && !/^\/(?!\/)/.test(authorImage)) {
    throw new BlogError("Enter a valid author image URL.");
  }

  return {
    title,
    slug,
    folder,
    contentHtml,
    metaTitle: str("metaTitle", 180) || title,
    metaDescription: str("metaDescription", 320) || textContent(contentHtml).slice(0, 160),
    featuredImage,
    imageAlt: str("imageAlt", 200) || title,
    authorName,
    authorBio: str("authorBio", 500) || author?.bio || "",
    authorImage,
    categories,
    status: status as BlogInput["status"],
    scheduledAt: status === "scheduled" ? new Date(scheduledAt).toISOString() : null,
    publishedAt: publishedAt ? new Date(publishedAt).toISOString() : null,
  };
}

export async function saveBlog(input: BlogInput, oldSlug?: string, clientDraftId?: string) {
  const { publishedAt, ...fields } = input;
  const selectedDate = input.status !== "scheduled" && publishedAt ? new Date(publishedAt) : null;
  const collection = await blogsCollection();
  const goneCollection = await goneBlogsCollection();
  const now = new Date();
  if (oldSlug) {
    const previous = await collection.findOne({ slug: oldSlug, deletedAt: null });
    if (!previous) throw new BlogError("Article not found.", 404);
    await collection.updateOne(
      { _id: previous._id },
      {
        $set: {
          ...fields,
          updatedAt: now,
          publishedAt: input.status === "scheduled" ? null : selectedDate || (input.status === "published" ? previous.publishedAt || (previous.scheduledAt ? new Date(previous.scheduledAt) : now) : previous.publishedAt),
        },
      },
    );
  } else if (clientDraftId) {
    // A tab may close after Mongo saves but before the browser receives the slug.
    // Retrying that draft must update the same record, rather than create a duplicate.
    await collection.updateOne(
      { clientDraftId, status: "draft", deletedAt: null },
      {
        $set: { ...fields, updatedAt: now, ...(input.status === "scheduled" ? { publishedAt: null } : input.status === "published" || selectedDate ? { publishedAt: selectedDate || now } : {}) },
        $setOnInsert: { clientDraftId, createdAt: now, ...(input.status === "scheduled" || input.status === "published" || selectedDate ? {} : { publishedAt: null }), deletedAt: null },
      },
      { upsert: true },
    );
  } else {
    await collection.insertOne({
      ...fields,
      createdAt: now,
      updatedAt: now,
      publishedAt: input.status === "scheduled" ? null : selectedDate || (input.status === "published" ? now : null),
      deletedAt: null,
    });
  }
  await goneCollection.deleteOne({ slug: input.slug, folder: input.folder });
  return input.slug;
}

export async function markBlogGone(slug: string, folder: BlogFolder | null = null, reason = "deleted") {
  const goneCollection = await goneBlogsCollection();
  await goneCollection.updateOne(
    { slug, folder },
    { $set: { slug, folder, deletedAt: new Date(), reason } },
    { upsert: true },
  );
}

export async function isBlogGoneInDb(slug: string, folder?: BlogFolder): Promise<boolean> {
  if (!blogConfigured()) return false;
  try {
    const collection = await blogsCollection();
    const goneCollection = await goneBlogsCollection();
    if (folder) {
      const active = await collection.findOne({ slug, folder, deletedAt: null }, { projection: { _id: 1 } });
      if (active) return false;
      const gone = await goneCollection.findOne({ slug, folder }, { projection: { _id: 1 } });
      return Boolean(gone);
    }
    const gone = await goneCollection.findOne({ slug }, { projection: { _id: 1 } });
    return Boolean(gone);
  } catch {
    return false;
  }
}

export async function blogDatabase() {
  await blogsCollection();
  return (await state.studioMongo!).db(process.env.MONGODB_DB || "sparklines_blog");
}
