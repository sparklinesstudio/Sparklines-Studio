import type { BlogFolder } from "./taxonomy";

export type BlogStatus = "draft" | "published" | "scheduled";
export interface BlogPost {
  id: string;
  slug: string;
  folder: BlogFolder;
  title: string;
  contentHtml: string;
  metaTitle: string;
  metaDescription: string;
  featuredImage: string;
  imageAlt: string;
  authorName: string;
  authorBio: string;
  authorImage?: string;
  categories: string[];
  status: BlogStatus;
  scheduledAt: string | null;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  thumbnailVariant?: number;
}
export type BlogInput = Omit<BlogPost, "id" | "createdAt" | "updatedAt" | "publishedAt" | "deletedAt" | "thumbnailVariant"> & { publishedAt?: string | null };
