import Link from "next/link";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { Reveal } from "@/components/studio/StudioMotion";
import { StructuredData } from "@/components/seo/StructuredData";
import { weddingCelebrations, weddingFaqs, weddingHome, weddingHref, relatedWeddingPages, type WeddingCelebration, type WeddingFaq } from "@/data/weddings";
import { weddingDescription, weddingGraph, weddingTitle } from "@/lib/weddingMetadata";
import { WeddingArtwork, WeddingFlower } from "./WeddingArtwork";
import { WeddingForm } from "./WeddingForm";
import { WeddingHero, WeddingChapterNav, WeddingMemoryScene, WeddingContextLinks } from "./WeddingExperience";
import { WeddingFilmCarousel, WeddingPhotoGallery, WeddingMediaLinks } from "./WeddingMedia";
import { WeddingScrollStory } from "./WeddingScrollStory";
import { WeddingParallax, WeddingSticker } from "./WeddingParallax";
import styles from "./weddings.module.css";

function Enquire({ children = "Let’s tell your story", light = false }: { children?: React.ReactNode; light?: boolean }) {
  return <a href="#wedding-enquiry" className={`${styles.button} ${light ? styles.buttonLight : ""}`}>{children}<ArrowUpRight size={17} aria-hidden="true" /></a>;
}

