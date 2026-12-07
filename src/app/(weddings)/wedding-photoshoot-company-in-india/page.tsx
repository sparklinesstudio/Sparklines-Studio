import { WeddingDisciplinePage } from "@/components/weddings/WeddingEditorial";
import { weddingLandings } from "@/data/weddingLandings";
import { weddingMetadata } from "@/lib/weddingMetadata";

const page = weddingLandings.photography;
export const metadata = weddingMetadata(page.title, page.description, page.path, page.relatedKeywords);
export default function Page() { return <WeddingDisciplinePage kind="photography" />; }
