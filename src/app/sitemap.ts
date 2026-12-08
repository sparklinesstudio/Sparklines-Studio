import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/structuredData";
import { studioServices } from "@/data/services/catalog";
import { seoBuyingPages } from "@/data/services/seo-buying-pages";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { searchCaseHref, searchCaseStudies } from "@/data/searchCaseStudies";
import { listPublicBlogSitemapEntries } from "@/lib/blog/public";
import { BLOG_FOLDERS } from "@/lib/blog/taxonomy";
import { weddingCelebrations, weddingGallery, weddingHome, weddingHref, weddingPhotography, weddingVideography } from "@/data/weddings";

// Always read MongoDB at request time: publish, unpublish, trash and scheduling
// are reflected without a deployment or a manually edited URL list.
export const dynamic = "force-dynamic";
export const revalidate = 0;

// Canonical, indexable pages only: omit route aliases, form confirmations and admin pages.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "/",
    "/services",
    "/work",
    "/blog",
    ...BLOG_FOLDERS.map((folder) => `/blog/${folder.slug}`),
    "/video-gallery",
    "/boutique-video-production-company-kolkata",
    "/best-marketing-company-for-boutiques",
    "/contact",
    "/about",
    weddingHome,
    weddingPhotography,
    weddingVideography,
    weddingGallery,
    ...weddingCelebrations.map(weddingHref),
    "/b2b-seo-company-kolkata",
    "/saas-seo-agency-kolkata",
    "/privacy-policy",
    "/terms-and-conditions",
    "/refund-policy",
    ...studioServices.map((service) => "/" + service.slug),
    ...seoBuyingPages.map((page) => "/" + page.slug),
    ...PORTFOLIO_DATA.map((p) => p.customHref || "/work/" + p.id),
    ...Object.values(searchCaseStudies).map(searchCaseHref),
  ];

  const staticEntries: MetadataRoute.Sitemap = [
    ...new Set(staticRoutes.map((route) => route.split(/[?#]/)[0])),
  ].map((route) => ({
    url: absoluteUrl(route),
    changeFrequency:
      route === "/blog" || route.startsWith("/blog/") ? ("weekly" as const) : ("monthly" as const),
    priority:
      route === "/"
        ? 1
        : route.includes("agency-kolkata") || route === "/services"
          ? 0.9
          : route === "/blog" || route.startsWith("/blog/")
            ? 0.85
            : 0.7,
  }));

  // Let an unavailable database return an error rather than a successful sitemap
  // that incorrectly drops every article from the indexable URL list.
  const posts = await listPublicBlogSitemapEntries();
  const blogEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: absoluteUrl(`/blog/${post.folder}/${post.slug}`),
    lastModified: post.lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));
  return [...staticEntries, ...blogEntries];
}
