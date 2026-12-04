import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUpRight, Asterisk, Check } from "lucide-react";
import { HeaderNavigation } from "@/components/Home Page Components/HeaderNavigation";
import { BrandFooterBanner } from "@/components/Home Page Components/BrandFooterBanner";
import { serviceMetadata } from "@/lib/serviceMetadata";
import { absoluteUrl, organizationId, pageGraph } from "@/lib/structuredData";
import { allSearchCases, searchCaseHref } from "@/data/searchCaseStudies";
import { searchCaseDetails } from "@/data/searchCaseDetails";
import type { SearchCaseStudy } from "@/data/searchCaseStudyTypes";
import { StructuredData } from "@/components/seo/StructuredData";
import { findServiceInquiry } from "@/lib/serviceInquiry";
import { SearchCaseArtwork } from "./SearchCaseArtwork";
import { SearchStrategyDiagram } from "./SearchStrategyDiagram";
import { SearchCaseGrid } from "./SearchCaseGrid";
import { InteractiveMascot } from "./InteractiveMascot";
import { ContactForm } from "./ContactForm";
import { FounderPortraits } from "./FounderBrief";
import { MotionSwitch, Reveal, StudioMotion } from "./StudioMotion";
import "./studio.css";
import "./experience.css";
import "./service-editorial.css";
import "./search-portfolio-editorial.css";

export function searchCaseMetadata(entry: SearchCaseStudy) {
  const title = `${entry.client} SEO Case Study`;
  const description = `${entry.title}. Explore the search strategy, delivery and project results by Sparklines Studio.`;
  return { ...serviceMetadata({ title, slug: `work/${entry.slug}`, description }, { title, description }), keywords: null };
}

