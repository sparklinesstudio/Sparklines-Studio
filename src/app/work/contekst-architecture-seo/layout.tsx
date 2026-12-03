import { project } from "./content";
import {serviceMetadata} from "@/lib/serviceMetadata";
import {StructuredData} from "@/components/seo/StructuredData";
import {absoluteUrl,websiteId,organizationId,breadcrumbSchema} from "@/lib/structuredData";
const route="/work/contekst-architecture-seo";
export const metadata=serviceMetadata({title:project.title,description:project.tagline,slug:"work/contekst-architecture-seo"});
export default function WorkDetailLayout({children}:{children:React.ReactNode}){return <><StructuredData data={{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":absoluteUrl(route)+"#webpage",url:absoluteUrl(route),name:project.title,isPartOf:{"@id":websiteId},about:{"@id":organizationId},breadcrumb:{"@id":absoluteUrl(route)+"#breadcrumbs"}},breadcrumbSchema([{name:"Home",path:"/"},{name:"Work",path:"/work"},{name:project.title,path:route}],route)]}}/>{children}</>;}
