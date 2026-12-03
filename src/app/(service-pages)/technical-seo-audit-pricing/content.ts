import type { StudioService } from "@/data/services/types";
import type { SeoBuyingPage } from "@/data/services/seo-buying-types";

export const service: StudioService = {
  slug: "technical-seo-audit-pricing",
  name: "Technical SEO",
  title: "Technical SEO Agency Kolkata",
  family: "SEO & AI search",
  description: "Technical SEO agency Kolkata for crawl and indexation diagnosis, canonical planning, redirects, performance priorities and migration quality assurance.",
  hero: [
    "Find the barrier.",
    "Fix what matters first."
  ],
  intro: "Kolkata websites need technical SEO that distinguishes a real discovery barrier from a low-value audit warning. We trace how important URLs are reached, rendered, indexed and linked, then turn the findings into work your developers can implement and verify.",
  insight: {
    title: "An audit needs a defensible order of work.",
    paragraphs: [
      "Hundreds of warnings are not a plan. We connect each finding to an affected page type, URL pattern and expected impact. That distinguishes an urgent access problem from optional housekeeping and gives your developer a concrete outcome to implement.",
      "Technical releases need regression checks. A fix for duplicated URLs can accidentally remove useful links or point a canonical at the wrong destination. We document intended behaviour and verify it after implementation, including mobile behaviour where relevant."
    ]
  },
  decisions: [
    {
      title: "What does the important URL communicate?",
      body: "Check status codes, indexing directives, canonical targets and rendered content. Compare the page’s intended role with what its server response and markup actually say."
    },
    {
      title: "Can search engines and people reach it?",
      body: "Review navigation, pagination, sitemaps and JavaScript dependencies. Expose pages that deserve discovery instead of trying to index every parameter combination."
    },
    {
      title: "How will a release be checked?",
      body: "Define checks for redirects, metadata, key templates, sitemap entries and enquiry routes. For migrations, keep an explicit old-to-new URL map."
    }
  ],
  deliverables: [
    {
      title: "Evidence-based issue register",
      body: "Affected URLs, reproduction steps, impact and recommended fixes."
    },
    {
      title: "Developer briefs",
      body: "Expected behaviour, acceptance checks and implementation dependencies."
    },
    {
      title: "Release and migration QA",
      body: "Agreed crawl, rendering and redirect checks before and after launch."
    }
  ],
  example: {
    title: "Protect useful destinations during a rebuild",
    brief: "An illustrative Kolkata business is moving to Next.js and changing its service URLs.",
    plan: "Map retained pages, consolidate genuine duplicates and verify redirects, canonicals and sitemap entries against the final route set.",
    measure: "Monitor important destination access, indexation and organic landing-page continuity after release."
  },
  faqs: [
    [
      "Do you implement the fixes?",
      "We can scope implementation or developer-ready recommendations. Access, ownership and release responsibility are agreed first."
    ],
    [
      "Can you audit a JavaScript site?",
      "Yes. We assess server output and rendered behaviour, including route handling, readable content and metadata."
    ],
    [
      "Does a high performance score guarantee ranking?",
      "No. Performance supports user experience, but a score alone does not establish relevance or content quality."
    ]
  ],
  related: [
    "website-development-agency-kolkata",
    "ecommerce-seo-retainer-pricing",
    "seo-agency-kolkata",
    "chatgpt-seo-agency-kolkata"
  ],
  reading: [
    "choose-website-framework-for-business",
    "how-to-do-keyword-research"
  ]
};

