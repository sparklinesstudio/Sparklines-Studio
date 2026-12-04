import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { HeaderNavigation } from "@/components/Home Page Components/HeaderNavigation";
import { BrandFooterBanner } from "@/components/Home Page Components/BrandFooterBanner";
import { StructuredData } from "@/components/seo/StructuredData";
import { StudioMotion, MotionSwitch } from "@/components/studio/StudioMotion";
import { ContactForm } from "@/components/studio/ContactForm";
import { InteractiveMascot } from "@/components/studio/InteractiveMascot";
import { MascotFace, GlovedArm, SneakerLeg } from "@/components/studio/SearchMascotParts";
import { serviceGraph } from "@/lib/structuredData";
import { findServiceInquiry } from "@/lib/serviceInquiry";
import "./specialist-seo.css";

export type SpecialistSeoContent = {
  slug: string; title: string; description: string; eyebrow: string; lead: string;
  problem: string; approach: string;
  deliverables: { title: string; body: string; output: string }[];
  fit: string[]; price: string; process: string[];
  faqs: [string, string][]; links: { href: string; label: string; body: string }[];
};

function SearchCharacter({ variant = 0 }: { variant?: number }) {
  return <InteractiveMascot strength={variant ? 14 : 22}><svg viewBox="0 0 260 230" role="img" aria-label="A friendly search character with moving eyes" fill="none">
    <ellipse cx="130" cy="213" rx="76" ry="7" fill="#11130f" opacity=".12" />
    <SneakerLeg transform="translate(101 165) scale(-.72 .75)" />
    <SneakerLeg transform="translate(163 165) scale(.72 .75)" />
    <GlovedArm transform="translate(62 118) scale(-.72 .72)" />
    <GlovedArm transform="translate(195 108) scale(.72)" />
    <rect x="54" y="39" width="153" height="133" rx="30" fill={variant ? "#ff601c" : "#073bff"} stroke="#11130f" strokeWidth="3" />
    <rect x="70" y="55" width="121" height="95" rx="22" fill="#fff6df" stroke="#11130f" strokeWidth="2" />
    <MascotFace transform="translate(130 100) scale(.9)" />
    <path d="M76 152h105" stroke="#11130f" strokeWidth="2" />
  </svg></InteractiveMascot>;
}

export function SpecialistSeoPage({ content }: { content: SpecialistSeoContent }) {
  const { slug, title, description, eyebrow, lead, problem, approach, deliverables, fit, price, process, faqs, links } = content;
  const faqData = faqs.map(([question, answer]) => ({ question, answer }));
  return <StudioMotion><div className="specialist-seo">
    <HeaderNavigation />
    <main id="main-content">
      <StructuredData data={serviceGraph({ slug, name: title, title, description, faqs: faqData })} />
      <section className="specialist-hero" aria-labelledby="specialist-title">
        <div className="specialist-hero-copy"><span className="specialist-label">{eyebrow}</span><h1 id="specialist-title">{title}</h1><p>{lead}</p><div className="specialist-actions"><a className="specialist-button" href="#enquiry">Request a proposal <ArrowUpRight size={18} /></a><a href="#scope">Explore the scope ↓</a></div></div>
        <div className="specialist-hero-art"><SearchCharacter /><span>SEARCH THAT HELPS THE RIGHT BUYER DECIDE</span></div>
        <div className="specialist-motion"><MotionSwitch /></div>
      </section>
      <section className="specialist-story specialist-section"><div className="specialist-scene"><SearchCharacter variant={1} /></div><div><span className="specialist-label">THE BUYING QUESTION</span><h2>Make the next decision <em>easier.</em></h2><p>{problem}</p><p>{approach}</p><a href="#enquiry">Discuss your search goals <ArrowUpRight size={17} /></a></div></section>
      <section id="scope" className="specialist-scope specialist-section"><div className="specialist-section-head"><h2>What the work <em>can include.</em></h2><p>The proposal names the priority pages, deliverables, owners and review points.</p></div><div className="specialist-cards">{deliverables.map((item, index) => <article key={item.title}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.body}</p><strong><Check size={16} /> {item.output}</strong></article>)}</div><a className="specialist-button specialist-light" href="#enquiry">Scope my project <ArrowUpRight size={18} /></a></section>
      <section className="specialist-fit specialist-section"><div><h2>When does this <em>make sense?</em></h2><ul>{fit.map(item => <li key={item}><Check size={17} />{item}</li>)}</ul></div><div className="specialist-price"><span className="specialist-label">COST & TIMING</span><h3>What affects the fee?</h3><p>{price}</p><a href="#enquiry">Get a scoped quote <ArrowUpRight size={17} /></a></div></section>
      <section className="specialist-process specialist-section"><h2>From audit <em>to action.</em></h2><ol>{process.map((item, index) => <li key={item}><span>0{index + 1}</span><p>{item}</p></li>)}</ol></section>
      <section className="specialist-faq specialist-section"><h2>Questions before <em>we start.</em></h2><div>{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></section>
      <nav className="specialist-related specialist-section" aria-label="Related services"><h2>Related <em>work.</em></h2><div>{links.map(link => <Link key={link.href} href={link.href}><strong>{link.label}<ArrowUpRight size={18} /></strong><span>{link.body}</span></Link>)}</div></nav>
      <section id="enquiry" className="specialist-enquiry specialist-section"><div><span className="specialist-label">START A CONVERSATION</span><h2>Tell us what you <em>need to grow.</em></h2><p>Share your website, target customers, priority services or product use cases, and what counts as a good enquiry. We’ll review the brief and discuss an appropriate scope.</p></div><div className="specialist-form"><h3>Request a {title} proposal</h3><ContactForm inquiry={findServiceInquiry(slug)} showInquiryIntro={false} /></div></section>
    </main><BrandFooterBanner />
  </div></StudioMotion>;
}
