import { project as indigo } from "@/app/work/(search-case-studies)/indigo-productions/content";
import { project as allIsland } from "@/app/work/(search-case-studies)/all-island-home-renovations/content";
import { project as walker } from "@/app/work/(search-case-studies)/the-walker-group/content";
import { project as northbridge } from "@/app/work/(search-case-studies)/northbridge-fintech/content";
import { project as atelier } from "@/app/work/(search-case-studies)/atelier-noma/content";
import { project as halsted } from "@/app/work/(search-case-studies)/halsted-legal/content";
import { project as jamesChristian } from "@/app/work/(search-case-studies)/james-christian-cosmetics/content";
import type { SearchCaseStudy } from "./searchCaseStudyTypes";
import { contekstSearchCase, luxoriaSearchCase } from "./studioSearchCases";

export const searchCaseStudies = {
  contekst: contekstSearchCase,
  luxoria: luxoriaSearchCase,
  indigo,
  allIsland,
  walker,
  northbridge,
  atelier,
  halsted,
  jamesChristian,
};

export const allSearchCases: SearchCaseStudy[] = Object.values(searchCaseStudies);

export const searchCaseHref = (project: SearchCaseStudy) => `/work/${project.slug}`;

export const searchCaseByService: Partial<Record<string, { project: SearchCaseStudy; takeaway: string }>> = {
  "seo-agency-kolkata": { project: indigo, takeaway: "If you sell services in Kolkata, use a page for each distinct offer and link to examples that help a buyer assess fit. A production studio could pair its corporate video page with a relevant shoot and explain how to request a quote." },
  "ai-seo-agency-kolkata": { project: northbridge, takeaway: "Start with the questions prospects already ask your sales team. If buyers compare providers in Kolkata, include those city-specific comparisons when checking which sources AI tools cite." },
  "chatgpt-seo-agency-kolkata": { project: northbridge, takeaway: "See how the project used commercial questions to check which brands ChatGPT named during buyer research." },
  "gemini-seo-agency-kolkata": { project: northbridge, takeaway: "The initial audit covered Gemini. The case shows how to check the same buying questions across several tools." },
  "claude-seo-agency-kolkata": { project: northbridge, takeaway: "The initial citation audit covered Claude. The case offers an example of benchmarking before changing content." },
  "b2b-seo-company-kolkata": { project: halsted, takeaway: "See how a professional services firm built around one buying need and tracked qualified consultations from search." },
  "ecommerce-seo-retainer-pricing": { project: atelier, takeaway: "See what to protect when your store changes platform, from product URLs to organic revenue reporting." },
  "technical-seo-audit-pricing": { project: atelier, takeaway: "See how a crawl baseline, a tested redirect map and monitoring helped a store manage migration risk." },
  "local-seo-packages-for-small-business": { project: walker, takeaway: "If you operate in more than one Kolkata locality, give each real location accurate hours and contact details. Link its eligible Google Business Profile to the page customers need for directions or bookings." },
  "real-estate-seo-agency-kolkata": { project: allIsland, takeaway: "Take the location-first approach and apply it to your active inventory. Someone comparing flats in New Town needs current project details, useful location information and a clear way to arrange a visit." },
  "interior-design-seo-agency-kolkata": { project: allIsland, takeaway: "Use completed Kolkata projects to show the kinds of briefs you take on. A kitchen renovation page can explain the scope, show the finished space and help homeowners decide what to ask at their first consultation." },
  "paid-ads-agency-kolkata": { project: allIsland, takeaway: "If you’re paying for renovation leads in Kolkata, use the same definition of a qualified enquiry across paid search and SEO. Check service area, project type and budget fit, then compare cost per qualified lead over the same period." },
};