function Faqs({ faqs }: { faqs: readonly WeddingFaq[] }) {
  return <section className={`${styles.section} ${styles.faqSection}`} aria-labelledby="faq-heading">
    <Reveal><span className={styles.eyebrow}>A FEW THINGS YOU MIGHT BE WONDERING</span><h2 id="faq-heading">Before we say <em>hello.</em></h2><p>A little clarity for a very big occasion.</p></Reveal>
    <div className={styles.faqs}>{faqs.map(([question, answer]) => <details key={question}><summary>{question}<Plus size={18} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
  </section>;
}

function Enquiry({ celebration }: { celebration?: WeddingCelebration }) {
  return <section id="wedding-enquiry" className={`${styles.section} ${styles.enquiry}`} aria-labelledby="enquiry-heading">
    <Reveal className={styles.enquiryIntro}><WeddingFlower className={styles.enquiryFlower} /><span className={styles.eyebrow}>THE FIRST CHAPTER STARTS WITH HELLO</span><h2 id="enquiry-heading">A date.<br />A place.<br /><em>Your people.</em></h2><p>Tell us what you’re dreaming of. We’ll check our availability and put together a photography and film plan for your celebrations.</p><a href="tel:+919641861932">Prefer a conversation? <span>+91 96418 61932</span></a><a href="mailto:sparklinestudio.agency@gmail.com">Write to the wedding team <ArrowUpRight size={15} aria-hidden="true" /></a></Reveal>
    <WeddingForm key={celebration?.slug ?? "all-weddings"} inquiry={celebration?.slug ?? weddingHome.slice(1)} initialCelebration={celebration?.kind ? undefined : celebration?.name} />
  </section>;
}

function CelebrationCard({ item, index }: { item: WeddingCelebration; index: number }) {
  return <Link href={weddingHref(item)} className={`${styles.celebrationCard} ${styles[item.colour]}`}>
    <div className={styles.cardArt}><span className={styles.cardNumber}>CHAPTER {String(index + 1).padStart(2, "0")}</span><WeddingArtwork motif={item.motif} /><span className={styles.cardArrow}><ArrowUpRight size={19} aria-hidden="true" /></span></div>
    <div className={styles.cardCopy}><h3>{item.name}</h3><p>{item.phrase}</p><span>Explore photography & films <ArrowUpRight size={14} aria-hidden="true" /></span></div>
  </Link>;
}

function Process() {
  const steps = [
    ["First, we listen.", "Your dates, your traditions, your people and the way you want to remember it all."],
    ["Make it your own.", "An agreed team, event schedule, shot priorities and a clear photo and film proposal."],
    ["Be there. Be you.", "We coordinate the coverage so you can be present for the moments you’ve planned for."],
    ["Keep it forever.", "Your photographs and films, edited and delivered in the formats and timeline we agree."],
  ];
  return <section className={styles.section} aria-labelledby="process-heading"><Reveal className={styles.sectionHeading}><span className={styles.eyebrow}>FROM OUR FIRST HELLO TO YOUR FOREVER FRAMES</span><h2 id="process-heading">Something beautiful.<br /><em>Without the overwhelm.</em></h2></Reveal><ol className={styles.process}>{steps.map(([title, body], i) => <li key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{body}</p></li>)}</ol></section>;
}

function Investment() {
  return <section className={`${styles.section} ${styles.investment}`} aria-labelledby="investment-heading"><WeddingFlower className={styles.investmentFlower} /><Reveal><span className={styles.eyebrow}>YOUR WEDDING ISN’T ONE-SIZE-FITS-ALL</span><h2 id="investment-heading">Your celebrations.<br /><em>Your kind of coverage.</em></h2></Reveal><div><p>One intimate ceremony or a week of celebrations. Photography, films or the whole story. We quote around your events, hours, team size and travel.</p><p>Your proposal spells out the deliverables, editing, delivery dates, payment terms and what’s optional. Beautiful memories begin with a clear plan.</p><Enquire light>Ask for your wedding proposal</Enquire></div></section>;
}

export function WeddingLandingPage() {
  return <main id="main-content">
    <StructuredData id="wedding-service-schema" data={weddingGraph(weddingTitle, weddingDescription, weddingHome, weddingFaqs)} />
    <WeddingHero /><WeddingChapterNav />

    <div className={styles.ribbon} aria-label="Candid photography, cinematic wedding films and celebrations across India"><span>Candid photography</span><WeddingFlower /><span>Cinematic wedding films</span><WeddingFlower /><span>Every little celebration</span><WeddingFlower /><span>All across India</span></div>

    <WeddingMemoryScene /><WeddingFilmCarousel /><WeddingMediaLinks />

    <section id="celebrations" className={`${styles.section} ${styles.celebrations}`} aria-labelledby="celebrations-heading"><Reveal className={styles.sectionHeading}><div><span className={styles.eyebrow}>ONE LOVE STORY. SO MANY BEAUTIFUL CHAPTERS.</span><h2 id="celebrations-heading">From the first yes<br /><em>to the last dance.</em></h2></div><p>Photography and films for every celebration on your calendar. Choose a chapter. Make it yours.</p></Reveal><div className={styles.celebrationGrid}>{weddingCelebrations.filter(item => !item.kind).map((item, index) => <CelebrationCard key={item.slug} item={item} index={index} />)}</div></section>

    <section id="our-approach" className={`${styles.section} ${styles.approach}`} aria-labelledby="approach-heading"><WeddingParallax className={styles.approachArt} distance={45}><WeddingSticker variant="camera" className={styles.approachSticker} /><span>THE SPARKLINES WAY</span><h2 id="approach-heading">You live it.<br /><em>We keep it.</em></h2><p>Present in the moment.<br />Thoughtful behind the camera.</p></WeddingParallax><div className={styles.approachStories}><Reveal><span className={styles.eyebrow}>ROOM TO FEEL LIKE YOURSELVES</span><h3>Real moments, gently guided.</h3><p>A little direction when you need it. Space when you don’t. We make time for the portraits and stay attentive to the unplanned moments around them.</p></Reveal><Reveal><h3>Your traditions lead the way.</h3><p>Every family celebrates differently. We learn your rituals, listen to your priorities and plan with your family, officiant or wedding planner.</p></Reveal><Reveal><h3>A film with your heart in it.</h3><p>The voices, the atmosphere and the people behind the photographs. We discuss your film’s mood and scope before the celebration, so the edit has a story to follow.</p></Reveal></div></section>
    <WeddingScrollStory /><WeddingPhotoGallery />

    <section className={styles.section} aria-labelledby="keepsakes-heading"><Reveal className={styles.sectionHeading}><div><span className={styles.eyebrow}>FOR THE WAY YOU’LL REMEMBER</span><h2 id="keepsakes-heading">More than a gallery.<br /><em>A feeling to return to.</em></h2></div><p>Build your own collection of keepsakes. Your final selection and delivery schedule are agreed in your proposal.</p></Reveal><div className={styles.keepsakes}>{[
      ["01", "Photographs to hold close.", "Candid moments, considered portraits, family groups and the details you chose so carefully. A curated, edited digital gallery.", "Photography"],
      ["02", "Films to feel it all again.", "A story-led wedding highlights film, with longer event or ceremony edits available when included in your coverage plan.", "Wedding films"],
      ["03", "Little stories. Lasting keepsakes.", "Optional vertical edits, save-the-date films and printed albums. We agree the formats, selections and any additional costs together.", "The finishing touches"],
    ].map(([number, title, body, label]) => <article key={number}><span>{number} / {label}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>

    <section id="across-india" className={`${styles.section} ${styles.india}`} aria-labelledby="india-heading"><WeddingArtwork motif="palace" /><Reveal><span className={styles.eyebrow}>A KOLKATA HEART. AN ALL-INDIA LOVE STORY.</span><h2 id="india-heading">Wherever your<br /><em>forever begins.</em></h2><p>A hometown celebration. A palace weekend. A wedding by the sea. Tell us where in India you’re getting married and we’ll plan the team, travel and coverage around it.</p><div className={styles.destinations}><span>Rajasthan’s courtyards</span><span>Goa’s coastlines</span><span>Kerala’s greens</span><span>Your city. Your home.</span></div><p className={styles.indiaNote}>Enquiries welcome across India. Dates, travel, venue access and local permissions are confirmed before booking.</p><Link href={weddingHref(weddingCelebrations[7])} className={styles.textLink}>Planning a destination wedding? <ArrowUpRight size={17} aria-hidden="true" /></Link></Reveal></section>
    <Process /><Investment /><Faqs faqs={weddingFaqs} /><Enquiry />
  </main>;
}

export function WeddingCelebrationPage({ celebration }: { celebration: WeddingCelebration }) {
  const related = relatedWeddingPages(celebration);
  return <main id="main-content">
    <StructuredData id="wedding-service-schema" data={weddingGraph(celebration.title, celebration.description, weddingHref(celebration), celebration.faqs)} />
    <WeddingHero celebration={celebration} /><WeddingChapterNav current={celebration.slug} /><WeddingContextLinks celebration={celebration} />
    <div className={styles.ribbon}><span>Your rituals</span><WeddingFlower /><span>Your people</span><WeddingFlower /><span>Your kind of celebration</span><WeddingFlower /><span>All across India</span></div>
    <section className={styles.section} aria-labelledby="moments-heading"><Reveal className={styles.sectionHeading}><div><span className={styles.eyebrow}>THE LITTLE THINGS ARE THE BIG THINGS</span><h2 id="moments-heading">Here for every<br /><em>part of the feeling.</em></h2></div><p>{celebration.intro}</p></Reveal><div className={styles.keepsakes}>{celebration.moments.map(([title, body], i) => <article key={title}><span>0{i + 1} / IN THE FRAME</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>
    {celebration.slug.startsWith("cinematic") ? <WeddingFilmCarousel compact /> : <WeddingPhotoGallery group={celebration.slug.startsWith("haldi") ? "haldi" : "pre-wedding"} />}
    {celebration.slug.startsWith("haldi") && <WeddingFilmCarousel compact group="haldi" />}
    <section className={`${styles.section} ${styles.chapterPlan}`} aria-labelledby="plan-heading"><Reveal><span className={styles.eyebrow}>A LITTLE PLANNING. A LOT MORE PRESENCE.</span><h2 id="plan-heading">Make room<br /><em>for the moments.</em></h2><p>{celebration.planning}</p></Reveal><div className={styles.deliverablePanel}><Check size={25} aria-hidden="true" /><h3>What your story can include</h3><p>{celebration.deliverables}</p><p>We check availability for your city anywhere in India and confirm any travel or venue costs before booking.</p><Enquire>Build your coverage plan</Enquire></div></section>
    <WeddingMediaLinks /><Process /><Investment /><Faqs faqs={celebration.faqs} /><Enquiry celebration={celebration} />
    <section className={styles.section} aria-labelledby="related-heading"><Reveal className={styles.sectionHeading}><div><span className={styles.eyebrow}>THERE’S MORE TO YOUR LOVE STORY</span><h2 id="related-heading">The next<br /><em>beautiful chapter.</em></h2></div><Link href={weddingHome} className={styles.textLink}>All wedding photography & films <ArrowUpRight size={16} aria-hidden="true" /></Link></Reveal><div className={`${styles.celebrationGrid} ${styles.relatedGrid}`}>{related.map(item => <CelebrationCard key={item.slug} item={item} index={weddingCelebrations.indexOf(item)} />)}</div></section>
  </main>;
}
