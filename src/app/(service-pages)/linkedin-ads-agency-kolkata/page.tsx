import { SupportingServicePage } from "@/components/studio/SupportingServicePage";
import { serviceMetadata } from "@/lib/serviceMetadata";
import { depth, salesCopy, service } from "./content";

export const metadata = serviceMetadata(service);

export default function ServicePage() {
  return <SupportingServicePage service={service} depth={depth} salesCopy={salesCopy} />;
}
