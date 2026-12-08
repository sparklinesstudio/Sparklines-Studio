import { serviceBySlug } from "@/data/services/catalog";
import { seoBuyingPageForInquiry } from "@/data/services/seo-buying-pages";
import { serviceSalesCopy } from "@/data/services/service-sales-copy";
import { weddingBySlug, weddingHome, weddingPhotography, weddingVideography } from "@/data/weddings";

export interface ServiceInquiry {
  slug: string;
  name: string;
  prompt: string;
  seo?: boolean;
  wedding?: boolean;
}

export function findServiceInquiry(value: unknown): ServiceInquiry | undefined {
  if (value === weddingHome.slice(1) || value === "wedding-gallery" || value === weddingPhotography.slice(1) || value === weddingVideography.slice(1)) return { slug: value, name: value === weddingPhotography.slice(1) ? "Wedding Photography — India" : value === weddingVideography.slice(1) ? "Wedding Videography — India" : "Wedding Photography & Videography — India", prompt: "Tell us your location, celebrations and budget.", wedding: true };
  if (typeof value === "string") {
    const wedding = weddingBySlug(value);
    if (wedding) return { slug: wedding.slug, name: wedding.title, prompt: wedding.intro, wedding: true };
  }
  if (value === "b2b-seo-company-kolkata") return { slug: value, name: "B2B SEO Company Kolkata", prompt: "Tell us which B2B services and buyers you want to reach.", seo: true };
  if (value === "saas-seo-agency-kolkata") return { slug: value, name: "SaaS SEO Agency Kolkata", prompt: "Tell us about your SaaS product, target buyers and demo goals.", seo: true };
  if (value === "boutique-video-production-company-kolkata") return { slug: value, name: "Boutique Video Production Company Kolkata", prompt: "Tell us about the collection, launch date, where the films will run and the formats you need." };
  if (value === "best-marketing-company-for-boutiques") return { slug: value, name: "Boutique Marketing", prompt: "Tell us what you sell, where customers buy, which channels you use and what you want to improve." };
  const seo = seoBuyingPageForInquiry(value);
  if (seo) return { slug: seo.slug, name: seo.name, prompt: seo.inquiry.prompt, seo: true };
  if (typeof value !== "string") return undefined;
  const service = serviceBySlug(value);
  const copy = serviceSalesCopy[value];
  if (service) return { slug: service.slug, name: service.name, prompt: copy?.brief ?? service.description };
}
