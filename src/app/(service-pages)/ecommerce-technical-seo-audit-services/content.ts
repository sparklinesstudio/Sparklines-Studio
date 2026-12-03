import type { SeoBuyingPage } from "@/data/services/seo-buying-types";

export const buyingPage: SeoBuyingPage = {
  slug: "ecommerce-technical-seo-audit-services",
  name: "Ecommerce Technical SEO Audits",
  title: "Ecommerce Technical SEO Audit Services",
  description: "Get a quote for ecommerce technical SEO audit services. Review catalogue links, filters, variants and indexing, then get a prioritised backlog for developers.",
  heading: ["Ecommerce technical SEO", "audit services"],
  intro: "Our ecommerce technical SEO audit services are for stores where valuable products or categories are hard to find, or filters and variants create competing URLs. We trace those patterns across representative templates and give your developers a prioritised backlog with example URLs and release checks.",
  sections: [
    {
      id: "fit",
      title: "When a store needs technical diagnosis",
      paragraphs: [
        "A crawl may show many duplicate URLs because filters, sorting, pagination or variants create new routes. Those routes can serve useful shopper needs. We investigate which ones have a clear search role, which are linked repeatedly, and whether the signals on related pages point to the intended destinations.",
        "The audit makes sense if a release changed the templates, if key categories lack discoverable links, or if a stock rule removes products and disrupts the pages that link to them. A sample of affected and healthy pages often gives the development team a clearer starting point than a list of every reported warning.",
      ],
    },
    {
      id: "catalogue-audit-scope",
      title: "What the audit examines and delivers",
      style: "scope",
      details: [
        { title: "Catalogue and crawl inventory", body: "We compare reachable categories, products and generated URLs with XML sitemaps and available indexing data. The audit names patterns that affect discoverability and highlights priority pages with weak internal links or conflicting signals." },
        { title: "Variant and filter behaviour", body: "We sample important category and product templates for index directives, canonicals, status codes and rendered links. Findings explain the expected behaviour for a main product, distinct variants, pagination or filtered views based on how the store works." },
        { title: "Developer handover", body: "You receive a prioritised backlog with evidence, example URLs, estimated impact by page group and checks for the next release. Merchandising decisions that are needed before a technical change can proceed are documented separately from the implementation task." },
      ],
    },
    {
      id: "woocommerce-seo-audit",
      title: "Auditing WooCommerce stores",
      paragraphs: [
        "For WooCommerce, share the theme and relevant SEO, filtering and multilingual plugins. We scope checks around how WordPress and the store create product and category archives, sort or filter links, and variant URLs. Where multiple components output search signals, we sample the live result and identify which part of the stack needs attention. Confirm with your developer whether proposed changes can be tested on staging.",
      ],
    },
    {
      id: "engagement",
      title: "How the audit moves from evidence to delivery",
      paragraphs: [
        "Start with the store URL, Search Console access and a current view of the catalogue. Share which categories contribute most to sales, what releases occurred recently and whether stock or regional rules affected important pages. We jointly choose the templates, markets and URL patterns to review before the work begins.",
        "At handover, walk through the issues in the order your team can act on them. Identify who can change templates, apps or platform settings, and record the conditions that should pass before deployment. If implementation or retesting is commissioned, scope it against the findings and choose representative URLs for verification.",
      ],
    },
    {
      id: "pricing",
      title: "How we quote ecommerce technical SEO audit services",
      style: "pricing",
      paragraphs: [
        "This is a one-time audit. Pricing depends on catalogue complexity, the number of templates and markets, filters or variants, and whether you need support interpreting incomplete data or testing staging. Large catalogues can sometimes be reviewed through representative URL patterns. Agree the depth of sampling, handover format and any follow-up review before kickoff.",
        "Before work starts, name a group of products your team considers commercially important and a few that surface properly today. Comparing both gives developers a reference for separating a repeatable template problem from an isolated merchandising decision.",
      ],
    },
    {
      id: "example",
      title: "Illustrative example | Filters overwhelm useful categories",
      style: "example",
      paragraphs: [
        "A furniture retailer has many filter routes indexed but its main office chair pages are hard to reach. We would map how menu links, pagination and filters lead to those URLs, check canonical behaviour and identify which curated collections deserve stronger links. The handover would include a check for the expected rendered navigation and treatment of filtered pages after release.",
      ],
    },
  ],
  faqs: [
    ["Is a product content rewrite part of the audit?", "The audit can flag missing or duplicated product information where it affects discovery. Writing copy and updating listings can be scoped separately if those are priorities."],
    ["Will you audit every product individually?", "We agree which high-value URLs need individual attention and which can be reviewed through shared rules. For example, if one template renders thousands of similar variants, a carefully chosen sample can reveal the pattern. Specific products with strategically important traffic or conversion should still be tested on their own."],
    ["Can the audit account for temporary promotions?", "Yes. Share dates and examples for promotions, regional store changes and stock events. We can then distinguish an intended temporary change from a sitewide template issue, and give the team criteria for how priority pages should behave between campaigns."],
    ["Is this useful if we already use an SEO plugin?", "Yes. Include the plugin and relevant settings in your brief. We check the actual behaviour of key pages and identify where the theme, store or plugin affects it."],
    ["How is this different from ongoing ecommerce SEO?", "The audit ends with a documented diagnosis and handover. A recurring engagement can take responsibility for improvements and review how new products or releases change priorities."],
  ],
  related: ["shopify-seo-audit-cost", "ecommerce-seo-retainer-pricing", "technical-seo-audit-pricing"],
  inquiry: { label: "Get an ecommerce technical audit quote", prompt: "Send your store, platform and an example of the catalogue problem. Mention any upcoming theme or catalogue release." },
};
