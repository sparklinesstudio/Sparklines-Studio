export const BLOG_FOLDERS = [
  {
    slug: "video-marketing",
    label: "Video Marketing",
    title: "Video Marketing Blog",
    description:
      "Guides, tips, production workflows, and case studies on brand films, commercial shoots, reels, and video marketing.",
  },
  {
    slug: "seo",
    label: "SEO",
    title: "SEO Blog",
    description:
      "Tools, guides, tips, algorithm updates, industry news, and case studies on technical SEO, local search, and AI discovery.",
  },
  {
    slug: "paid-ads",
    label: "Paid Ads",
    title: "Paid Ads Blog",
    description:
      "Guides, tips, ad creative playbooks, tools, updates, and case studies on Google Ads, Meta Ads, and performance marketing.",
  },
] as const;

export type BlogFolder = (typeof BLOG_FOLDERS)[number]["slug"];

export const DEFAULT_BLOG_FOLDER: BlogFolder = "seo";

export const DEFAULT_SUBCATEGORIES_BY_FOLDER: Record<BlogFolder, readonly string[]> = {
  "video-marketing": [
    "Guides",
    "Tips",
    "Tools",
    "Case Studies",
    "Updates",
    "News",
    "Production",
    "Reels & Short-Form",
    "Strategy",
    "Lighting & Gear",
  ],
  seo: [
    "Tools",
    "Guides",
    "Tips",
    "Updates",
    "News",
    "Case Studies",
    "Technical SEO",
    "Local SEO",
    "AI Search",
    "Content Strategy",
  ],
  "paid-ads": [
    "Guides",
    "Tips",
    "Tools",
    "Case Studies",
    "Updates",
    "News",
    "Google Ads",
    "Meta Ads",
    "Ad Creative",
    "Conversion Optimization",
  ],
};

const folderMap = new Map(BLOG_FOLDERS.map((folder) => [folder.slug, folder]));

export function isBlogFolder(value: unknown): value is BlogFolder {
  return typeof value === "string" && folderMap.has(value as BlogFolder);
}

export function getBlogFolderMeta(folder: BlogFolder) {
  return folderMap.get(folder) ?? BLOG_FOLDERS[1];
}

export function normalizeBlogFolder(value: unknown): BlogFolder {
  return isBlogFolder(value) ? value : DEFAULT_BLOG_FOLDER;
}

export function blogPostPath(post: { folder?: unknown; slug: string }) {
  return `/blog/${normalizeBlogFolder(post.folder)}/${post.slug}`;
}
