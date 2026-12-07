import { serviceBySlug } from "@/data/services/catalog";
import { seoBuyingPageForInquiry } from "@/data/services/seo-buying-pages";
import { serviceSalesCopy } from "@/data/services/service-sales-copy";
import { weddingBySlug, weddingHome } from "@/data/weddings";

export interface ServiceInquiry {
  slug: string;
  name: string;
  prompt: string;
  seo?: boolean;
}

export function findServiceInquiry(value: unknown): ServiceInquiry | undefined {
  if (value === weddingHome.slice(1)) return { slug: value, name: "Wedding Photography & Videography — India", prompt: "Tell us your wedding dates, city and celebrations." };
  if (typeof value === "string") {
    const wedding = weddingBySlug(value);
    if (wedding) return { slug: wedding.slug, name: wedding.title, prompt: wedding.intro };
  }
  if (value === "b2b-seo-company-kolkata") return { slug: value, name: "B2B SEO Company Kolkata", prompt: "Tell us which B2B services and buyers you want to reach.", seo: true };
  if (value === "saas-seo-agency-kolkata") return { slug: value, name: "SaaS SEO Agency Kolkata", prompt: "Tell us about your SaaS product, target buyers and demo goals.", seo: true };
  const seo = seoBuyingPageForInquiry(value);
  if (seo) return { slug: seo.slug, name: seo.name, prompt: seo.inquiry.prompt, seo: true };
  if (typeof value !== "string") return undefined;
  const service = serviceBySlug(value);
  const copy = serviceSalesCopy[value];
  if (service) return { slug: service.slug, name: service.name, prompt: copy?.brief ?? service.description };
}
