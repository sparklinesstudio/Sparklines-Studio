import type { Metadata } from "next";
import { SpecialistSeoPage, type SpecialistSeoContent } from "@/components/studio/SpecialistSeoPage";

const content: SpecialistSeoContent = {
  slug: "b2b-seo-company-kolkata",
  title: "B2B SEO Company Kolkata",
  description: "B2B SEO company in Kolkata for manufacturers, IT providers and professional services. Build solution pages, technical content and measurable qualified enquiries.",
  eyebrow: "SPARKLINES STUDIO / B2B SEARCH",
  lead: "Reach businesses researching a supplier before they contact sales. We connect your services, technical proof and buyer questions so the right companies can find and evaluate you.",
  problem: "B2B buyers search for capabilities, specifications, delivery locations and evidence. One visitor may need a solution overview while a colleague needs implementation detail. Generic traffic rarely answers both.",
  approach: "We start with the services you want to sell and the enquiries your sales team would accept. Then we review search demand, your current pages and the questions buyers ask at each step. Your subject experts check the details before anything goes live.",
  deliverables: [
    { title: "Search and buyer research", body: "Map commercial searches to the problems, industries and buying roles relevant to your offer.", output: "A prioritised opportunity map" },
    { title: "Service and solution pages", body: "Explain fit, scope, requirements, evidence and the next step for each important service.", output: "Page briefs and agreed copy" },
    { title: "Technical SEO and measurement", body: "Review crawl access, indexing, internal links and the path from landing page to qualified enquiry.", output: "Fix list and reporting plan" },
  ],
  fit: ["Your buyers compare suppliers online before asking for a quotation.", "A qualified lead has enough value to justify sustained content and site improvements.", "Your team can share product facts, project evidence and sales objections."],
  price: "B2B SEO pricing depends on the number of services and markets, the condition of the website and how much research, writing or implementation you need. We can scope a focused audit or ongoing work. Your proposal states the deliverables, owners, fee and review schedule.",
  process: ["Agree which services and buyer roles matter.", "Audit the site and map priority search questions.", "Improve the agreed pages and technical issues with expert review.", "Review relevant visibility and qualified enquiries with sales."],
  faqs: [
    ["How is B2B SEO different from local SEO?", "B2B SEO maps longer purchase decisions and multiple buyer roles to service, solution and proof pages. Local SEO focuses more on geographic discovery and accurate business information. A Kolkata B2B company may need both."],
    ["Do you work with manufacturers and professional services?", "Yes. We tailor the scope to the actual buying process, whether that means specifications and application pages for a manufacturer or expertise and case evidence for a professional service."],
    ["Will you guarantee leads or rankings?", "No agency controls search results or a buyer’s decision. We agree on the work, record a baseline and review relevant visits and qualified enquiries where data is available."],
    ["How long does B2B SEO take?", "The audit and first page changes can be scheduled once we review the site. Search visibility and pipeline take longer and depend on publishing speed, competition and the sales cycle. We agree milestones in the proposal."],
    ["Can our team write the content?", "Yes. We can provide research, page briefs and editing while your experts write, or develop drafts for their review. Ownership is agreed before work starts."],
  ],
  links: [
    { href: "/seo-agency-kolkata", label: "SEO agency Kolkata", body: "Explore the wider SEO approach and investment considerations." },
    { href: "/saas-seo-agency-kolkata", label: "SaaS SEO agency Kolkata", body: "For subscription software, demo journeys and product evaluation." },
    { href: "/linkedin-ads-agency-kolkata", label: "LinkedIn Ads", body: "Support a separate paid campaign for selected B2B audiences." },
    { href: "/technical-seo-audit-pricing", label: "Technical SEO audit", body: "Find crawl, indexing and site structure issues." },
  ],
};

export const metadata: Metadata = { title: content.title, description: content.description, alternates: { canonical: "/" + content.slug } };
export default function Page() { return <SpecialistSeoPage content={content} />; }