export const buyingPage: SeoBuyingPage = {
  slug: "technical-seo-audit-pricing",
  name: "Technical SEO Audits",
  title: "Technical SEO Audit Pricing and Deliverables",
  description: "Compare technical SEO audit pricing by site complexity and scope. Get a quote for diagnosis, developer-ready fixes and optional release verification.",
  heading: ["Technical SEO audit pricing", "and what you get"],
  intro: "Technical SEO audit pricing depends on the templates and issues we need to investigate. Tell us which pages are missing, duplicating or behaving unexpectedly. We’ll scope a review that gives your developers affected URLs, evidence, priorities and a test for each proposed fix.",
  sections: [
    {
      id: "technical-seo-audit-pricing",
      title: "What affects technical SEO audit pricing?",
      style: "pricing",
      paragraphs: [
        "A technical SEO audit is a defined project. We quote it around the URL inventory, number of distinct templates, access to data and depth of investigation. Checking an indexing pattern on a small brochure site takes different work from tracing rendering and canonical conflicts across a catalogue. Include all versions, subdomains and relevant environments when asking for a quote.",
        "Ask for diagnosis, implementation and release checks to be itemised. Your development team can take the backlog, or we can agree which fixes we can make and what needs a developer. Follow-up testing should have a clear boundary, including which pages and deployments are covered.",
        "A useful audit item gives your developer a reproducible example. For instance, if two templates disagree about a canonical URL, we record the affected patterns, show the intended destination and specify what to check after the next deployment.",
      ],
    },
    {
      id: "fit",
      title: "When a technical review is worth commissioning",
      paragraphs: [
        "Consider an audit when key landing pages disappear from Search Console, a section takes unusually long to surface, or a template release creates duplicate URLs. A crawl report alone may list thousands of warnings. We look for a pattern, test affected pages and explain why it matters for the URLs your business depends on.",
        "An investigative review can also be useful before a big development cycle. If your backlog already includes improving a menu, changing a page template or retiring a URL family, set technical acceptance criteria before work starts. That gives your team a clear way to test the intended behaviour before and after release.",
      ],
    },
    {
      id: "technical-scope",
      title: "The checks and handover you can scope",
      style: "scope",
      details: [
        { id: "indexing-troubleshooting", title: "Indexing and deindexing troubleshooting", body: "We compare affected and healthy URLs in Search Console, then check crawl paths, status codes, canonical signals, index directives and sitemap membership. The findings distinguish a reproducible site issue from cases where available evidence leaves the cause uncertain." },
        { id: "javascript-seo-audits", title: "JavaScript rendering checks", body: "We compare the response and rendered pages on key templates. Typical checks include whether navigation links, core page content and intended canonical signals are present when the page renders. Evidence includes representative URLs and reproduction steps for developers." },
        { id: "core-web-vitals", title: "Page performance and Core Web Vitals", body: "We use available field data and controlled diagnostic tests to flag slow or unstable template patterns. We review issues such as heavy media, layout shifts and expensive scripts, then agree who can implement and test the changes." },
        { id: "schema-markup", title: "Structured data implementation checks", body: "For agreed templates, we review whether markup describes the visible content and whether duplicate or invalid output needs correcting. We can scope implementation and validation with your team. Eligibility can be checked, while display is determined by the search engine." },
      ],
      source: { title: "Google’s JavaScript SEO troubleshooting guidance", url: "https://developers.google.com/search/docs/crawling-indexing/javascript/fix-search-javascript" },
    },
    {
      id: "technical-seo-implementation",
      title: "From technical consulting to implementation",
      paragraphs: [
        "Bring Search Console access, a short history of recent releases and a contact who understands the platform. We establish a baseline and confirm priorities against affected search landing pages. If you want a technical SEO consultant to advise your developers, ask for the review sessions and documentation to be scoped. We quote the agreed work without advertising a standard hourly rate.",
        "Every proposed fix should specify the affected page type, expected behaviour and a test. On an implementation project we verify what shipped, log anything blocked and agree a follow-up for signals that need time to update. You receive a record of decisions and open items.",
      ],
    },
    {
      id: "example",
      title: "Illustrative example | Missing location pages",
      style: "example",
      paragraphs: [
        "A new branch template appears in a sitemap but its key text and links only load after a user interaction. The audit compares its initial and rendered output with a healthy page, then gives developers testable acceptance criteria for visible information and links. Once the template is updated, we inspect representative branches and track subsequent indexing observations.",
      ],
    },
  ],
  faqs: [
    ["Can our team implement the findings?", "Yes. Ask for the reproducible evidence, priority order and acceptance checks. If you already have an audit, tell us which items are ready for implementation and where you want an additional review."],
    ["Can you give a second opinion on another SEO audit?", "Share the report, the claims you want reviewed and representative URLs. We can scope a focused review that states which findings we can reproduce, how they affect pages you rely on, and which recommendations have dependencies or need more evidence. This also works when two providers disagree about how to handle the same template."],
    ["What if organic traffic has fallen without a migration?", "Share the affected dates, technologies, pages and any recent demand or tracking changes. We can discuss a diagnostic scope that checks whether a technical cause is supported by the evidence before proposing repairs."],
    ["How will we know the work is complete?", "Agree whether completion means a delivered audit, verified fixes, or both. Search Console follow-up can be scoped separately for changes whose effects take time to observe."],
  ],
  related: ["website-migration-seo-consultant", "seo-recovery-after-website-migration", "ecommerce-technical-seo-audit-services"],
  inquiry: { label: "Get a technical audit quote", prompt: "Send your website and one or two affected URLs. Include any upcoming release and tell us who handles code changes." },
};
