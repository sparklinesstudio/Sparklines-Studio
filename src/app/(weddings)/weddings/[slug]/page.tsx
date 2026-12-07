import { notFound } from "next/navigation";
import { WeddingCelebrationPage } from "@/components/weddings/WeddingEditorial";
import { weddingBySlug, weddingCelebrations, weddingHref } from "@/data/weddings";
import { weddingMetadata } from "@/lib/weddingMetadata";

export const dynamicParams = false;
export function generateStaticParams() { return weddingCelebrations.map(({ slug }) => ({ slug })); }

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const celebration = weddingBySlug((await params).slug);
  if (!celebration) notFound();
  return weddingMetadata(celebration.title, celebration.description, weddingHref(celebration));
}

export default async function Page({ params }: Props) {
  const celebration = weddingBySlug((await params).slug);
  if (!celebration) notFound();
  return <WeddingCelebrationPage celebration={celebration} />;
}
