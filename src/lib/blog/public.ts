import "server-only";
import { blogConfigured, blogDatabase, findBlog, listBlogs, listBlogSitemapEntries } from "./store";
import { DEFAULT_SUBCATEGORIES_BY_FOLDER, type BlogFolder } from "./taxonomy";
import type { BlogPost } from "./types";

export async function listPublicBlogs(folder?: BlogFolder) {
  return listBlogs(false, folder).catch(() => []);
}

export async function listPublicSubcategories(folder: BlogFolder, posts: BlogPost[] = []): Promise<string[]> {
  const defaults = DEFAULT_SUBCATEGORIES_BY_FOLDER[folder];
  const fromPosts = posts.flatMap((p) => p.categories);
  if (!blogConfigured()) {
    return [...new Set([...defaults, ...fromPosts])];
  }
  try {
    const db = await blogDatabase();
    const entries = await db
      .collection("blogTaxonomy")
      .find({ kind: "subcategory", folder })
      .toArray();
    return [...new Set([...defaults, ...entries.map((e) => String(e.name)), ...fromPosts])];
  } catch {
    return [...new Set([...defaults, ...fromPosts])];
  }
}

export async function findPublicBlog(slug: string, folder?: BlogFolder) {
  return findBlog(slug, false, folder);
}

export async function relatedPublicBlogs(post: BlogPost) {
  const posts = await listPublicBlogs();
  const candidates = posts.filter((item) => item.id !== post.id);
  const sameFolder = (item: BlogPost) => item.folder === post.folder;
  const sameTopic = (item: BlogPost) => item.categories.some((category) => post.categories.includes(category));
  return [
    ...candidates.filter((item) => sameFolder(item) && sameTopic(item)),
    ...candidates.filter((item) => sameFolder(item) && !sameTopic(item)),
    ...candidates.filter((item) => !sameFolder(item)),
  ].slice(0, 3);
}

export async function listPublicBlogSitemapEntries() {
  return listBlogSitemapEntries();
}
