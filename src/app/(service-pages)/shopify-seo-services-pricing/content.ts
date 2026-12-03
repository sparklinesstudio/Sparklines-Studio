import type { SeoBuyingPage } from "@/data/services/seo-buying-types";

export const buyingPage: SeoBuyingPage = {
  slug: "shopify-seo-services-pricing",
  name: "Shopify SEO Services",
  title: "Shopify SEO Services Pricing and Monthly Scope",
  description: "Compare Shopify SEO services pricing for collection updates, product copy, release checks and ongoing reporting. Get a monthly quote for your store.",
  heading: ["Shopify SEO services pricing", "and monthly scope"],
  intro: "Shopify SEO services pricing depends on the collections, products and theme changes you want us to handle each month. We help you improve priority buying pages and verify that new ranges, apps and releases keep those pages easy to find. Your proposal specifies what we can change in Shopify and what your developer owns.",
  sections: [
    {
      id: "monthly-shopify-pricing",
      title: "What drives Shopify SEO services pricing?",
      style: "pricing",
      paragraphs: [
        "Shopify SEO is quoted for your store. The main factors are how often the catalogue changes, how many collections and products need work, the complexity of your theme and apps, and the number of markets involved. A small range with one merchandiser needs a different plan from a store bringing out many products each season.",
        "Compare proposals by asking which activities happen each month, how many priority pages the team can work on, and who owns theme implementation. Agree which content is written, which updates are made in Shopify and which development or app changes need a separate estimate. For a defined diagnosis and handover, request a Shopify SEO audit.",
        "Ask for one example month in the proposal. If a new collection is going live, that month might include a navigation review, briefs for priority products and a post-release check on the collection’s links and search signals.",
      ],
    },
    {
      id: "fit",
      title: "When it makes sense to hire ongoing help",
      paragraphs: [
        "A recurring engagement helps when releases regularly affect discovery. Merchandising may set up a new collection without adding a route from the menu, or an app may change how filters and variants appear. We help prioritise fixes and page improvements in the context of stock and the products you need to sell.",
        "The engagement also fits a team that needs editorial support prompted by actual buyer questions. Your product specialists supply accurate details about sizing, fit or compatibility. We can turn those details into briefs or agreed page updates, then coordinate with the team maintaining the catalogue.",
      ],
    },
    {
      id: "shopify-monthly-scope",
      title: "What we can handle each month",
      style: "scope",
      details: [
        { title: "Collection and navigation work", body: "We match collections to useful search and shopping needs, then review menu links, category descriptions and links between related ranges. We agree which changes to make in Shopify and which require theme work from your developer." },
        { id: "shopify-product-page-seo", title: "Shopify product page SEO", body: "We review priority products for useful titles, descriptions, specifications, internal links and variant behaviour. Scope can include a brief or writing for selected products, with your team confirming product facts. If the same issue affects many products, we check whether it belongs in the template." },
        { title: "Release checks and review", body: "We sample agreed pages after key theme or app updates, check that important information and links appear as expected, and compare landing-page trends with orders where measurement is available. A short backlog documents next steps and anything waiting on your team." },
      ],
    },
    {
      id: "engagement",
      title: "How we work in your store",
      paragraphs: [
        "Bring your store URL, merchandising priorities, recent release history and access to Search Console and analytics if available. Before requesting store access, agree the changes we’ll make and the permissions needed. For updates that touch the theme, work with the developer on review and deployment.",
        "We set a baseline for selected categories and products. Each month, check what shipped, where discovery or orders changed and what else happened in the catalogue. If availability or a promotion changed, account for those factors when interpreting a page’s performance and choosing what to do next.",
      ],
    },
    {
      id: "example",
      title: "Illustrative example | Seasonal collections",
      style: "example",
      paragraphs: [
        "A clothing brand releases collections every season but repeats general copy across similar products. We would agree which evergreen collections should be maintained, review how seasonal pages are linked and update selected product pages with useful sizing and fabric details. Reviews would compare relevant searches and orders on those pages with stock and promotion context.",
      ],
    },
  ],
  faqs: [
    ["Can you work with our Shopify developer?", "Yes. Agree who owns theme and app changes, and which checks need to pass before launch. We can work on agreed content and review representative pages after a release."],
    ["Can we start with just a few product pages?", "Share the products and why they matter. We can scope a focused brief or a set of product page improvements and identify template decisions that affect the wider range."],
    ["Can you work across more than one market?", "Tell us how languages, domains and markets are configured. The scope depends on your setup and which versions need review, content or release checks."],
    ["How do we plan work around a sale or catalogue launch?", "Share your release calendar at kickoff and flag periods when the theme is frozen. We can prioritise briefs and content approvals before a promotion, schedule template changes for a suitable window, and review comparable periods before attributing order changes to SEO."],
    ["Who owns the content and the changes to our store?", "Agree where drafts, approvals and decisions are stored and which collaborator roles are needed. Your team keeps control over who can publish and retains a record of what was changed for each collection or product group."],
  ],
  related: ["shopify-seo-audit-cost", "wordpress-to-shopify-seo-migration-services", "ecommerce-seo-retainer-pricing"],
  inquiry: { label: "Get a monthly Shopify proposal", prompt: "Send your store and the collections you want to grow. Tell us whether you need product copy, theme review or ongoing optimisation." },
};
