import type { StudioService } from "@/data/services/types";
import type { ServiceDepth } from "@/data/services/depth-types";
import type { ServiceSalesCopy } from "@/data/services/sales-copy-types";

export const service: StudioService = {
  slug: "website-development-agency-kolkata",
  name: "Website Development",
  title: "Website Development Agency Kolkata",
  family: "Web & commerce",
  description: "Website development agency in Kolkata building responsive business websites, CMS platforms and custom web experiences with performance and usability in mind.",
  hero: [
    "Built around the job.",
    "Ready for the next chapter."
  ],
  intro: "Kolkata businesses commissioning website development need a clear content, functionality and maintenance brief before choosing the stack. We translate the user journeys into a build plan, then verify forms, routes and publishing workflows as carefully as the visual finish.",
  insight: {
    title: "Choose architecture after the requirements.",
    paragraphs: [
      "A brochure site, a catalogue and an authenticated product have different needs. We document editing ownership, integrations, enquiry handling and expected growth before recommending a framework or platform. A popular technology is not a substitute for a practical maintenance plan.",
      "A rebuild also changes search and conversion paths. Content inventory, existing URLs, redirect mapping and analytics requirements belong in the planning stage, not as an afterthought on launch day."
    ]
  },
  decisions: [
    {
      title: "What must the site enable?",
      body: "Map the important user actions and the team workflows behind them. Clarify integrations, roles and data requirements before implementation."
    },
    {
      title: "Who will keep it current?",
      body: "Agree content editing, deployment ownership and support expectations. Make recurring subscriptions and operational dependencies visible."
    },
    {
      title: "What counts as ready to launch?",
      body: "Test key routes, mobile use, forms, accessibility, metadata and redirects against an agreed acceptance checklist."
    }
  ],
  deliverables: [
    {
      title: "Business websites",
      body: "Service pages, project libraries and enquiry journeys built around your customers and sales process."
    },
    {
      title: "Custom development",
      body: "Responsive interfaces and integrations tailored to the functional requirements of your project."
    },
    {
      title: "CMS & content workflows",
      body: "Editable content models and practical publishing workflows so your team can keep the website current."
    },
    {
      title: "Performance & launch support",
      body: "Accessibility reviews, technical SEO foundations, analytics setup and a documented handover."
    }
  ],
  example: {
    title: "Rebuild without losing the useful enquiry path",
    brief: "An illustrative Kolkata service business needs a faster site and a manageable publishing system.",
    plan: "Map current pages, define the editing workflow, retain or redirect useful URLs and test the full enquiry journey on mobile.",
    measure: "Verify publishing reliability, usable performance and completed enquiry routes after launch."
  },
  faqs: [
    [
      "Which platform should our website use?",
      "We recommend a platform after reviewing your editing needs, features, budget and maintenance plans. The choice can include a custom framework or a content management system."
    ],
    [
      "Will we be able to update the website?",
      "If a CMS is in scope, we provide editable content areas and a handover so your team can manage routine updates."
    ],
    [
      "Is SEO included in development?",
      "We include agreed technical foundations such as metadata, semantic structure, responsive layouts and crawlable navigation. Ongoing SEO strategy and content can be scoped separately."
    ]
  ],
  related: [
    "web-design-agency-kolkata",
    "technical-seo-audit-pricing",
    "ecommerce-development-agency-kolkata",
    "seo-agency-kolkata"
  ],
  reading: [
    "choose-website-framework-for-business"
  ]
};

export const depth: ServiceDepth = {
goal:"Build a website that supports real customer tasks and a practical publishing workflow, with clear technical ownership and a dependable handover.",
question:"What should your website help people get done?",
guide:[
["Map tasks before templates","Start with the actions that matter: finding a service, checking suitability, viewing work or submitting a useful enquiry. Connect those actions with the content and pages needed to support them. This keeps development tied to the business instead of beginning with a collection of fashionable components that nobody has connected to a user’s reason for visiting."],
["Choose the stack around ownership","The right implementation depends on editing needs, integrations, expected complexity and the people maintaining the site. A custom build and a managed platform create different responsibilities. Discuss hosting, content access and support before committing. Technology should make the agreed workflow easier; it should not leave a non-technical team dependent on a developer for every routine wording or image change."],
["Define behaviour as well as appearance","A form needs validation, delivery and a clear success state. A content system needs draft handling, permissions and predictable URLs. Specify these behaviours with examples so design and development share the same expectation. Include failure paths: unavailable services, missing content and interrupted submissions deserve attention alongside the ideal journey shown in the visual design."],
["Make launch a tested transition","Review responsive layouts, important links, metadata, redirects and the paths through key forms. If an existing site is being replaced, preserve useful URLs or map them to appropriate destinations. A successful deployment is one part of launch; the business also needs access, documentation and a clear route for reporting issues after real customers start using the site."],
],
evidence:["Inspect a task map, working preview and release checklist. These provide tangible evidence of the build’s behaviour. A polished screenshot alone cannot establish whether a form delivers, content is editable or important old URLs still resolve.","Future case studies should describe the original problem, the implemented change and how it was tested. Performance or enquiry claims need a defined measurement period and comparable conditions rather than an isolated speed score or launch announcement."],
handover:"Document hosting, repository access, content editing, backups and the scope of ongoing support. Keep credentials in appropriate account systems and ensure the business knows who owns each service required to operate the finished website."
};

export const salesCopy: ServiceSalesCopy = {
  keyword: "Website Development Agency Kolkata",
  opening: "Our website development agency in Kolkata builds around the work your site needs to do, from enquiries and publishing to integrations. We agree the page types, owner responsibilities and launch checks so your team knows what it will receive and maintain.",
  brief: "Send your current site, essential features, launch date and the integrations or content you need to carry over.",
};
