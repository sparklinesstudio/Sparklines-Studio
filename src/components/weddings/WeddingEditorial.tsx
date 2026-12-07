import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import { AmbientVideo } from "@/components/studio/StudioMotion";
import { StructuredData } from "@/components/seo/StructuredData";
import { weddingCelebrations, weddingFaqs, weddingGallery, weddingHome, weddingHref, weddingPhotography, weddingVideography, relatedWeddingPages, type WeddingCelebration, type WeddingFaq } from "@/data/weddings";
import { weddingGalleryAssets, weddingHeroPhoto, weddingPhoto, weddingPhotos, weddingVideos, type WeddingGalleryAsset } from "@/data/weddingMedia";
import { weddingLandings, type WeddingDiscipline } from "@/data/weddingLandings";
import { weddingDescription, weddingGraph, weddingTitle } from "@/lib/weddingMetadata";
import { absoluteUrl, websiteId } from "@/lib/structuredData";
import { WeddingForm } from "./WeddingForm";
import { WeddingMasonry } from "./WeddingMasonry";
import { WeddingTransition } from "./WeddingMotion";
import { WeddingWords } from "./WeddingWords";
import { WeddingDepth } from "./WeddingDepth";
import styles from "./wedding-editorial.module.css";

function Photo({ index = 0, haldi = false, className = "" }: { index?: number; haldi?: boolean; className?: string }) {
  const photo = weddingPhoto(haldi ? "haldi" : "pre-wedding", index);
  return <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} style={{ flexGrow: photo.width / photo.height }} className={className} unoptimized loading="lazy" />;
}

function Cta({ children = "Get a wedding quote", light = false }: { children?: React.ReactNode; light?: boolean }) {
  return <a href="#wedding-enquiry" className={`${styles.cta} ${light ? styles.lightCta : ""}`}>{children}<ArrowUpRight size={17} aria-hidden="true" /></a>;
}

function PhotoStack({ kind }: { kind: WeddingDiscipline }) {
  const main = weddingPhoto("pre-wedding", kind === "photography" ? 4 : 27);
  const overlay = weddingPhoto("haldi", 3);
  return <div className={styles.photoStack} data-wedding-photo-stack><Image className={styles.stackMain} src={main.src} alt={main.alt} width={main.width} height={main.height} unoptimized loading="lazy" /><Image className={styles.stackOverlay} src={overlay.src} alt={overlay.alt} width={overlay.width} height={overlay.height} unoptimized loading="lazy" /></div>;
}

function Hero({ kind, celebration }: { kind?: WeddingDiscipline; celebration?: WeddingCelebration }) {
  const data = kind ? weddingLandings[kind] : null;
  const film = weddingVideos[kind === "videography" ? 2 : 0];
  const photo = weddingHeroPhoto(celebration?.slug);
  return <section className={styles.hero} aria-labelledby="wedding-title">
    {celebration ? <Image className={styles.heroMedia} src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} unoptimized preload /> : <AmbientVideo className={styles.heroMedia} src={film.src} poster={film.poster ?? photo.src} />}
    <div className={styles.heroGradient} />
    <div className={styles.heroCopy}><h1 id="wedding-title">{data ? <><WeddingWords text={kind === "photography" ? "Wedding Photoshoot" : "Wedding Videoshoot"} />{" "}<em><WeddingWords text="Company In India" /></em></> : celebration ? <WeddingWords text={celebration.title} /> : <><WeddingWords text="Wedding Photography" />{" "}<em><WeddingWords text="& Videography In India" /></em></>}</h1><p>{data?.hero ?? celebration?.intro ?? "Photography and films for your wedding, from the first celebration to the reception. Based in Kolkata. Available for shoots across India."}</p><div className={styles.heroActions}><Cta /><Link href={weddingGallery}>See our work <ArrowDown size={16} aria-hidden="true" /></Link></div></div>
    {!celebration && <div className={styles.heroMotion}><a href="#wedding-work">Explore our work <ArrowDown size={15} aria-hidden="true" /></a></div>}
  </section>;
}

