import Link from "next/link";
import { allVideos } from "@/data/galleryVideos";
import type { MasonryVideoItem } from "@/data/videoProductionGallery";
import { HeaderNavigation } from "@/components/Home Page Components/HeaderNavigation";
import { BrandFooterBanner } from "@/components/Home Page Components/BrandFooterBanner";
import { ContactForm } from "./ContactForm";
import { AmbientVideo, StudioMotion } from "./StudioMotion";
import { AiSeoMotion } from "@/app/ai-seo-agency-kolkata/AiSeoMotion";
import type { ServiceInquiry } from "@/lib/serviceInquiry";
import "./studio.css";
import "./boutique-pages.css";

type Card = { title: string; body: string; output: string; href?: string; linkLabel?: string };
type Question = { question: string; answer: string };
export type BoutiquePageContent = {
  kind: "film" | "marketing";
  slug: string;
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  promise: string;
  tags: string[];
  situationTitle: string;
  situation: string;
  situationDetail: string;
  servicesTitle: string;
  servicesIntro: string;
  services: Card[];
  planningTitle: string;
  planningIntro: string;
  steps: Card[];
  investmentTitle: string;
  investment: string[];
  comparisonTitle: string;
  comparison: string[];
  faqs: Question[];
  related: { href: string; label: string; body: string }[];
  inquiry: ServiceInquiry;
};

const clothingFilms = allVideos.filter(video => video.category === "Clothing");

function GalleryFilm({ film, className = "" }: { film: MasonryVideoItem; className?: string }) {
  return <div className={`btq-video ${className}`}><AmbientVideo src={film.src} poster={film.poster} /></div>;
}

function FilmSelection() {
  const films = clothingFilms.slice(0, 4);
  return <section id="boutique-films" className="btq-section btq-films">
    <div className="btq-heading" data-ai-reveal><span className="btq-index">01 / SELECTED WORK</span><h2>Clothing in <em>motion.</em></h2><p>These films come from our <Link href="/video-gallery">video gallery</Link>. Watch the framing, movement and pacing, then tell us what feels right for your label. Your shoot will be planned around your own products and audience.</p></div>
    <div className="btq-film-grid" data-ai-sequence>{films.map(film => <GalleryFilm key={film.id} film={film} className="btq-film" />)}</div>
    <Link className="btq-text-link" href="/video-gallery">Explore the full video gallery ↗</Link>
  </section>;
}

