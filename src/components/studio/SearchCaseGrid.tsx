import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { allSearchCases, searchCaseHref } from "@/data/searchCaseStudies";
import type { SearchCaseStudy } from "@/data/searchCaseStudyTypes";
import { ServicePointerCard } from "./ServicePointerCard";
import { SearchCaseArtwork } from "./SearchCaseArtwork";

export function SearchCaseGrid({ projects = allSearchCases }: { projects?: SearchCaseStudy[] }) {
  return <div className="search-archive-grid">{projects.map((project, index) => <ServicePointerCard className="search-project-pointer" key={project.slug}>
    <article className="search-project-card">
      <Link href={searchCaseHref(project)} className="search-project-link">
        <div className="search-project-cover"><SearchCaseArtwork visual={project.visual} compact /><span className="search-project-number">{String(index + 1).padStart(2, "0")} / SEARCH</span><span className="search-project-open"><ArrowUpRight size={23} aria-hidden="true" /></span></div>
        <div className="search-card-copy"><span className="search-card-label">{project.discipline} / {project.location}</span><h3>{project.client}</h3><p>{project.title}</p>
          <div className="search-card-bottom"><div className="search-card-featured-metric"><strong>{project.metrics[0][0]}</strong><span>{project.metrics[0][1]}</span></div><span className="search-card-action">Explore the story <ArrowUpRight size={18} aria-hidden="true" /></span></div>
        </div>
      </Link>
    </article>
  </ServicePointerCard>)}</div>;
}
