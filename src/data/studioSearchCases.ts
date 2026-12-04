import type { SearchCaseStudy } from "./searchCaseStudyTypes";
import type { PortfolioItem } from "./portfolioData";
import { project as contekst } from "@/app/work/contekst-architecture-seo/content";
import { project as luxoria } from "@/app/work/luxoria-multilingual-seo/content";

function fromPortfolio(project: PortfolioItem, details: Pick<SearchCaseStudy, "location" | "discipline" | "visual" | "service">): SearchCaseStudy {
  return {
    slug: project.id, client: project.client, industry: project.industry,
    title: project.headline, summary: project.overview, approach: project.objectives,
    result: project.results, duration: `${project.year} project`, tags: project.tags,
    metrics: project.metrics.map(metric => [metric.value, metric.label] as const), steps: [],
    measurement: "Figures are retained from the project record. The original record does not specify a reporting window or attribution model for these headline results.",
    application: project.objectives, ...details,
  };
}

export const contekstSearchCase = fromPortfolio(contekst, { location: "Antwerp, Belgium", discipline: "Architecture & technical SEO", visual: "architecture", service: "technical-seo-audit-pricing" });
export const luxoriaSearchCase = fromPortfolio(luxoria, { location: "French Riviera, Monaco & Paris", discipline: "Multilingual SEO", visual: "international", service: "real-estate-seo-agency-kolkata" });
