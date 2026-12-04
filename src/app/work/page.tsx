import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { HeaderNavigation } from "@/components/Home Page Components/HeaderNavigation";
import { BrandFooterBanner } from "@/components/Home Page Components/BrandFooterBanner";
import { MotionSwitch, StudioMotion } from "@/components/studio/StudioMotion";
import { BrandingFeature, MotionMarquee } from "@/components/studio/HomeExperience";
import { PortfolioArchive } from "@/components/studio/PortfolioArchive";
import { SearchCaseGrid } from "@/components/studio/SearchCaseGrid";
import { StudioCta } from "@/components/studio/StudioSections";
import {StructuredData} from "@/components/seo/StructuredData";
import {pageGraph} from "@/lib/structuredData";
import {ServiceConnections} from "@/components/studio/ServiceConnections";
import { serviceMetadata } from "@/lib/serviceMetadata";
import { allSearchCases } from "@/data/searchCaseStudies";
import "@/components/studio/studio.css";
import "@/components/studio/experience.css";
import "@/components/studio/search-portfolio-editorial.css";
import "@/components/studio/service-editorial.css";

export const metadata = serviceMetadata({
  title: "Branding Portfolio & Search Case Studies",
  slug: "work",
  description: "Explore Sparklines Studio projects in branding, local SEO, technical search and AI visibility, from the brief to the results.",
});

export default function WorkPage() {
  return (
    <div className="studio-page studio-experience">
      <HeaderNavigation />
      <StudioMotion>
        <main id="main-content">
          <StructuredData data={pageGraph("/work", "Selected Work and Search Case Studies", "CollectionPage")} />
          <section className="experience-page-hero experience-pad portfolio-hero">
            <p className="studio-kicker">SELECTED WORK / THE SPARKLINES STUDIO</p>
            <div>
              <h1>Selected <em>work</em><span className="orange-period">.</span></h1>
              <div>
                <p>Brand identities with a point of view. Search strategies with a business purpose. Explore the briefs, the decisions and the work behind Sparklines Studio projects.</p>
                <a href="#portfolio-archive" className="studio-text-link">Explore the project boards <ArrowDownRight size={20} /></a>
                <a href="#search-case-studies" className="studio-text-link">Browse the search case studies <ArrowDownRight size={20} /></a>
                <Link href="/brand-film-production-kolkata" className="studio-text-link">Explore our film production <ArrowUpRight size={18} /></Link>
              </div>
            </div>
            <div className="portfolio-project-meta"><span>01 FEATURED BRAND IDENTITY</span><span>23 PROJECT BOARDS</span><span>STRATEGY → IDENTITY → APPLICATION</span></div>
          </section>
          <BrandingFeature listing />
          <section id="search-case-studies" className="search-archive experience-pad" aria-labelledby="search-case-studies-title">
            <div className="search-archive-heading">
              <div><p className="search-kicker">SPARKLINES STUDIO / SEO PORTFOLIO</p><h2 id="search-case-studies-title">Search with<br /><em>something to show.</em></h2></div>
              <div><p>From London interiors to New York production studios. Explore how we connect search strategy, useful pages and business goals across different industries.</p><div className="search-archive-controls"><span>{allSearchCases.length} PROJECTS / LOCAL, TECHNICAL & AI SEO</span><MotionSwitch /></div></div>
            </div>
            <SearchCaseGrid />
          </section>
          <MotionMarquee reverse words={["Identity", "Packaging", "Motion", "Every touchpoint matters"]} />
          <PortfolioArchive />
          <div className="experience-pad">
            <ServiceConnections slugs={["branding-agency-kolkata", "logo-design-agency-kolkata", "brand-strategy-agency-kolkata"]} title="Take the identity into your own brief." />
          </div>
          <StudioCta />
        </main>
      </StudioMotion>
      <BrandFooterBanner />
    </div>
  );
}
