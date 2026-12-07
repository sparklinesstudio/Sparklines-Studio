# Public media delivery and caching

Wedding originals are still stored in Cloudinary. `cachedMediaUrl` maps their versioned image, video and poster URLs to `/media/cloudinary/…`. A fixed-host external rewrite delivers the same files through the website's CDN; it does not resize, transcode, download files into Git or invoke a serverless media proxy. Cloudinary's successful upstream cache headers also apply to the CDN. The configuration requests long shared caching, with immutable versioned paths. Upstream headers may take precedence; verify the actual production `Cache-Control` and `x-vercel-cache` responses after deploying.

`next/image` throughout the rest of the site has a minimum cache TTL of 31 days. Existing optimization behavior stays intact. Wedding originals continue to use `unoptimized`; a photo delivered through the new path was checked against its manifest SHA-256 and matched exactly. Video byte ranges return 206 and preserve seeking/playback. CDN caches normally exclude range responses, so browser HTTP caching remains important for video.

`MediaCache` registers `public/media-cache-worker.js` site-wide. It intercepts only public image requests: Next Image, the media rewrite, and direct Cloudinary uploads. Direct Cloudinary image misses use the same CDN path. It does not cache HTML, APIs, admin-originated images, authentication requests or video ranges. No gallery-wide prefetch runs. Failed requests fall back to the normal browser fetch.

The cache is limited to 96 entries and an estimated 128 MB, with a 12 MB per-image limit; entries without a Content-Length use a conservative estimate. Versioned image entries live for up to a year, and unversioned entries for one day. Quota failures do not block loading. Changing an image means publishing a new versioned URL. The worker script itself is revalidated rather than permanently cached.

Caching reduces repeated Cloudinary downloads. It does not cap a Cloudinary account's usage: new uncached requests, video ranges and CDN eviction can still reach the origin. Check Cloudinary and Vercel usage after real traffic; the delivery layer shifts cache hits to the website CDN and repeat browser views to local storage.

References: [Vercel CDN cache rules](https://vercel.com/docs/caching/cdn-cache), [external rewrite caching](https://vercel.com/changelog/vercels-cdn-now-respects-cache-control-headers-from-external-origins-by-default).
