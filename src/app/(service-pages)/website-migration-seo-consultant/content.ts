import type { SeoBuyingPage } from "@/data/services/seo-buying-types";

export const buyingPage: SeoBuyingPage = {
  slug: "website-migration-seo-consultant",
  name: "Website Migration and Redesign SEO",
  title: "Website Migration SEO Consultant for Redesigns and Moves",
  description: "Hire a website migration SEO consultant to map URLs, review staging and verify your redesign or domain move. Get a quote based on your launch plan.",
  heading: ["Website migration", "SEO consultant"],
  intro: "Bring in a website migration SEO consultant before the new URL structure is locked. We identify the pages your enquiries depend on, map old URLs to suitable destinations, and agree what must pass on staging and at launch. Share your proposed go-live date so we can work out where your release team needs support.",
  sections: [
    {
      id: "before-launch",
      title: "Before launch | Protect the pages that matter",
      paragraphs: [
        "Start when the new information architecture can still change. We inventory old URLs using available crawl, sitemap, analytics and Search Console data. Then we identify pages, files and content that support discovery or conversions, agree which stay or move, and record where old URLs should resolve. Your team can use that map to test whether the new destination still meets the visitor’s need.",
        "On staging, we sample the templates that matter most. We check navigation, rendered content, canonical and indexing rules, metadata and enquiry paths. We agree which staging protections must be removed from the public site, which redirects need testing and who has authority to delay the release if a critical check fails.",
      ],
    },
    {
      id: "launch-and-monitor",
      title: "During the move and in the weeks after",
      style: "scope",
      details: [
        { title: "Verify the release", body: "The team with deployment access ships the changes. We check the live responses on agreed legacy URLs, follow them to the intended final pages and look for loops, unexpected chains or broken destinations. We also review index directives, sitemap contents, important navigation and conversions on the live site." },
        { title: "Watch the old and new URLs", body: "We review selected landing pages, crawl errors and Search Console trends alongside traffic and enquiry data. For an eligible domain move, we agree who handles Search Console actions on the verified properties. We record anomalies and route issues to named owners while both teams still have release context." },
        { title: "Hand over a record your team can use", body: "You receive the agreed URL map, QA evidence, unresolved issues and recommendations for follow-up. Define the monitoring window in the proposal, including who checks alerts after handover and what warrants a fresh investigation." },
      ],
      source: { title: "Google’s guidance for site moves with URL changes", url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" },
    },
    {
      id: "migration-mapping",
      title: "When you need part of the migration scope",
      paragraphs: [
        "Some teams have already designed and built the new site by the time they ask for help. First confirm whether you need someone to review a plan your team owns or to take responsibility for specific parts of the move. A separate migration audit can review a draft map and staging build. If you need delivery support, agree which launch activities your team can cover and where we need to be involved.",
      ],
      details: [
        { id: "redirect-mapping", title: "Website migration redirect mapping", body: "If your team needs a map to implement, agree which legacy URL sources to include and which proposed pages are ready. The map records old and new destinations, dispositions for removed URLs, validation status, and exceptions that need a business or engineering decision." },
        { id: "enterprise-migration", title: "Scoping a larger or phased migration", body: "Start by identifying the domain, template and language owners for each release wave. Agree which priority page groups require full coverage and which can be sampled. Name the teams that can test against production, resolve cross-domain redirect conflicts and decide whether the next phase can go ahead." },
      ],
    },
    {
      id: "migration-seo-pricing",
      title: "What does a website migration SEO consultant cost?",
      style: "pricing",
      paragraphs: [
        "A migration is a project quote. Cost depends on the number and variety of URLs, overlap between old and new content, CMS or domain changes, the quality of staging access and the monitoring period. A multilingual release or phased domain consolidation adds coordination and checks. Share the launch window and clarify who owns redirect deployment, analytics, content transfer and rollback decisions.",
        "Before committing to the move, ask who can change the destination if an important old page has no equivalent on staging. A named decision owner keeps the issue from surfacing for the first time during launch.",
      ],
    },
    {
      id: "example",
      title: "Illustrative example | A manufacturer’s redesign",
      style: "example",
      paragraphs: [
        "A manufacturer is moving product specifications from individual pages to a rebuilt catalogue. Before launch, we would compare old landing-page data with the new inventory, preserve useful specification content, and map legacy URLs to comparable product or category pages. During launch we would test priority routes and quote forms. Afterward we would check discovery, specification downloads and relevant sales enquiries on the moved page groups.",
      ],
    },
  ],
  faqs: [
    ["What if the CMS changes but our URLs stay the same?", "We still check page content, internal links, rendered output, analytics and index directives. A rebuild can change what search engines and customers see even when the address stays the same."],
    ["Can you guarantee stable traffic through launch?", "Traffic can fluctuate while pages are recrawled and assessed. Agree which problems we can prevent, who responds to unexpected losses and how long we will monitor the move."],
    ["What should we provide first?", "Send both domains if available, a launch date, staging access or mockups, analytics and Search Console access, and the names of the teams who can make and approve changes."],
    ["Can we redirect all retired pages to one place?", "Review the intent of the old URLs before choosing targets. If an equivalent page exists, map to it directly. For retired pages without a useful replacement, agree the most appropriate disposition and ensure the new navigation and sitemap reflect it."],
  ],
  related: ["seo-migration-audit-service", "seo-recovery-after-website-migration", "wordpress-to-shopify-seo-migration-services"],
  inquiry: { label: "Discuss your migration launch", prompt: "Send the current site, new platform or domain, and target launch date. A draft map or staging link helps if you have one." },
};
