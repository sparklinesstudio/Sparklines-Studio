import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { weddingHome, weddingCelebrations, weddingHref, type WeddingCelebration } from "@/data/weddings";
import { weddingHeroPhoto, weddingPhoto } from "@/data/weddingMedia";
import { WeddingFlower } from "./WeddingArtwork";
import { WeddingParallax, WeddingSticker } from "./WeddingParallax";
import styles from "./wedding-experience.module.css";

export function WeddingHero({ celebration }: { celebration?: WeddingCelebration }) {
  const photo = weddingHeroPhoto(celebration?.slug);
  const title = celebration?.title.replace(" in India", "");
  const showFilms = !celebration || celebration.slug.startsWith("cinematic");
  return <section className={`${styles.fullHero} ${celebration ? styles.chapterHero : ""}`} aria-labelledby="wedding-title">
    <WeddingParallax className={styles.heroBackground} distance={85}><Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} unoptimized preload /></WeddingParallax>
    <div className={styles.heroShade} />
    <div className={styles.heroTop}><span>PHOTOGRAPHS WITH FEELING. FILMS WITH SOUL.</span><span>ALL OF INDIA. ALL OF YOU.</span></div>
    <WeddingSticker variant="doves" className={styles.heroDoves} /><WeddingSticker variant="flower" className={styles.heroFlower} />
    <div className={styles.heroContent}><span className={styles.kicker}>{celebration ? "ANOTHER BEAUTIFUL CHAPTER OF YOUR LOVE STORY" : "FOR THE JOY. THE CHAOS. THE FOREVER."}</span><h1 id="wedding-title">{celebration ? title : <>Wedding video<br />& photo shoot</>}{" "}<em>in India.</em></h1><p>{celebration ? celebration.phrase : "You bring the love. We’ll keep the feeling."}</p><div className={styles.heroButtons}><a href="#wedding-enquiry">Tell us your story <ArrowUpRight size={17} /></a><a href={showFilms ? "#wedding-films" : "#wedding-photographs"}>{showFilms ? "Watch the love stories" : "Explore the photographs"} <ArrowDown size={16} /></a></div></div>
    <div className={styles.heroBottom}><span>HONEST MOMENTS.<br />BEAUTIFULLY REMEMBERED.</span><a href={celebration ? "#moments-heading" : "#our-love-notes"}>There’s more to the story <ArrowDown size={16} /></a><span>SCROLL SLOW.<br />FEEL EVERYTHING.</span></div>
    <div className={styles.heroPetals} aria-hidden="true">{Array.from({ length: 7 }, (_, i) => <span key={i} style={{ left: `${9 + i * 14}%`, animationDelay: `${i * -.7}s`, animationDuration: `${7 + i % 3}s` }} />)}</div>
  </section>;
}

export function WeddingMemoryScene() {
  const left = weddingPhoto("pre-wedding", 4);
  const right = weddingPhoto("haldi", 3);
  return <section id="our-love-notes" className={styles.memoryScene} aria-labelledby="memory-heading"><WeddingParallax className={`${styles.memoryPhoto} ${styles.memoryLeft}`} distance={65} rotate={5}><Image src={left.src} alt={left.alt} width={left.width} height={left.height} unoptimized loading="lazy" /><span>A stolen glance.</span></WeddingParallax><div className={styles.memoryWords}><WeddingFlower /><span className={styles.kicker}>THE BIG DAY. THE LITTLE EVERYTHING.</span><h2 id="memory-heading">The happy tears.<br />The haldi hands.<br /><em>Your kind of forever.</em></h2><p>A wedding is a hundred little stories happening at once. We’re here for the ones you planned, the ones you didn’t, and the people who make them matter.</p><span className={styles.handwritten}>With feeling, Sparklines.</span><WeddingSticker variant="heart" className={styles.memoryHeart} /></div><WeddingParallax className={`${styles.memoryPhoto} ${styles.memoryRight}`} distance={-45} rotate={-5}><Image src={right.src} alt={right.alt} width={right.width} height={right.height} unoptimized loading="lazy" /><span>A whole lot of happy.</span></WeddingParallax><WeddingSticker variant="camera" className={styles.memoryCamera} /></section>;
}

export function WeddingChapterNav({ current }: { current?: string }) {
  return <nav className={styles.chapterNav} aria-label="Your wedding chapters"><Link href={weddingHome} aria-current={!current ? "page" : undefined}>The whole story</Link>{weddingCelebrations.filter(item => !item.kind).map(item => <Link key={item.slug} href={weddingHref(item)} aria-current={item.slug === current ? "page" : undefined}>{item.name}</Link>)}</nav>;
}

export function WeddingContextLinks({ celebration }: { celebration: WeddingCelebration }) {
  const names = celebration.slug.startsWith("haldi") ? ["mehndi-photography-videography-india", "sangeet-photography-videography-india", "wedding-day-photography-videography-india"] : celebration.slug.startsWith("pre-wedding") ? ["engagement-photography-videography-india", "candid-wedding-photography-india", "cinematic-wedding-films-india"] : celebration.slug.startsWith("cinematic") ? ["pre-wedding-photo-video-shoot-india", "sangeet-photography-videography-india", "wedding-day-photography-videography-india"] : ["haldi-photography-videography-india", "pre-wedding-photo-video-shoot-india", "wedding-day-photography-videography-india"];
  const pages = names.filter(slug => slug !== celebration.slug).map(slug => weddingCelebrations.find(page => page.slug === slug)).filter((page): page is WeddingCelebration => !!page);
  return <aside className={styles.contextLinks}><span>MAKE IT A WHOLE LOVE STORY</span><p>Bring the same feeling to your {pages.map((page, i) => <span key={page.slug}>{i > 0 ? i === pages.length - 1 ? " and " : ", " : ""}<Link href={weddingHref(page)}>{page.name.toLowerCase()}</Link></span>)}. One considered plan, from the first celebration to the last.</p></aside>;
}