export function BoutiqueServicePage({ page }: { page: BoutiquePageContent }) {
  const film = (index: number) => clothingFilms[index % clothingFilms.length];
  return <div className="studio-page btq-site"><HeaderNavigation /><StudioMotion><AiSeoMotion className={`btq-page btq-kind-${page.kind}`}>
    <main id="main-content">
      <section className="btq-hero" aria-labelledby="btq-title">
        <div className="btq-hero-copy" data-ai-sequence>
          <p className="btq-kicker">{page.eyebrow}</p>
          <h1 id="btq-title">{page.title}<br /><em>{page.accent}</em></h1>
          <p className="btq-lead">{page.intro}</p>
          <div className="btq-actions"><a className="btq-button" href="#enquire">Discuss your boutique <span aria-hidden="true">↗</span></a><a className="btq-secondary" href={page.kind === "film" ? "#boutique-films" : "#services"}>{page.kind === "film" ? "See clothing films" : "Explore the channels"} <span aria-hidden="true">↘</span></a></div>
        </div>
        <div className="btq-hero-art" data-ai-scene><GalleryFilm film={film(page.kind === "film" ? 0 : 2)} /><span className="btq-art-label">FROM OUR CLOTHING GALLERY</span></div>
        <p className="btq-hero-foot">{page.promise}</p>
      </section>

      <div className="btq-strip" aria-label="Service focus">{page.tags.map((tag, index) => <span key={tag}><b>0{index + 1}</b> {tag}</span>)}</div>

      <section className="btq-section btq-situation" id="approach"><div className="btq-situation-art" data-ai-scene><GalleryFilm film={film(page.kind === "film" ? 1 : 3)} /></div><div data-ai-reveal><span className="btq-index">THE BUYER QUESTION</span><h2>{page.situationTitle}</h2><p>{page.situation}</p><p>{page.situationDetail}</p><a className="btq-text-link" href="#enquire">Talk through your goals ↗</a></div></section>

      {page.kind === "film" && <FilmSelection />}

      <section className="btq-section btq-services" id="services"><div className="btq-heading" data-ai-reveal><span className="btq-index">{page.kind === "film" ? "02" : "01"} / THE WORK</span><h2>{page.servicesTitle}</h2><p>{page.servicesIntro}</p></div><GalleryFilm film={film(4)} className="btq-section-film btq-services-film" /><div className="btq-card-grid" data-ai-sequence>{page.services.map((item, index) => <article className="btq-card" key={item.title}><span>0{index + 1} / SERVICE</span><h3>{item.title}</h3><p>{item.body}</p>{item.href && <Link className="btq-card-link" href={item.href}>{item.linkLabel || `Explore ${item.title.toLowerCase()}`} ↗</Link>}<div><span aria-hidden="true">✓</span><strong>{item.output}</strong></div></article>)}</div><a className="btq-inline-cta" href="#enquire">Build a scope that fits your boutique ↗</a></section>

      <section className="btq-banner" data-ai-reveal><div><span className="btq-index">LET’S MAKE IT SPECIFIC</span><h2>{page.kind === "film" ? <>One collection.<br /><em>Many useful cuts.</em></> : <>The right channels.<br /><em>One joined-up plan.</em></>}</h2><p>{page.kind === "film" ? "Tell us the collection, launch date and where the footage will appear. We will suggest a shoot and edit plan instead of a generic package." : "Tell us what you sell, where customers buy and what has already been tried. We will recommend a channel mix that matches the stage of your boutique."}</p><a className="btq-button btq-button-light" href="#enquire">Get a tailored proposal <span aria-hidden="true">↗</span></a></div><GalleryFilm film={film(5)} className="btq-section-film btq-banner-film" /></section>

      <section className="btq-section btq-process" id="process"><div className="btq-heading" data-ai-reveal><span className="btq-index">{page.kind === "film" ? "03" : "02"} / HOW IT WORKS</span><h2>{page.planningTitle}</h2><p>{page.planningIntro}</p></div><GalleryFilm film={film(6)} className="btq-section-film btq-process-film" /><div className="btq-step-grid" data-ai-sequence>{page.steps.map((step, index) => <article key={step.title}><span className="btq-step-number">0{index + 1}</span><h3>{step.title}</h3><p>{step.body}</p><strong>{step.output}</strong></article>)}</div></section>

      <section className="btq-section btq-investment" id="investment"><div data-ai-reveal><span className="btq-index">{page.kind === "film" ? "04" : "03"} / BEFORE YOU COMMIT</span><h2>{page.investmentTitle}</h2><p>{page.investment[0]}</p><p>{page.investment[1]}</p><a className="btq-text-link" href="#enquire">Ask for a scoped quote ↗</a></div><div className="btq-investment-side" data-ai-scene><GalleryFilm film={film(7)} className="btq-section-film" /><div className="btq-investment-note"><span>CHECK THE FIT</span><h3>{page.comparisonTitle}</h3><ul>{page.comparison.map(item => <li key={item}>{item}</li>)}</ul></div></div></section>

      <section className="btq-section btq-faq" id="questions"><div className="btq-faq-intro"><div className="btq-heading" data-ai-reveal><span className="btq-index">{page.kind === "film" ? "05" : "04"} / GOOD QUESTIONS</span><h2>Before we <em>begin.</em></h2><p>Practical answers to help you decide whether this is the right next step.</p></div><GalleryFilm film={film(8)} className="btq-section-film btq-faq-film" /></div><div className="btq-faq-list">{page.faqs.map((faq, index) => <details key={faq.question}><summary><span>0{index + 1}</span>{faq.question}<b aria-hidden="true">+</b></summary><p>{faq.answer}</p></details>)}</div></section>

      <section className="btq-section btq-enquire" id="enquire"><div className="btq-enquire-copy" data-ai-reveal><span className="btq-index">SEND THE BRIEF</span><h2>Let’s make your boutique <em>hard to ignore.</em></h2><p>{page.kind === "film" ? "Share your products, launch date, desired formats and any visual references. We will discuss a practical production scope and what you would receive." : "Share your product range, target locations, current channels and sales goal. We will discuss where the biggest gaps are and what support makes sense."}</p><GalleryFilm film={film(9)} className="btq-section-film btq-enquire-film" /></div><div className="btq-form-wrap"><ContactForm inquiry={page.inquiry} /></div></section>

      <section className="btq-section btq-related"><span className="btq-index">KEEP EXPLORING</span><h2>Related <em>services.</em></h2><GalleryFilm film={film(10)} className="btq-section-film btq-related-film" /><div>{page.related.map(link => <Link href={link.href} key={link.href}><strong>{link.label} ↗</strong><span>{link.body}</span></Link>)}</div></section>
    </main>
  </AiSeoMotion></StudioMotion><BrandFooterBanner showEyebrow={false} /></div>;
}
