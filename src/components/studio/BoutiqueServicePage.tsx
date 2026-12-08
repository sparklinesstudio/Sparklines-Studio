import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Check, Film, Megaphone, Play } from "lucide-react";
import { allVideos } from "@/data/galleryVideos";
import { HeaderNavigation } from "@/components/Home Page Components/HeaderNavigation";
import { BrandFooterBanner } from "@/components/Home Page Components/BrandFooterBanner";
import { ContactForm } from "./ContactForm";
import { InteractiveMascot } from "./InteractiveMascot";
import { StudioMotion } from "./StudioMotion";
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

function BoutiqueMascot({ kind }: { kind: BoutiquePageContent["kind"] }) {
  return <InteractiveMascot strength={25}>
    <svg className="btq-mascot" viewBox="0 0 360 360" fill="none" role="img" aria-label={kind === "film" ? "A playful film reel mascot" : "A playful campaign board mascot"}>
      <ellipse cx="180" cy="329" rx="120" ry="13" fill="#11130f" opacity=".13" />
      <path d="M105 244C75 253 63 275 63 294" stroke="#11130f" strokeWidth="9" strokeLinecap="round" />
      <path d="M255 244C285 253 297 275 297 294" stroke="#11130f" strokeWidth="9" strokeLinecap="round" />
      <path d="M60 293l-11 11m11-11 13 10" stroke="#11130f" strokeWidth="8" strokeLinecap="round" />
      <path d="M298 293l-12 11m12-11 12 10" stroke="#11130f" strokeWidth="8" strokeLinecap="round" />
      <path d="M96 192C60 186 51 157 64 142" stroke="#11130f" strokeWidth="9" strokeLinecap="round" />
      <path d="M264 192c35-6 44-35 31-50" stroke="#11130f" strokeWidth="9" strokeLinecap="round" />
      <circle cx="64" cy="139" r="13" fill="#fff" stroke="#11130f" strokeWidth="7" />
      <circle cx="295" cy="139" r="13" fill="#fff" stroke="#11130f" strokeWidth="7" />
      {kind === "film" ? <>
        <rect x="81" y="91" width="198" height="172" rx="34" fill="#ff601c" stroke="#11130f" strokeWidth="9" />
        <circle cx="180" cy="174" r="67" fill="#f8f7f3" stroke="#11130f" strokeWidth="8" />
        <circle cx="180" cy="174" r="14" fill="#073bff" stroke="#11130f" strokeWidth="5" />
        <circle cx="146" cy="140" r="12" fill="#073bff" /><circle cx="213" cy="140" r="12" fill="#073bff" />
        <circle cx="145" cy="208" r="12" fill="#073bff" /><circle cx="215" cy="207" r="12" fill="#073bff" />
        <path d="M135 81v-22h88v22" stroke="#11130f" strokeWidth="8" strokeLinejoin="round" />
      </> : <>
        <rect x="77" y="79" width="206" height="185" rx="29" fill="#a8b9ff" stroke="#11130f" strokeWidth="9" />
        <path d="M106 117h149M106 218h149" stroke="#11130f" strokeWidth="5" strokeLinecap="round" opacity=".4" />
        <path d="M111 194l35-25 31 13 30-40 41 17" stroke="#073bff" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        <path d="m234 140 16 19-25 2" fill="#073bff" />
        <path d="M105 79V57h99" stroke="#11130f" strokeWidth="8" strokeLinecap="round" />
      </>}
      <ellipse cx="147" cy="246" rx="17" ry="23" fill="#fff" stroke="#11130f" strokeWidth="6" />
      <ellipse cx="211" cy="246" rx="17" ry="23" fill="#fff" stroke="#11130f" strokeWidth="6" />
      <g data-ai-pupils data-pupil-range="6"><circle cx="151" cy="250" r="7" fill="#11130f" /><circle cx="215" cy="250" r="7" fill="#11130f" /></g>
      <path d="M171 282q9 10 19 0" stroke="#11130f" strokeWidth="5" strokeLinecap="round" />
      <path d="M131 30l6 15m-42-3 13 10m135-25-6 15m39-1-13 10" stroke="#ff601c" strokeWidth="6" strokeLinecap="round" />
    </svg>
  </InteractiveMascot>;
}

