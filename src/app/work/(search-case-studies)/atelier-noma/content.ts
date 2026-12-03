import type { SearchCaseStudy } from "@/data/searchCaseStudyTypes";

export const project: SearchCaseStudy = {
  slug: "atelier-noma",
  client: "Atelier Noma",
  industry: "Ecommerce",
  location: "Brooklyn, New York",
  title: "Protecting search traffic through a storefront migration",
  summary: "The retailer needed to move from Magento to Shopify Hydrogen before peak season, with thousands of indexed URLs and years of backlinks to account for.",
  approach: "The campaign team recorded the pre-launch site, tested redirects and canonicals in staging and monitored crawl and ranking changes after the switch.",
  result: "The project report recorded no net traffic loss during the migration and a 28% increase in organic revenue in the six months after launch compared with the previous six.",
  duration: "4-month migration",
  discipline: "Ecommerce migration",
  visual: "storefront",
  tags: ["SEO migrations", "Technical SEO", "Analytics"],
  metrics: [["0%", "Net traffic loss during migration"], ["3.4s → 2.0s", "Product-page Largest Contentful Paint"], ["+28%", "Organic revenue over the following six months"]],
  steps: [
    ["Record what the old store depends on", "Use a pre-launch crawl and search data to identify indexed pages, backlink destinations and valuable product and category URLs. Build the migration plan around that baseline."],
    ["Test replacements before switching domains or routing", "Map approximately 8,400 URLs. Check redirect status, canonical destinations and rendered content in staging, with particular attention to filters and category variants."],
    ["Speed up important shopping pages", "Use newer image formats, defer images below the fold and cache assets closer to shoppers. The campaign team measured how quickly the main content appeared on product pages."],
    ["Watch the new store after the switch", "Compare crawls and rankings daily for 60 days. The campaign team identified two regressions in filtered navigation and said both were fixed within a day."],
  ],
  measurement: "Traffic was measured over the migration window. The product-page timing improved by roughly 41% according to the detailed case, and the reported revenue change compares the six months after launch with the previous six.",
  application: "Before a Kolkata retailer rebuilds its storefront, list the category and product pages that drive organic sales. Verify their redirects and measure those pages through launch.",
  service: "ecommerce-seo-retainer-pricing",
};
