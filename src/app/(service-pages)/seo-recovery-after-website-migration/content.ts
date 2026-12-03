import type { SeoBuyingPage } from "@/data/services/seo-buying-types";

export const buyingPage: SeoBuyingPage = {
  slug: "seo-recovery-after-website-migration",
  name: "Post-Migration SEO Recovery",
  title: "SEO Recovery After Website Migration or Redesign",
  description: "Get help with SEO recovery after website migration or redesign. Find out which redirects, content, indexing signals or tracking changes need attention.",
  heading: ["SEO recovery after", "website migration"],
  intro: "SEO recovery after website migration starts with three things: your go-live date, the old and new site addresses, and a few pages that lost traffic. We look for evidence of broken redirects, indexing changes, missing content or interrupted tracking. You get a prioritised repair plan your release team can use.",
  sections: [
    {
      id: "first-checks",
      title: "Send enough evidence to locate the drop",
      paragraphs: [
        "Bring the go-live date, time zone, affected pages and when the decline first appeared. Share Search Console and analytics access for both sites where available, plus any redirect file, release notes and crawl exports. Tell us which leads or sales fell and whether measurement, consent settings or form behaviour changed during the rebuild.",
        "If you have limited records, send old links, sitemaps, archived page copies or any landing-page report you can retrieve. We document which conclusions the evidence supports. A drop across all channels warrants different checks from an organic-only loss concentrated in one directory, language or template.",
      ],
    },
    {
      id: "recovery-audit",
      title: "What a post-redesign traffic drop audit covers",
      style: "scope",
      details: [
        { title: "Locate the pages and searches affected", body: "We compare equivalent periods and group landing pages by directory, template or commercial role. Search Console clicks and impressions can be read alongside analytics and enquiries to see whether the first visible change was in search exposure, site visits or the conversion journey." },
        { title: "Test for repeatable migration faults", body: "We sample old URLs and their new destinations, then test status codes, index directives, canonical signals, internal links and sitemap membership. We check whether pages lost the content, title, navigation links or forms customers used before the redesign." },
        { title: "Write and verify a repair plan", body: "You receive a list of affected pages and the evidence, recommended fix, owner and check for each priority. If implementation is included, we agree who can deploy changes and how we will retest priority URLs and conversion paths after the next release." },
      ],
    },
    {
      id: "engagement",
      title: "How we move from diagnosis to verification",
      paragraphs: [
        "We agree which URL groups matter for the first review and whether a critical fault needs immediate developer attention. For example, if an entire template still carries a staging index directive, verify the problem and route the correction before spending time investigating individual page rankings. We document the first checks and agree what can be repaired safely.",
        "After release, verify the technical behaviour immediately, then review what search and enquiry data show over the agreed period. Record additional site changes and use comparable dates for interpretation. Prioritise clear fixes where you can reproduce the fault and keep alternative hypotheses visible where there is incomplete evidence.",
      ],
    },
    {
      id: "recovery-pricing",
      title: "What does SEO recovery after website migration cost?",
      style: "pricing",
      paragraphs: [
        "A post-migration audit is a defined diagnostic project. The quote reflects how much pre-launch data is available, the number of affected domains and templates, and the urgency and depth of the investigation. If you need repairs and monitoring as well, ask for separate responsibilities and estimates so you can decide who will do the work.",
        "We can review a storefront after a move with an emphasis on the affected revenue-driving categories or collections. Bring orders or conversion data by landing page if available and flag stock, pricing or merchandising changes that could change the comparison.",
        "If Search Console clicks hold steady while analytics visits or form submissions drop, we start by testing measurement and the enquiry path. When impressions also fall in one directory, we trace what changed in that group’s redirects, links and page content.",
      ],
    },
    {
      id: "example",
      title: "Illustrative example | Leads down after a rebuild",
      style: "example",
      paragraphs: [
        "A service company’s strongest old pages now point to the same broad services page, and its call tracking script was replaced. We would check which enquiry routes still work, compare Search Console clicks for old and new landing pages and propose relevant targets where equivalent services still exist. The follow-up would distinguish restored redirects and measurement from changes in subsequent demand.",
      ],
    },
  ],
  faqs: [
    ["Can you tell on the first call what caused the drop?", "An initial discussion helps bound the investigation. Credible diagnosis needs URL samples, timelines and data. We flag gaps and explain what would confirm each likely cause."],
    ["How long does recovery take?", "Timings depend on confirmation of the cause, when changes can ship and when affected pages are processed again. We can verify fixes as implemented and review visibility with you at agreed checkpoints."],
    ["Do we need to revert the redesign?", "The decision belongs with your release owner. We isolate the affected routes and document what verification shows. If the issue is concentrated in a redirect rule, template, or tracking configuration, your team can compare correcting that component with a wider rollback and test the chosen path against the same priority URLs."],
    ["What if we have a Search Console manual action?", "Share whether there is a notice and which URLs it covers when you enquire. A manual action needs a different investigation and scope from post-migration QA."],
  ],
  related: ["website-migration-seo-consultant", "technical-seo-audit-pricing", "ecommerce-technical-seo-audit-services"],
  inquiry: { label: "Get a recovery assessment", prompt: "Send the old and new URLs, your release date and examples of pages that lost traffic or enquiries." },
};
