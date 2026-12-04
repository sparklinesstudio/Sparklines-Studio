import type { Metadata } from "next";
import { SpecialistSeoPage, type SpecialistSeoContent } from "@/components/studio/SpecialistSeoPage";

const content: SpecialistSeoContent = {
  slug: "saas-seo-agency-kolkata",
  title: "SaaS SEO Agency Kolkata",
  description: "SaaS SEO agency in Kolkata for use-case pages, integration search, product education and qualified demos. Scope technical SEO and content around your sales cycle.",
  eyebrow: "SPARKLINES STUDIO / SOFTWARE SEARCH",
  lead: "Help potential customers find the right use case, understand how your product works and arrive at a demo with the questions that matter.",
  problem: "A software buyer may search for a workflow, an integration, an alternative or an implementation detail. A homepage alone cannot answer all of those questions or show whether the product fits their team.",
  approach: "We map the product journeys that matter to revenue, from first discovery to comparison and demo. Product and sales teams help us verify capabilities, limitations and proof so each page gives buyers a reliable next step.",
  deliverables: [
    { title: "Use-case and integration map", body: "Prioritise searches around workflows, supported tools, buyer roles and product fit.", output: "A search-led page plan" },
    { title: "Evaluation content", body: "Create or improve use-case, comparison, integration and onboarding pages using verified product details.", output: "Briefs or page copy by scope" },
    { title: "Technical SEO and demo tracking", body: "Check crawlability, internal links, changing product URLs and the route from organic visit to demo.", output: "Fix priorities and reporting" },
  ],
  fit: ["Your SaaS product has clear use cases or integrations buyers research.", "Sales can identify what makes a demo request qualified.", "Your team can review product claims and share real examples."],
  price: "SaaS SEO costs depend on the number of use cases and integrations, product complexity, site condition and who handles copy, development and product review. A focused audit can establish priorities. Ongoing support can cover an agreed publishing and improvement schedule.",
  process: ["Choose the product lines, buyer roles and demo criteria.", "Review search demand and the current product journey.", "Build agreed pages and technical fixes with product approval.", "Compare relevant discovery with qualified demo feedback."],
  faqs: [
    ["What does a SaaS SEO agency work on?", "The scope can include technical SEO, use-case and integration pages, comparison content, internal linking and measurement of qualified demos. We prioritise the pages that help buyers evaluate your actual product."],
    ["How do you measure SaaS SEO?", "We look at relevant search visibility and landing pages, then use available analytics and CRM feedback to assess demo quality. Organic traffic alone cannot show whether the right accounts are progressing."],
    ["Can you write comparison pages?", "Yes, when there is a clear buyer need and verifiable product information. We review capability claims, limitations and positioning with your team before publishing."],
    ["How long until SEO brings demos?", "Audit and publishing milestones are agreed in the proposal. Discovery, conversion and sales outcomes depend on competition, site history, product fit and the length of your buying cycle."],
    ["Do you also handle AI search?", "AI search visibility can be reviewed alongside organic search where useful. Our AI SEO service explains how we sample assistant answers and the sources behind them."],
  ],
  links: [
    { href: "/b2b-seo-company-kolkata", label: "B2B SEO company Kolkata", body: "For broader B2B services, manufacturers and complex buying groups." },
    { href: "/ai-seo-agency-kolkata", label: "AI SEO", body: "Review how assistants answer your buyers’ product questions." },
    { href: "/saas-video-agency-kolkata", label: "SaaS video", body: "Explain workflows with product demos and onboarding films." },
    { href: "/website-migration-seo-consultant", label: "Website migration SEO", body: "Protect important product pages during a site move." },
  ],
};

export const metadata: Metadata = { title: content.title, description: content.description, alternates: { canonical: "/" + content.slug } };
export default function Page() { return <SpecialistSeoPage content={content} />; }
