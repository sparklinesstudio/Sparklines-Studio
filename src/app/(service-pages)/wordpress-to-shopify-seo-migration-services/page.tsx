import { SeoBuyingLanding } from "@/components/studio/SeoBuyingLanding";
import { serviceMetadata } from "@/lib/serviceMetadata";
import { buyingPage } from "./content";

export const metadata = serviceMetadata(buyingPage, buyingPage);

export default function SeoBuyingPage() {
  return <SeoBuyingLanding page={buyingPage} />;
}
