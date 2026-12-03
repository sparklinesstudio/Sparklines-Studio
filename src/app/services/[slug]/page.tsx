import { notFound, permanentRedirect } from "next/navigation";
import { legacyServiceRedirects } from "@/data/services/legacy-redirects";

export function generateStaticParams() {
  return Object.keys(legacyServiceRedirects).map(slug => ({ slug }));
}

export default async function LegacyServiceRedirect({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!Object.hasOwn(legacyServiceRedirects, slug)) notFound();
  permanentRedirect(legacyServiceRedirects[slug]);
}
