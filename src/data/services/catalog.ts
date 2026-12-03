import { service as brandFilmProductionKolkata } from "@/app/(service-pages)/brand-film-production-kolkata/content";
import { service as corporateVideoProductionKolkata } from "@/app/(service-pages)/corporate-video-production-kolkata/content";
import { service as productVideoProductionKolkata } from "@/app/(service-pages)/product-video-production-kolkata/content";
import { service as explainerVideoProductionKolkata } from "@/app/(service-pages)/explainer-video-production-kolkata/content";
import { service as videoEditingAgencyKolkata } from "@/app/(service-pages)/video-editing-agency-kolkata/content";
import { service as realEstateVideoProductionKolkata } from "@/app/(service-pages)/real-estate-video-production-kolkata/content";
import { service as socialMediaVideoProductionKolkata } from "@/app/(service-pages)/social-media-video-production-kolkata/content";
import { service as seoAgencyKolkata } from "@/app/seo-agency-kolkata/content";
import { service as chatgptSeoAgencyKolkata } from "@/app/(service-pages)/chatgpt-seo-agency-kolkata/content";
import { service as geminiSeoAgencyKolkata } from "@/app/(service-pages)/gemini-seo-agency-kolkata/content";
import { service as claudeSeoAgencyKolkata } from "@/app/(service-pages)/claude-seo-agency-kolkata/content";
import { service as b2bSaasSeoAgencyPricing } from "@/app/(service-pages)/b2b-saas-seo-agency-pricing/content";
import { service as ecommerceSeoRetainerPricing } from "@/app/(service-pages)/ecommerce-seo-retainer-pricing/content";
import { service as realEstateSeoAgencyKolkata } from "@/app/(service-pages)/real-estate-seo-agency-kolkata/content";
import { service as interiorDesignSeoAgencyKolkata } from "@/app/(service-pages)/interior-design-seo-agency-kolkata/content";
import { service as localSeoPackagesForSmallBusiness } from "@/app/(service-pages)/local-seo-packages-for-small-business/content";
import { service as technicalSeoAuditPricing } from "@/app/(service-pages)/technical-seo-audit-pricing/content";
import { service as paidAdsAgencyKolkata } from "@/app/(service-pages)/paid-ads-agency-kolkata/content";
import { service as googleAdsAgencyKolkata } from "@/app/(service-pages)/google-ads-agency-kolkata/content";
import { service as metaAdsAgencyKolkata } from "@/app/(service-pages)/meta-ads-agency-kolkata/content";
import { service as linkedinAdsAgencyKolkata } from "@/app/(service-pages)/linkedin-ads-agency-kolkata/content";
import { service as redditAdsAgencyKolkata } from "@/app/(service-pages)/reddit-ads-agency-kolkata/content";
import { service as brandingAgencyKolkata } from "@/app/(service-pages)/branding-agency-kolkata/content";
import { service as brandStrategyAgencyKolkata } from "@/app/(service-pages)/brand-strategy-agency-kolkata/content";
import { service as logoDesignAgencyKolkata } from "@/app/(service-pages)/logo-design-agency-kolkata/content";
import { service as socialMediaMarketingAgencyKolkata } from "@/app/(service-pages)/social-media-marketing-agency-kolkata/content";
import { service as personalBrandingAgencyKolkata } from "@/app/(service-pages)/personal-branding-agency-kolkata/content";
import { service as aiSeoAgencyKolkata } from "@/app/ai-seo-agency-kolkata/content";
import { service as motionGraphicsAgencyKolkata } from "@/app/(service-pages)/motion-graphics-agency-kolkata/content";
import { service as saasVideoAgencyKolkata } from "@/app/(service-pages)/saas-video-agency-kolkata/content";
import { service as websiteDevelopmentAgencyKolkata } from "@/app/(service-pages)/website-development-agency-kolkata/content";
import { service as webDesignAgencyKolkata } from "@/app/(service-pages)/web-design-agency-kolkata/content";
import { service as ecommerceDevelopmentAgencyKolkata } from "@/app/(service-pages)/ecommerce-development-agency-kolkata/content";
import type { ServiceFamily, StudioService } from "./types";

export const serviceFamilies:ServiceFamily[]=["Film & motion","SEO & AI search","Paid advertising","Brand & social","Web & commerce"];

export const studioServices: StudioService[] = [
  brandFilmProductionKolkata,
  corporateVideoProductionKolkata,
  productVideoProductionKolkata,
  explainerVideoProductionKolkata,
  videoEditingAgencyKolkata,
  realEstateVideoProductionKolkata,
  socialMediaVideoProductionKolkata,
  seoAgencyKolkata,
  chatgptSeoAgencyKolkata,
  geminiSeoAgencyKolkata,
  claudeSeoAgencyKolkata,
  b2bSaasSeoAgencyPricing,
  ecommerceSeoRetainerPricing,
  realEstateSeoAgencyKolkata,
  interiorDesignSeoAgencyKolkata,
  localSeoPackagesForSmallBusiness,
  technicalSeoAuditPricing,
  paidAdsAgencyKolkata,
  googleAdsAgencyKolkata,
  metaAdsAgencyKolkata,
  linkedinAdsAgencyKolkata,
  redditAdsAgencyKolkata,
  brandingAgencyKolkata,
  brandStrategyAgencyKolkata,
  logoDesignAgencyKolkata,
  socialMediaMarketingAgencyKolkata,
  personalBrandingAgencyKolkata,
  aiSeoAgencyKolkata,
  motionGraphicsAgencyKolkata,
  saasVideoAgencyKolkata,
  websiteDevelopmentAgencyKolkata,
  webDesignAgencyKolkata,
  ecommerceDevelopmentAgencyKolkata,
];

export const serviceBySlug=(slug:string)=>studioServices.find(service=>service.slug===slug);

export const familyDestination:Record<ServiceFamily,{name:string;href:string}>={
 "Film & motion":{name:"Video Production",href:"/"},"SEO & AI search":{name:"SEO",href:"/seo-agency-kolkata"},"Paid advertising":{name:"Paid Advertising",href:"/paid-ads-agency-kolkata"},"Brand & social":{name:"Branding",href:"/branding-agency-kolkata"},"Web & commerce":{name:"Website Development",href:"/website-development-agency-kolkata"},
};
export function serviceTrail(service:StudioService){const parent=["chatgpt-seo-agency-kolkata","gemini-seo-agency-kolkata","claude-seo-agency-kolkata"].includes(service.slug)?{name:"AI SEO",href:"/ai-seo-agency-kolkata"}:familyDestination[service.family];return [{name:"Home",path:"/"},{name:"Services",path:"/services"},...(parent.href!=="/"&&parent.href!=="/"+service.slug?[{name:parent.name,path:parent.href}]:[]),{name:service.name,path:"/"+service.slug}];}
