import type { SeoBuyingPage } from "@/data/services/seo-buying-types";

export const buyingPage: SeoBuyingPage = {
  slug: "monthly-seo-packages-for-small-business",
  name: "Monthly SEO for Small Businesses",
  title: "Monthly SEO Packages for Small Business",
  description: "Compare monthly SEO packages for small business. Get a quote that spells out the service pages, content writing, technical fixes and enquiry reporting included.",
  heading: ["Monthly SEO packages", "for small business"],
  intro: "Monthly SEO packages for small business should spell out who fixes the site, who writes the copy and what gets reviewed each month. We build the plan around the jobs you want more of. You’ll get agreed priorities for your service pages and technical fixes, plus a way to judge whether organic enquiries fit the work you actually take on.",
  sections: [
    {
      id: "monthly-seo-pricing",
      title: "What do monthly SEO packages for small business include?",
      style: "pricing",
      paragraphs: [
        "We quote recurring work after reviewing the site. An established firm with good service pages might need a small publishing and optimisation plan. A business with outdated pages, several priority services and an unreliable enquiry form can need more work at the start. Ask for the initial setup and recurring responsibilities to be shown separately so you can compare proposals fairly.",
        "Your quote reflects how many services and markets you want to grow, how much content needs writing or rewriting, and who will implement changes. A proposal that includes content writing should specify who supplies the facts, which pages will be drafted or revised, who approves them and who publishes. Ask which developer changes or tracking work require a separate estimate.",
        "To compare monthly proposals, ask each provider to show the first month’s work and a sample review. For a service business, that could mean one existing page to improve, the information needed from your team and the enquiry signal you’ll use to decide whether it worked.",
      ],
    },
    {
      id: "fit",
      title: "When to outsource SEO",
      paragraphs: [
        "Hire ongoing help when the opportunity needs repeated decisions. You may be adding services, updating a site that has grown piecemeal, or receiving calls for jobs your team cannot take. A monthly engagement gives your business a way to prioritise updates, finish them and check whether they help. It also gives someone responsibility for returning to work that depends on developer time or internal approvals.",
        "Before comparing retainers, decide which enquiry would be worth more of your team’s time. A small commercial contractor might prioritise planned maintenance agreements in a few districts. A training company might need conversations with corporate buyers. Those goals lead to different page briefs and ways of evaluating progress.",
      ],
    },
    {
      id: "monthly-deliverables",
      title: "What we can take on each month",
      style: "scope",
      details: [
        { title: "A backlog tied to your services", body: "We identify the pages and searches that matter to the business, look for obstacles to crawling or indexing and record tasks in priority order. Your team can see which improvements are scheduled, which have shipped and which need a decision, specialist input or developer time." },
        { title: "Page updates and content writing", body: "Where writing is in scope, we draft or revise service pages, comparisons and useful supporting material. We ask your team for genuine examples, practical requirements and details buyers often miss. The proposal spells out ownership of source material, fact checking, revisions and publishing." },
        { title: "Checks and enquiry reporting", body: "We review agreed technical and page changes after release and look at search visibility and enquiries for priority pages. With access to the right data and feedback from your team, we can judge whether those contacts match the services and locations you want to grow." },
      ],
    },
    {
      id: "engagement",
      title: "From kickoff to the next month’s priorities",
      paragraphs: [
        "Bring the site URL, your main services, target markets, and any Search Console or analytics access you can share. Tell us which requests you turn down, what makes a lead worthwhile and who owns the website. We establish a baseline with the data available and agree the first group of changes with a named person responsible for each.",
        "At the monthly review, look at what went live, what remains blocked and how relevant searches and enquiries are changing. Flag changes to your capacity, pricing or service area so the next set of work reflects what you can sell. Where enquiry volumes are low, page-level visibility and your team’s feedback give context while more evidence accumulates.",
      ],
    },
    {
      id: "example",
      title: "Illustrative example | A maintenance firm",
      style: "example",
      paragraphs: [
        "A maintenance company gets many domestic repair calls but wants annual contracts from property managers. The initial work could improve its commercial maintenance page, explain site requirements and service coverage, and route visitors to an enquiry that asks how many sites need support. Later work might answer procurement questions that come up in sales calls. Review the enquiries for contract fit as well as checking whether the commercial page is attracting relevant searches.",
      ],
    },
  ],
  faqs: [
    ["Does every monthly package include writing?", "Writing can be included in the agreed scope. If your team prefers to write, ask for briefs and editorial review. If we draft, agree the page types, approval turnaround and publishing responsibilities before starting."],
    ["Can you work with our existing developer?", "Yes. Agree who applies each type of change and how we can verify it. Include ownership and any separate development costs when comparing monthly SEO management quotes."],
    ["When should I expect useful feedback?", "Delivery can be reviewed as soon as agreed changes ship. Visibility and enquiry trends take longer to assess and depend on demand, competition and implementation. We agree a review window once the baseline is clear."],
  ],
  related: ["local-seo-packages-for-small-business", "technical-seo-audit-pricing", "ecommerce-seo-retainer-pricing"],
  inquiry: { label: "Get a monthly SEO proposal", prompt: "Send your site and the jobs you want more of. We’ll use that to discuss what to tackle first and what belongs in the monthly scope." },
};
