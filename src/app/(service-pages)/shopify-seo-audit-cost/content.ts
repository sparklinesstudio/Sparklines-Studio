import type { SeoBuyingPage } from "@/data/services/seo-buying-types";

export const buyingPage: SeoBuyingPage = {
  slug: "shopify-seo-audit-cost",
  name: "Shopify SEO Audits",
  title: "Shopify SEO Audit Cost and Deliverables",
  description: "Find out what affects Shopify SEO audit cost. Get a one-time quote for collection, product, theme and indexing checks with a developer-ready handover.",
  heading: ["Shopify SEO audit cost", "and deliverables"],
  intro: "Shopify SEO audit cost depends on how many catalogue, theme and app patterns need testing. In a one-time audit, we examine priority collection and product pages, then give your team a list of what to fix first, the URLs affected and how to verify the changes.",
  sections: [
    {
      id: "shopify-audit-cost",
      title: "What affects Shopify SEO audit cost?",
      style: "pricing",
      paragraphs: [
        "We quote the audit as a one-time project. Cost depends on the catalogue and how many templates, apps, markets and URL patterns need review. A single-market store with a standard theme has fewer combinations to test than a heavily customised store with separate language or regional URLs.",
        "Your quote should distinguish a findings walkthrough from implementation or a later retest. If you plan a theme release soon, send the deadline and confirm whether we can review a preview or staging setup. We agree what evidence the audit needs and which pages will be sampled before starting.",
        "If the audit needs to inform a decision about replacing a theme or removing an app, tell us before we price it. We can scope a comparison of representative pages and record which behaviours each component controls.",
      ],
    },
    {
      id: "fit",
      title: "Who should commission the review?",
      paragraphs: [
        "The audit is for a store owner deciding where to invest, a marketer who needs evidence for a developer, or a team reviewing catalogue discovery after a theme or app change. Start with a few examples of the problem, such as a key collection that lacks impressions or product pages that resolve through several URL paths.",
        "If you are about to change platforms, ask about migration planning so we can review the legacy site and new destinations before release. If you already have a credible backlog and need recurring ownership of changes, the monthly engagement can be scoped around delivery.",
      ],
    },
    {
      id: "shopify-audit-scope",
      title: "What we inspect and hand over",
      style: "scope",
      details: [
        { title: "Discovery across the catalogue", body: "We compare menu, collection and product links against the Shopify-generated sitemap and available indexing data. We check whether important products or ranges have sensible paths from browse pages and review where tracking or conflicting signals obscure the diagnosis." },
        { title: "Theme and app output on representative URLs", body: "We inspect rendered page content, canonical URLs, metadata and structured data where applicable. If filters, variants or apps produce unexpected output, we record examples and describe what the pages should do after a fix." },
        { title: "A prioritised brief for developers and merchandisers", body: "The handover identifies the affected URL patterns, evidence, recommended action and an acceptance check. We distinguish changes that can be made through store content from changes that need theme, app or configuration work." },
      ],
      source: { title: "Shopify’s sitemap guidance", url: "https://help.shopify.com/en/manual/promoting-marketing/seo/find-site-map" },
    },
    {
      id: "engagement",
      title: "Kickoff, evidence review and delivery",
      paragraphs: [
        "Provide the store URL, planned changes, priority collections, and relevant analytics or Search Console access. Tell us which team owns the theme and whether recent app installations or theme edits changed search or conversion behaviour. We confirm the diagnostic questions and select representative page types.",
        "At delivery, we explain how to reproduce the highest-priority findings and review ownership. Agree how your team will track tasks and which URLs they should recheck after deployment. If the brief includes retesting, schedule it once the fixes are live or available in the agreed review environment.",
      ],
    },
    {
      id: "example",
      title: "Illustrative example | A theme change hides key links",
      style: "example",
      paragraphs: [
        "A new Shopify theme shows popular accessories in a carousel but gives shoppers few working links to those collections. We would inspect the actual links and rendered content across the home and product templates, compare discovery for affected and unaffected collections, and suggest a component change with a reproducible check for the developer.",
      ],
    },
  ],
  faqs: [
    ["Do you need full admin access?", "We start with public pages and use the least access the agreed checks require. Read-only reporting and specific collaborator permissions may be enough depending on the question."],
    ["Do you fix every issue in the audit fee?", "The base scope is diagnosis and handover. Implementation, coaching and follow-up can be priced once we know which work you want us to own."],
    ["Can I use the audit with another provider?", "Yes. The findings are written for the team responsible for implementing them and include examples and acceptance checks."],
    ["What if the theme and an app report different information?", "Share the affected URLs and what you expect shoppers to see. We compare the page’s rendered content and available markup with the intended store information. The handover identifies which component appears to generate each output and where a developer should verify the cause before changing it."],
    ["Can the audit distinguish template and catalogue problems?", "Yes. We compare priority products on shared templates, including examples that work as intended. An issue repeated across the sample may warrant a template change. A missing detail confined to several listings may be a catalogue task, which we route to the people who maintain product data."],
    ["How should we prepare for a follow-up?", "Keep a release record and note any additional app, theme or catalogue changes made between reviews. That helps us reproduce the original checks and explain what changed."],
  ],
  related: ["shopify-seo-services-pricing", "ecommerce-technical-seo-audit-services", "wordpress-to-shopify-seo-migration-services"],
  inquiry: { label: "Get a Shopify audit quote", prompt: "Send your store and one or two examples. Tell us if a recent app or theme change affected the pages." },
};
