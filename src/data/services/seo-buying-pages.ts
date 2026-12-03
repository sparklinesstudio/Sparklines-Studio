import { buyingPage as monthlySeoPackagesForSmallBusiness } from "@/app/(service-pages)/monthly-seo-packages-for-small-business/content";
import { buyingPage as localSeoPackagesForSmallBusiness } from "@/app/(service-pages)/local-seo-packages-for-small-business/content";
import { buyingPage as technicalSeoAuditPricing } from "@/app/(service-pages)/technical-seo-audit-pricing/content";
import { buyingPage as websiteMigrationSeoConsultant } from "@/app/(service-pages)/website-migration-seo-consultant/content";
import { buyingPage as seoRecoveryAfterWebsiteMigration } from "@/app/(service-pages)/seo-recovery-after-website-migration/content";
import { buyingPage as seoMigrationAuditService } from "@/app/(service-pages)/seo-migration-audit-service/content";
import { buyingPage as ecommerceSeoRetainerPricing } from "@/app/(service-pages)/ecommerce-seo-retainer-pricing/content";
import { buyingPage as ecommerceTechnicalSeoAuditServices } from "@/app/(service-pages)/ecommerce-technical-seo-audit-services/content";
import { buyingPage as shopifySeoServicesPricing } from "@/app/(service-pages)/shopify-seo-services-pricing/content";
import { buyingPage as shopifySeoAuditCost } from "@/app/(service-pages)/shopify-seo-audit-cost/content";
import { buyingPage as wordpressToShopifySeoMigrationServices } from "@/app/(service-pages)/wordpress-to-shopify-seo-migration-services/content";
import { buyingPage as b2bSaasSeoAgencyPricing } from "@/app/(service-pages)/b2b-saas-seo-agency-pricing/content";
import { seoBuyingRedirects } from "./seo-buying-redirects";

export const seoBuyingPages = [
  monthlySeoPackagesForSmallBusiness,
  localSeoPackagesForSmallBusiness,
  technicalSeoAuditPricing,
  websiteMigrationSeoConsultant,
  seoRecoveryAfterWebsiteMigration,
  seoMigrationAuditService,
  ecommerceSeoRetainerPricing,
  ecommerceTechnicalSeoAuditServices,
  shopifySeoServicesPricing,
  shopifySeoAuditCost,
  wordpressToShopifySeoMigrationServices,
  b2bSaasSeoAgencyPricing,
];

export const seoBuyingPageBySlug = (slug: string) => seoBuyingPages.find(page => page.slug === slug);

export function seoBuyingPageForInquiry(value: unknown) {
  if (typeof value !== "string") return undefined;
  return seoBuyingPageBySlug(Object.hasOwn(seoBuyingRedirects, value) ? seoBuyingRedirects[value] : value);
}
