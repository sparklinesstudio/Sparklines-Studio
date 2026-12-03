export const BLOG_THUMBNAIL_VARIANTS = 20;

// Assign before filtering or pagination so each group of 20 fallback covers differs.
export function assignBlogThumbnails<T extends { featuredImage?: string | null }>(posts: T[]) {
  let index = 0;
  return posts.map((post) => ({
    ...post,
    thumbnailVariant: post.featuredImage?.trim() ? undefined : index++ % BLOG_THUMBNAIL_VARIANTS,
  }));
}

export function blogThumbnail(post: { slug: string; title: string; featuredImage?: string | null; imageAlt?: string | null; thumbnailVariant?: number }) {
  const image = post.featuredImage?.trim();
  return image
    ? { src: image, alt: post.imageAlt || post.title, generated: false }
    : { src: `/blog-thumbnail/${encodeURIComponent(post.slug)}?v=3${post.thumbnailVariant === undefined ? "" : `&variant=${post.thumbnailVariant}`}`, alt: "", generated: true };
}
