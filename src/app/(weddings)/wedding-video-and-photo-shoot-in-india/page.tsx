import { WeddingLandingPage } from "@/components/weddings/WeddingEditorial";
import { weddingHome } from "@/data/weddings";
import { weddingDescription, weddingMetadata, weddingTitle } from "@/lib/weddingMetadata";

export const metadata = weddingMetadata(weddingTitle, weddingDescription, weddingHome);
export default WeddingLandingPage;
