/** Same original bytes, through the site's CDN. Versioned URLs are immutable. */
export function cachedMediaUrl(source: string) {
  if (!source.startsWith("https://res.cloudinary.com/")) return source;
  const url = new URL(source);
  return `/media/cloudinary${url.pathname}${url.search}`;
}
