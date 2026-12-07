import type { Metadata } from "next";
import { absoluteUrl, breadcrumbSchema, organizationId, websiteId } from "@/lib/structuredData";
import { weddingHome, type WeddingFaq } from "@/data/weddings";
import { weddingHeroPhoto } from "@/data/weddingMedia";

export const weddingTitle = "Wedding Video and Photo Shoot in India";
export const weddingDescription = "Wedding photography and videography across India. From haldi and mehndi to your wedding day, discover candid photographs and heartfelt films by Sparklines Studio.";

export function weddingMetadata(title: string, description: string, path: string, relatedKeywords: readonly string[] = []): Metadata {
  const fullTitle = `${title} | Sparklines Weddings`;
  const photo = weddingHeroPhoto(path.split("/").pop());
  const image = { url: photo.src, width: photo.width, height: photo.height, alt: title };
  return {
    title: fullTitle, description,
    keywords: [title, ...relatedKeywords, "wedding photography India", "wedding videography India", "Sparklines Weddings"],
    alternates: { canonical: absoluteUrl(path) },
    openGraph: { title: fullTitle, description, url: absoluteUrl(path), siteName: "Sparklines Weddings", type: "website", locale: "en_IN", images: [image] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image.url] },
  };
}

export function weddingGraph(title: string, description: string, path: string, faqs: readonly WeddingFaq[], serviceType = "Wedding photography and videography") {
  const url = absoluteUrl(path);
  const trail = [{ name: "Sparklines Weddings", path: weddingHome }, ...(path === weddingHome ? [] : [{ name: title, path }])];
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "Service", "@id": `${url}#service`, name: title, serviceType, description, url,
      image: absoluteUrl(weddingHeroPhoto(path.split("/").pop()).src), provider: { "@id": organizationId }, areaServed: { "@type": "Country", name: "India" }, mainEntityOfPage: { "@id": `${url}#webpage` } },
    { "@type": ["WebPage", "FAQPage"], "@id": `${url}#webpage`, name: title, description, url, inLanguage: "en-IN",
      isPartOf: { "@id": websiteId }, about: { "@id": `${url}#service` }, breadcrumb: { "@id": `${url}#breadcrumbs` },
      mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
    breadcrumbSchema(trail, path),
  ] };
}