function FilmSelection() {
  const films = allVideos.filter(video => video.category === "Clothing").slice(0, 4);
  return <section id="boutique-films" className="btq-section btq-films">
    <div className="btq-heading" data-ai-reveal><span className="btq-index">01 / SELECTED WORK</span><h2>Clothing in <em>motion.</em></h2><p>These films come from our <Link href="/video-gallery">video gallery</Link>. Watch the framing, movement and pacing, then tell us what feels right for your label. Your shoot will be planned around your own products and audience.</p></div>
    <div className="btq-film-grid" data-ai-sequence>{films.map((film, index) => <figure key={film.id} className="btq-film">
      <video controls playsInline preload="none" poster={film.poster} aria-label={`Play clothing film ${index + 1}`}><source src={film.src} type="video/mp4" />Your browser does not support video playback.</video>
      <figcaption><span>0{index + 1} / CLOTHING FILM</span><span>From the gallery <Play size={12} aria-hidden="true" /></span></figcaption>
    </figure>)}</div>
    <Link className="btq-text-link" href="/video-gallery">Explore the full video gallery <ArrowUpRight size={18} /></Link>
  </section>;
}

export function BoutiqueServicePage({ page }: { page: BoutiquePageContent }) {
  return <div className="studio-page btq-site"><HeaderNavigation /><StudioMotion><AiSeoMotion className={`btq-page btq-kind-${page.kind}`}>
    <main id="main-content">
      <section className="btq-hero" aria-labelledby="btq-title">
        <div className="btq-hero-copy" data-ai-sequence>
          <p className="btq-kicker">{page.eyebrow}</p>
          <h1 id="btq-title">{page.title}<br /><em>{page.accent}</em></h1>
          <p className="btq-lead">{page.intro}</p>
          <div className="btq-actions"><a className="btq-button" href="#enquire">Discuss your boutique <ArrowUpRight size={19} /></a><a className="btq-secondary" href={page.kind === "film" ? "#boutique-films" : "#services"}>{page.kind === "film" ? "See clothing films" : "Explore the channels"} <ArrowDownRight size={18} /></a></div>
        </div>
        <div className="btq-hero-art" data-ai-scene><span className="btq-art-label">{page.kind === "film" ? "FRAME / FEELING / FIT" : "DISCOVER / DESIRE / DEMAND"}</span><BoutiqueMascot kind={page.kind} /><span className="btq-art-stamp">MADE FOR<br />YOUR LABEL ✳</span></div>
        <p className="btq-hero-foot">{page.promise}</p>
      </section>

      <div className="btq-strip" aria-label="Service focus">{page.tags.map((tag, index) => <span key={tag}><b>0{index + 1}</b> {tag}</span>)}</div>

      <section className="btq-section btq-situation" id="approach"><div className="btq-situation-art" data-ai-scene><span className="btq-situation-icon">{page.kind === "film" ? <Film size={120} strokeWidth={1.2} /> : <Megaphone size={120} strokeWidth={1.2} />}</span><span>YOUR BOUTIQUE<br />HAS A STORY.</span></div><div data-ai-reveal><span className="btq-index">THE BUYER QUESTION</span><h2>{page.situationTitle}</h2><p>{page.situation}</p><p>{page.situationDetail}</p><a className="btq-text-link" href="#enquire">Talk through your goals <ArrowUpRight size={18} /></a></div></section>

      {page.kind === "film" && <FilmSelection />}

      <section className="btq-section btq-services" id="services"><div className="btq-heading" data-ai-reveal><span className="btq-index">{page.kind === "film" ? "02" : "01"} / THE WORK</span><h2>{page.servicesTitle}</h2><p>{page.servicesIntro}</p></div><div className="btq-card-grid" data-ai-sequence>{page.services.map((item, index) => <article className="btq-card" key={item.title}><span>0{index + 1} / SERVICE</span><h3>{item.title}</h3><p>{item.body}</p>{item.href && <Link className="btq-card-link" href={item.href}>{item.linkLabel || `Explore ${item.title.toLowerCase()}`} <ArrowUpRight size={14} /></Link>}<div><Check size={17} /><strong>{item.output}</strong></div></article>)}</div><a className="btq-inline-cta" href="#enquire">Build a scope that fits your boutique <ArrowUpRight size={18} /></a></section>

      <section className="btq-banner" data-ai-reveal><span className="btq-index">LET’S MAKE IT SPECIFIC</span><h2>{page.kind === "film" ? <>One collection.<br /><em>Many useful cuts.</em></> : <>The right channels.<br /><em>One joined-up plan.</em></>}</h2><p>{page.kind === "film" ? "Tell us the collection, launch date and where the footage will appear. We will suggest a shoot and edit plan instead of a generic package." : "Tell us what you sell, where customers buy and what has already been tried. We will recommend a channel mix that matches the stage of your boutique."}</p><a className="btq-button btq-button-light" href="#enquire">Get a tailored proposal <ArrowUpRight size={19} /></a></section>

      <section className="btq-section btq-process" id="process"><div className="btq-heading" data-ai-reveal><span className="btq-index">{page.kind === "film" ? "03" : "02"} / HOW IT WORKS</span><h2>{page.planningTitle}</h2><p>{page.planningIntro}</p></div><div className="btq-step-grid" data-ai-sequence>{page.steps.map((step, index) => <article key={step.title}><span className="btq-step-number">0{index + 1}</span><h3>{step.title}</h3><p>{step.body}</p><strong>{step.output}</strong></article>)}</div></section>

      <section className="btq-section btq-investment" id="investment"><div data-ai-reveal><span className="btq-index">{page.kind === "film" ? "04" : "03"} / BEFORE YOU COMMIT</span><h2>{page.investmentTitle}</h2><p>{page.investment[0]}</p><p>{page.investment[1]}</p><a className="btq-text-link" href="#enquire">Ask for a scoped quote <ArrowUpRight size={18} /></a></div><div className="btq-investment-note" data-ai-scene><span>CHECK THE FIT</span><h3>{page.comparisonTitle}</h3><ul>{page.comparison.map(item => <li key={item}><Check size={17} />{item}</li>)}</ul></div></section>

      <section className="btq-section btq-faq" id="questions"><div className="btq-heading" data-ai-reveal><span className="btq-index">{page.kind === "film" ? "05" : "04"} / GOOD QUESTIONS</span><h2>Before we <em>begin.</em></h2><p>Practical answers to help you decide whether this is the right next step.</p></div><div className="btq-faq-list">{page.faqs.map((faq, index) => <details key={faq.question}><summary><span>0{index + 1}</span>{faq.question}<b aria-hidden="true">+</b></summary><p>{faq.answer}</p></details>)}</div></section>

      <section className="btq-section btq-enquire" id="enquire"><div className="btq-enquire-copy" data-ai-reveal><span className="btq-index">SEND THE BRIEF</span><h2>Let’s make your boutique <em>hard to ignore.</em></h2><p>{page.kind === "film" ? "Share your products, launch date, desired formats and any visual references. We will discuss a practical production scope and what you would receive." : "Share your product range, target locations, current channels and sales goal. We will discuss where the biggest gaps are and what support makes sense."}</p><BoutiqueMascot kind={page.kind} /></div><div className="btq-form-wrap"><ContactForm inquiry={page.inquiry} /></div></section>

      <section className="btq-section btq-related"><span className="btq-index">KEEP EXPLORING</span><h2>Related <em>services.</em></h2><div>{page.related.map(link => <Link href={link.href} key={link.href}><strong>{link.label} <ArrowUpRight size={18} /></strong><span>{link.body}</span></Link>)}</div></section>
    </main>
  </AiSeoMotion></StudioMotion><BrandFooterBanner showEyebrow={false} /></div>;
}
