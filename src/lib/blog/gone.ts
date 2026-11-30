import { NextResponse } from "next/server";

export const LEGACY_GONE_BLOG_SLUGS: ReadonlySet<string> = new Set([
  // Deleted MongoDB articles
  "what-is-local-search-engine-marketing",
  "nap-consistency-local-seo",
  "rank-service-area-business",
  "directory-submissions-local-seo",
  "local-seo-for-small-businesses",
  "brand-authenticity-strategy",
  "choose-website-framework-for-business",
  "b2b-saas-marketing-funnel",
  "user-intent-optimization-ai-search-engines",
  "how-to-do-keyword-research",
  "restaurant-reel-shot-list",
  "jewellery-video-lighting",
  "interior-walkthrough-video",
  "corporate-event-highlight-video",
  "customer-testimonial-video-questions",
  "vertical-and-horizontal-video-shoot",
  "factory-video-shoot-plan",
  "saree-product-video",
  "office-interview-audio",
  "small-business-video-production-brief",
  // Deleted static research articles
  "can-you-block-ai-training-and-still-appear-in-chatgpt",
  "how-to-help-chatgpt-find-your-business",
  "why-gemini-answers-differ-from-google-search",
  "can-ai-help-you-plan-website-redirects",
  "google-ads-or-instagram-ads-for-small-business",
  "how-to-make-a-good-software-demo-video",
  "what-to-test-before-launching-an-online-store",
  "what-should-a-website-contact-form-ask-for",
  "should-you-film-vertically-or-horizontally",
  "what-to-ask-before-hiring-a-video-production-company",
  "how-long-should-a-product-video-be",
  "what-should-a-property-video-show",
  "what-files-should-a-logo-designer-give-you",
  "how-much-does-small-business-seo-cost",
  "how-to-get-more-calls-from-google-maps",
  "how-to-redesign-your-website-without-losing-seo",
  "shopify-seo-audit-or-monthly-seo",
  "why-products-are-not-showing-on-google",
  "why-search-traffic-dropped-after-redesign",
  "what-to-ask-before-hiring-an-seo-agency",
  // Legacy research redirect slugs
  "seo-pricing-page-audit",
  "local-seo-branch-information-audit",
  "website-migration-handoff-audit",
  "shopify-audit-or-monthly-seo",
  "ecommerce-crawl-sample",
  "traffic-drop-triage-audit",
  "search-case-study-evidence-audit",
  "chatgpt-and-claude-crawler-comparison",
  "ai-search-source-log",
  "gemini-and-google-ai-search-measurement",
  "ai-redirect-map-review",
  "video-gallery-aspect-ratio-audit",
  "video-library-card-versus-file",
  "video-runtime-metadata-audit",
  "property-video-reference-audit",
  "house-of-kolam-identity-board-audit",
  "paid-media-brief-audit",
  "saas-demo-path-audit",
  "ecommerce-launch-acceptance-audit",
  "landing-page-enquiry-form-audit",
]);

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (ch) => {
    switch (ch) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      default:
        return "&#39;";
    }
  });
}

export function goneHtmlResponse(slug?: string) {
  const safeSlug = slug ? escapeHtml(slug) : "";
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex, nofollow" />
  <title>410 Gone | Sparklines Studio</title>
  <style>
    body { margin: 0; font-family: Arial, Helvetica, sans-serif; background: #f3f3ef; color: #111; display: grid; place-items: center; min-height: 100vh; padding: 24px; }
    main { max-width: 560px; background: #fff; border: 1px solid #d9dbd5; padding: 40px 32px; }
    .code { font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #f45c2a; font-weight: 700; margin: 0 0 12px; }
    h1 { margin: 0 0 14px; font-size: 28px; line-height: 1.2; }
    p { margin: 0 0 24px; color: #555b64; line-height: 1.6; font-size: 15px; }
    a { display: inline-block; background: #2055e8; color: #fff; text-decoration: none; padding: 12px 20px; font-size: 14px; font-weight: 600; }
  </style>
</head>
<body>
  <main>
    <p class="code">HTTP 410 — Gone</p>
    <h1>This article has been permanently removed.</h1>
    <p>${safeSlug ? `The page “${safeSlug}” is no longer available.` : "This page is no longer available."} Explore our latest articles under Video Marketing, SEO, and Paid Ads.</p>
    <a href="/blog">Visit Sparklines Studio Blog</a>
  </main>
</body>
</html>`;

  return new NextResponse(html, {
    status: 410,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