export function WeddingEnquiry({ inquiry = weddingHome.slice(1), initialCelebration, coverage = "Photography & videography" }: { inquiry?: string; initialCelebration?: string; coverage?: string }) {
  const shoot = coverage === "Photography" ? "wedding photoshoot" : coverage === "Videography" ? "wedding videoshoot" : "wedding photography & films";
  return <section id="wedding-enquiry" className={`${styles.section} ${styles.enquiry}`} aria-labelledby="enquiry-heading">
    <WeddingDepth scene="enquiry" />
    <div className={styles.enquiryHeader}><h2 id="enquiry-heading">Let’s plan your{" "}<br /><em>{shoot}.</em></h2><div><p>Tell us where you’re celebrating, the events you need covered and your budget. We’ll check availability and call you to discuss a clear plan.</p><a href="tel:+919641861932">Prefer a conversation? +91 96418 61932 <ArrowUpRight size={15} aria-hidden="true" /></a></div></div>
    <div className={styles.enquiryLayout}><div className={styles.enquiryAside}><Photo index={19} /><div><h3>What happens next</h3><ol><li>We discuss your events, location and the coverage you need.</li><li>You receive a proposal with the team, deliverables and costs.</li></ol><p>We confirm your dates after the agreed booking process.</p></div></div><WeddingForm key={inquiry} inquiry={inquiry} initialCelebration={initialCelebration} coverage={coverage} /></div>
  </section>;
}

