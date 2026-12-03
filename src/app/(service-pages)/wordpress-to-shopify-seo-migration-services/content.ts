import type { SeoBuyingPage } from "@/data/services/seo-buying-types";

export const buyingPage: SeoBuyingPage = {
  slug: "wordpress-to-shopify-seo-migration-services",
  name: "Shopify Migration SEO",
  title: "WordPress to Shopify SEO Migration Services",
  description: "Scope WordPress to Shopify SEO migration services for URL mapping, staging checks and launch monitoring. WooCommerce and Magento moves can also be scoped.",
  heading: ["WordPress to Shopify", "SEO migration services"],
  intro: "Our WordPress to Shopify SEO migration services help you preserve the path from old articles, product pages and category links to the new store. We scope URL mapping, staging checks and launch verification around your catalogue and traffic. If you’re moving from WooCommerce or Magento, we also account for the source platform’s URL patterns.",
  sections: [
    {
      id: "source-platforms",
      title: "What we look for on the old platform",
      details: [
        { id: "wordpress-to-shopify", title: "WordPress to Shopify", body: "Inventory articles, landing pages and important downloads alongside any sales pages. Review custom permalink patterns and decide which content belongs in Shopify pages or blogs, which should stay elsewhere and which old links can be redirected to an equivalent resource." },
        { id: "woocommerce-to-shopify", title: "WooCommerce to Shopify", body: "Compare product, category and variation routes with the planned Shopify products and collections. Check whether old category trees and item options carry useful buying information that needs a new home. Record exceptions for retired products and legacy files linked from product descriptions." },
        { id: "magento-to-shopify", title: "Magento to Shopify", body: "Bring exports of existing URL rewrites, store views, category paths and product identifiers if available. Review which legacy paths customers and search engines use and how those map to products, collections and any configured Shopify markets. Agree who will supply the old platform data and validate any market-specific exceptions." },
      ],
    },
    {
      id: "launch-scope",
      title: "What happens before, during and after launch",
      style: "scope",
      details: [
        { title: "Build the map against real Shopify destinations", body: "We establish a baseline from the old store and check priority URLs against the planned catalogue and content. We identify legacy paths that need additional handling, including paths that Shopify reserves or routes that still resolve. Confirm who can implement each exception before the domain changes." },
        { title: "Check the storefront and the move", body: "Before go-live, sample products, collections, navigation and rendered content. During the release, test agreed redirects at the actual domain, check index signals and sitemap output, and review important shopping and analytics journeys with the release owner." },
        { title: "Monitor priority landing pages", body: "After the move, review agreed legacy routes and new landing pages for broken paths, search activity and store outcomes. Record unusual changes with merchandising, stock and measurement context. Agree when we will hand the monitoring back to your team." },
      ],
      source: { title: "Shopify’s URL redirect rules", url: "https://help.shopify.com/en/manual/online-store/menus-and-links/url-redirect" },
    },
    {
      id: "engagement",
      title: "Who needs to be involved?",
      paragraphs: [
        "Bring the old store owner, the Shopify developer and someone who can approve catalogue and content decisions. Send your planned launch window, exports or crawl data, analytics access where available, and a list of products or guides that drive valuable visits. We agree roles and select the page types that need direct checks.",
        "You receive a mapping and launch checklist for the agreed inventory, with exceptions and owners visible. Your team is responsible for store operations and product data transfer unless a separate scope assigns that work. Set a decision point for critical issues before the release.",
      ],
    },
    {
      id: "pricing",
      title: "What do WordPress to Shopify SEO migration services cost?",
      style: "pricing",
      paragraphs: [
        "The migration SEO project is quoted around the number of templates and legacy URL patterns, access to exports, the availability of comparable Shopify destinations, markets and languages, and post-launch observation. Let us know if the domain, product identifiers or analytics setup will change. Agree who owns imports, redirects outside Shopify and fixes identified during QA.",
        "Give your migration team a separate list of pages that assist a purchase even when they don’t sell anything directly. Buying guides, stockist pages and care instructions may need new destinations or fresh links to the products they support.",
      ],
    },
    {
      id: "example",
      title: "Illustrative example | Moving a store and its guides",
      style: "example",
      paragraphs: [
        "A WooCommerce store has guides that bring customers to a few popular products. Those products are moving to Shopify, while some categories will be merged. We would map existing guides and products to matching destinations, update links in the guides, and test whether readers can still reach the intended product after launch. Review the affected page groups to see how discovery and sales change.",
      ],
    },
  ],
  faqs: [
    ["Can every old address be redirected inside Shopify?", "Shopify has path and status constraints. We check important legacy URLs against the proposed setup and explain exceptions that your developer or hosting provider may need to handle."],
    ["Is monthly SEO part of the move?", "We agree a post-launch monitoring period as part of the project. If you need continuing content, collection or product SEO after handover, request a separate monthly scope."],
    ["How do you handle retired products or changed variants?", "Decide which replacement or range would satisfy someone following the old link. A page for an equivalent model may work when the products genuinely match. Record exceptions where a product or option has no successor so the team can maintain links and catalogue references without sending shoppers to unrelated pages."],
    ["What should we save before switching off the old platform?", "Keep relevant crawl results, URL rewrites, page templates or copies, and available landing-page reports. Make sure someone can explain the old product and category structure after go-live. Those records help the team investigate missing destinations or unexpected changes without depending on access to the old storefront."],
  ],
  related: ["website-migration-seo-consultant", "shopify-seo-services-pricing", "seo-recovery-after-website-migration"],
  inquiry: { label: "Discuss your Shopify move", prompt: "Send the old store URL, source platform and launch date. Tell us which products, collections or guides bring in valuable visits." },
};