export function SearchCaseStory({ entry }: { entry: SearchCaseStudy; next?: SearchCaseStudy }) {
  const detail = searchCaseDetails[entry.slug];
  const index = allSearchCases.findIndex(project => project.slug === entry.slug);
  const next = allSearchCases[(index + 1) % allSearchCases.length];
  const related = allSearchCases.filter(project => project.slug !== entry.slug).sort((a,b) => Number(b.service === entry.service) - Number(a.service === entry.service)).slice(0, 2);
  const inquiry = findServiceInquiry(entry.service);
  const path = searchCaseHref(entry);
  const facts = [
    ["The client", entry.client, detail.context],
    ["The sector", entry.industry, detail.objective],
    ["The geography", entry.location, `The search strategy follows the markets and audiences in this project: ${entry.location}.`],
    ["The work", entry.discipline, detail.deliverables.join(". ") + "."],
    ["The engagement", entry.duration, entry.measurement],
    ["Our role", "Sparklines Studio", "Search strategy and delivery by Sparklines Studio, connecting the business brief with content, technical priorities and the outcomes described in this case study."],
  ];
  return <StudioMotion><div className="studio-page search-story-page"><HeaderNavigation /><main id="main-content">
    <StructuredData data={pageGraph(path, `${entry.client} SEO case study`)} />
    <StructuredData data={{ "@context": "https://schema.org", "@type": "Article", "@id": absoluteUrl(path)+"#case-study", headline: `${entry.client} SEO case study`, description: entry.title, mainEntityOfPage: absoluteUrl(path)+"#webpage", author: { "@id": organizationId }, publisher: { "@id": organizationId }, about: { "@type": "Organization", name: entry.client }, articleSection: "SEO case studies", inLanguage: "en-IN" }} />
    <section className="search-story-hero search-gutter">
      <div className="search-story-topline"><Link href="/work#search-case-studies"><ArrowLeft size={16} /> All search projects</Link><span>SPARKLINES STUDIO / CASE STUDY {String(index + 1).padStart(2,"0")}</span></div>
      <div className="search-story-cover"><div className="search-story-intro"><p className="search-kicker">{entry.discipline}</p><h1>{entry.client}<br /><em>SEO case study.</em></h1><p className="search-story-deck">{entry.title}</p><ul className="search-story-tags">{entry.tags.map(tag=><li key={tag}>{tag}</li>)}</ul><a className="search-button" href="#case-results">Explore the results <ArrowDown size={18} /></a></div>
        <figure className="search-story-art"><InteractiveMascot strength={12}><SearchCaseArtwork visual={entry.visual} /></InteractiveMascot><figcaption><span>STRATEGY, WITH CHARACTER.</span><MotionSwitch /></figcaption></figure>
      </div>
    </section>
    <div className="search-story-result-strip search-gutter"><span>THE PROJECT<br /><strong>at a glance.</strong></span><dl>{entry.metrics.slice(0,3).map(([value,label])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>
    <nav className="search-story-chapters search-gutter" aria-label="Case study chapters">{[["#case-overview","01 / Overview"],["#case-challenge","02 / Challenge"],["#case-strategy","03 / The strategy"],["#case-results","04 / Results"]].map(([href,label])=><a key={href} href={href}>{label}<ArrowDown size={13}/></a>)}</nav>
    <section id="case-overview" className="search-story-overview search-gutter search-section"><Reveal><p className="search-kicker">01 / THE STARTING POINT</p><h2>A closer look.<br /><em>At the brief.</em></h2><p className="search-prose">{detail.context}</p><Link href={`/${entry.service}`} className="search-text-link">Explore the related SEO service <ArrowUpRight size={17}/></Link></Reveal><div className="search-project-facts">{facts.map(([label,value,description],i)=><details key={label} open={i===0}><summary><span>{label}<strong>{value}</strong></span><span className="search-details-plus" aria-hidden="true">+</span></summary><p>{description}</p></details>)}</div></section>
    <section id="case-challenge" className="search-story-challenge search-section search-gutter"><div><p className="search-kicker">02 / THE CHALLENGE</p><h2>Good work.<br /><em>Ready to be found.</em></h2></div><div className="search-prose">{detail.challenge.map(p=><p key={p}>{p}</p>)}<div className="search-objective"><Asterisk size={28}/><div><span>THE OBJECTIVE</span><p>{detail.objective}</p></div></div></div></section>
    <section id="case-strategy" className="search-story-strategy"><header className="search-section-heading search-gutter"><p className="search-kicker">03 / THE STRATEGY</p><h2>The thinking.<br /><em>Then the doing.</em></h2><p>Four connected workstreams. Each with a clear job in the search journey.</p></header><div>{detail.chapters.map((chapter,i)=><section key={chapter.title} className={`search-strategy-chapter search-gutter${i%2 ? " search-strategy-reverse" : ""}`} aria-labelledby={`strategy-${i}`}><Reveal className="search-strategy-visual"><SearchStrategyDiagram step={i}/><div className="search-strategy-caption"><span>0{i+1} / {entry.client}</span><Asterisk size={23}/></div></Reveal><div className="search-strategy-copy"><span className="search-chapter-number">0{i+1}</span><h3 id={`strategy-${i}`}>{chapter.title}</h3>{chapter.paragraphs.map(p=><p key={p}>{p}</p>)}<div className="search-chapter-output"><Check size={18}/><p>{chapter.output}</p></div></div></section>)}</div></section>
    <section className="search-story-interlude search-gutter"><Asterisk size={65} strokeWidth={1.3}/><h2>Make the right<br /><em>connections.</em></h2><div><p>From the question someone asks to the page that helps them choose. Let’s find the gaps in your own search journey.</p><a href="#case-enquiry" className="search-button search-button-ink">Talk about your SEO <ArrowUpRight size={18}/></a></div></section>
    <section id="case-results" className="search-story-results search-section search-gutter"><div className="search-results-heading"><div><p className="search-kicker">04 / THE RESULTS</p><h2>What changed.<br /><em>What it means.</em></h2></div><p>{entry.result}</p></div><dl className="search-results-grid">{entry.metrics.map(([value,label])=><div key={label}><dt>{label}</dt><dd>{value}</dd><ArrowUpRight size={25} aria-hidden="true"/></div>)}</dl><div className="search-measurement"><span>THE MEASUREMENT CONTEXT</span><p>{entry.measurement}</p></div></section>
    <section className="search-story-rationale search-section search-gutter"><div><p className="search-kicker">THE BIGGER PICTURE</p><h2>Why the approach<br /><em>makes sense.</em></h2></div><div className="search-prose">{detail.rationale.map(p=><p key={p}>{p}</p>)}<ul className="search-deliverables">{detail.deliverables.map(item=><li key={item}><Check size={17}/>{item}</li>)}</ul><Link href={`/${entry.service}`} className="search-text-link">See how we can help your business <ArrowUpRight size={18}/></Link></div></section>
    <section id="case-enquiry" className="search-story-enquiry search-section search-gutter"><div><p className="search-kicker">YOUR NEXT CHAPTER</p><h2>What should<br /><em>search do for you?</em></h2><p>Share your website, the services you want to grow and the enquiries you want more of. We’ll review the brief and discuss a useful next step.</p><FounderPortraits /><Link href={`/${entry.service}`} className="search-text-link">Explore {inquiry?.name || "our SEO services"}<ArrowUpRight size={17}/></Link></div><ContactForm inquiry={inquiry} showInquiryIntro={false}/></section>
    <section className="search-story-more search-section search-gutter"><div className="search-archive-heading"><div><p className="search-kicker">MORE SEARCH STORIES</p><h2>Different briefs.<br /><em>The same curiosity.</em></h2></div><Link href="/work#search-case-studies" className="search-text-link">View all search projects <ArrowUpRight size={18}/></Link></div><SearchCaseGrid projects={related}/></section>
    <nav className="search-story-next search-gutter" aria-label="Next case study"><span>NEXT PROJECT</span><Link href={searchCaseHref(next)}>{next.client}<ArrowUpRight size={40}/></Link></nav>
  </main><BrandFooterBanner /></div></StudioMotion>;
}
