import { SeoServicePage } from "@/components/studio/SeoServicePage";
import { serviceMetadata } from "@/lib/serviceMetadata";
import { depth, salesCopy, seoCopy, service } from "./content";

export const metadata = serviceMetadata(service);

export default function SearchServicePage() {
  return <SeoServicePage service={service} depth={depth} salesCopy={salesCopy} copy={seoCopy} />;
}