function Faqs({ faqs, kind }: { faqs: readonly WeddingFaq[]; kind?: WeddingDiscipline }) {
  return <section className={`${styles.section} ${styles.faqSection}`} aria-labelledby="faq-heading"><div className={styles.faqPhoto}><Photo index={kind === "videography" ? 35 : 8} /><h2 id="faq-heading">{kind === "photography" ? "Wedding photography questions." : kind === "videography" ? "Wedding videography questions." : "Wedding shoot questions."}</h2></div><div className={styles.faqs}>{faqs.map(([question, answer]) => <details key={question}><summary>{question}<Plus size={18} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div></section>;
}

function Services({ kind }: { kind?: WeddingDiscipline }) {
  return <section id="celebrations" className={`${styles.section} ${styles.services}`} aria-labelledby="services-heading"><div className={styles.sectionHeading}><h2 id="services-heading">{kind === "photography" ? "Photography for every wedding celebration." : kind === "videography" ? "Videography for every wedding celebration." : "Coverage for every wedding celebration."}</h2><p>From pre-wedding shoots and engagement to haldi, mehndi, sangeet and reception coverage. Book one event or plan your full wedding photography and videography with us.</p></div><div className={styles.serviceGrid}>{weddingCelebrations.filter(item => !item.kind).map((item, index) => <Link key={item.slug} href={weddingHref(item)} className={styles.serviceCard}><div><Photo index={index === 0 ? 3 : index * 7} haldi={index === 0} /></div><h3>{item.name}<ArrowUpRight size={18} aria-hidden="true" /></h3><p>{kind === "photography" ? "Photography" : kind === "videography" ? "Videography" : "Photography & video"}</p></Link>)}</div></section>;
}

function Work({ kind, assets, title }: { kind?: WeddingDiscipline; assets?: WeddingGalleryAsset[]; title?: string }) {
  const items = assets ?? (kind === "videography" ? weddingVideos : kind === "photography" ? weddingPhotos.filter((_, index) => index % 5 === 0) : weddingGalleryAssets.filter((asset, index) => asset.type === "video" || index % 8 === 0));
  return <section id="wedding-work" className={`${styles.section} ${styles.work}`} aria-labelledby="work-heading"><div className={styles.sectionHeading}><h2 id="work-heading">{title ?? (kind === "videography" ? "Cinematic wedding films & videos." : kind === "photography" ? "Candid wedding photography & pre-wedding shoots." : "Our wedding photography & films.")}</h2><div><p>{kind === "videography" ? "Watch our wedding films below. Use the sound control to listen; tap a playing film to pause." : "Couple portraits, pre-wedding photoshoots and haldi photography from our work. Open a photograph to see the full frame."}</p><Link href={weddingGallery} className={styles.textLink}>View the complete gallery <ArrowUpRight size={16} aria-hidden="true" /></Link></div></div><WeddingMasonry assets={items} /></section>;
}

function OtherDiscipline({ kind }: { kind: WeddingDiscipline }) {
  const photo = kind === "photography";
  return <section className={styles.otherService}><Photo index={photo ? 31 : 5} /><div><h2>{photo ? "Need a wedding film too?" : "Looking for wedding photography?"}</h2><p>{photo ? "Plan your photographers and filmmakers together, with a clear list of photographs, films and recordings." : "Add candid photographs, family portraits and bridal photography to your wedding coverage."}</p><Link className={`${styles.cta} ${styles.lightCta}`} href={photo ? weddingVideography : weddingPhotography}>{photo ? "Explore wedding videography" : "Explore wedding photography"}<ArrowUpRight size={17} aria-hidden="true" /></Link></div></section>;
}

export function WeddingDisciplinePage({ kind }: { kind: WeddingDiscipline }) {
  const data = weddingLandings[kind];
  return <main id="main-content"><StructuredData id="wedding-service-schema" data={weddingGraph(data.title, data.description, data.path, data.faqs, kind === "photography" ? "Wedding photography" : "Wedding videography")} /><Hero kind={kind} />
    <section className={`${styles.section} ${styles.intro} ${styles.introLanding}`} aria-labelledby="intro-heading"><WeddingDepth scene="intro" /><div className={styles.introCopy}><h2 id="intro-heading">{data.introTitle}</h2><p>{data.intro}</p>{data.details.map(([heading, body]) => <div className={styles.scope} key={heading}><h3>{heading}</h3><p>{body}</p></div>)}<Cta>Check availability</Cta></div><PhotoStack kind={kind} /></section>
    <WeddingTransition /><Services kind={kind} />
    <section className={`${styles.section} ${styles.planning}`} aria-labelledby="planning-heading"><div><h2 id="planning-heading">{data.planningTitle}</h2><p>{data.planning}</p><h3>Planning a destination wedding?</h3><p>Whether it’s a wedding in your hometown or a celebration in Rajasthan, Goa, Kerala or another part of India, we confirm the crew, travel and venue access before booking.</p><Link href="/weddings/destination-wedding-photography-videography-india" className={styles.textLink}>Destination wedding coverage <ArrowUpRight size={16} aria-hidden="true" /></Link></div><Photo index={kind === "photography" ? 23 : 42} /></section>
    <WeddingTransition offset={5} /><Work kind={kind} />
    <section className={`${styles.section} ${styles.budget}`} aria-labelledby="budget-heading"><Photo index={1} haldi /><div><h2 id="budget-heading">{kind === "photography" ? "Wedding photography packages & costs." : "Wedding videography packages & costs."}</h2><p>{data.pricing}</p><Cta>Discuss your budget</Cta></div></section>
    <WeddingEnquiry inquiry={data.path.slice(1)} coverage={kind === "photography" ? "Photography" : "Videography"} /><Faqs faqs={data.faqs} kind={kind} /><OtherDiscipline kind={kind} />
  </main>;
}

export function WeddingLandingPage() {
  return <main id="main-content"><StructuredData id="wedding-service-schema" data={weddingGraph(weddingTitle, weddingDescription, weddingHome, weddingFaqs)} /><Hero />
    <section className={`${styles.section} ${styles.overview}`} aria-labelledby="choose-heading"><h2 id="choose-heading">How would you like to<br /><em>remember your wedding?</em></h2><div>{(["photography", "videography"] as const).map((kind, index) => <Link href={weddingLandings[kind].path} key={kind}><Photo index={index * 20 + 7} /><div><h3>Wedding {kind}<ArrowUpRight size={21} aria-hidden="true" /></h3><p>{kind === "photography" ? "Candid moments, couple portraits and family photographs." : "Cinematic wedding films, ceremony recordings and reels."}</p></div></Link>)}</div></section>
    <Services /><Work /><WeddingEnquiry /><Faqs faqs={weddingFaqs} />
  </main>;
}

export function WeddingCelebrationPage({ celebration }: { celebration: WeddingCelebration }) {
  const related = relatedWeddingPages(celebration);
  const assets = celebration.slug.startsWith("cinematic") ? weddingVideos : weddingPhotos.filter(photo => celebration.slug.startsWith("haldi") ? photo.group === "haldi" : photo.group === "pre-wedding").filter((_, index) => index % 3 === 0);
  return <main id="main-content"><StructuredData id="wedding-service-schema" data={weddingGraph(celebration.title, celebration.description, weddingHref(celebration), celebration.faqs)} /><Hero celebration={celebration} />
    <section className={`${styles.section} ${styles.intro}`} aria-labelledby="coverage-heading"><div className={styles.introPhotos} data-wedding-photo-row><Photo index={11} /><Photo index={5} haldi /></div><div><h2 id="coverage-heading">What we can cover</h2>{celebration.moments.map(([title, body]) => <div className={styles.scope} key={title}><h3>{title}</h3><p>{body}</p></div>)}<div className={styles.inlineServices}><Link href={weddingPhotography}>Wedding photography <ArrowUpRight size={15} aria-hidden="true" /></Link><Link href={weddingVideography}>Wedding videography <ArrowUpRight size={15} aria-hidden="true" /></Link></div></div></section>
    <section className={`${styles.section} ${styles.planning}`} aria-labelledby="plan-heading"><div><h2 id="plan-heading">Plan your coverage</h2><p>{celebration.planning}</p><h3>Photographs, films and delivery</h3><p>{celebration.deliverables}</p><Cta /></div><Photo index={26} /></section><Work assets={assets} title={`${celebration.slug.startsWith("haldi") ? "Haldi" : "Wedding"} photography & films`} />
    <WeddingEnquiry inquiry={celebration.slug} initialCelebration={celebration.kind ? undefined : celebration.name} /><Faqs faqs={celebration.faqs} />
    <section className={`${styles.section} ${styles.related}`} aria-labelledby="related-heading"><h2 id="related-heading">Plan your other celebrations</h2><div className={styles.serviceGrid}>{related.map((item, index) => <Link key={item.slug} href={weddingHref(item)} className={styles.serviceCard}><div><Photo index={index * 16} haldi={item.slug.startsWith("haldi")} /></div><h3>{item.name}<ArrowUpRight size={17} aria-hidden="true" /></h3></Link>)}</div></section>
  </main>;
}

export function WeddingGalleryPage() {
  return <main id="main-content"><StructuredData id="wedding-gallery-schema" data={{ "@context": "https://schema.org", "@type": "CollectionPage", "@id": `${absoluteUrl(weddingGallery)}#webpage`, name: "Wedding Photography & Video Gallery", description: "Explore wedding films, pre-wedding photography and haldi celebrations by Sparklines Studio.", url: absoluteUrl(weddingGallery), isPartOf: { "@id": websiteId }, about: [{ "@type": "Thing", name: "Wedding photography" }, { "@type": "Thing", name: "Wedding videography" }] }} />
    <section className={`${styles.section} ${styles.galleryIntro}`}><h1>Wedding photography<br /><em>& video gallery.</em></h1><div><p>Our photographs and films, all in one place. Explore couple portraits, pre-wedding shoots and haldi celebrations. Open a photograph to see it in full, or play a film with sound.</p><p>{weddingPhotos.length} photographs · {weddingVideos.length} films</p><div className={styles.inlineServices}><Link href={weddingPhotography}>Photography <ArrowUpRight size={15} aria-hidden="true" /></Link><Link href={weddingVideography}>Videography <ArrowUpRight size={15} aria-hidden="true" /></Link></div></div></section>
    <section id="wedding-work" className={styles.galleryBody} aria-label="All wedding photographs and films"><WeddingMasonry assets={weddingGalleryAssets} /></section><WeddingEnquiry inquiry="wedding-gallery" />
  </main>;
}
