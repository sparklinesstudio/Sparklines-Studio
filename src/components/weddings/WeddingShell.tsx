import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { weddingCelebrations, weddingHome, weddingHref } from "@/data/weddings";
import { MotionSwitch, StudioMotion } from "@/components/studio/StudioMotion";
import { WeddingAnchorSync } from "./WeddingParallax";
import styles from "./weddings.module.css";

function WeddingBrand() {
  return <Link href={weddingHome} className={styles.brand} aria-label="Sparklines Weddings home"><Image src="/logo.png" alt="Sparklines Studio" width={3755} height={1113} className={styles.brandLogo} unoptimized /></Link>;
}

export function WeddingShell({ children }: { children: React.ReactNode }) {
  return <StudioMotion><div className={styles.page}>
    <WeddingAnchorSync />
    <a className={styles.skipLink} href="#main-content">Skip to content</a>
    <div className={styles.topline}>Good stories deserve a forever frame. <span>Wedding photography & films · Across India</span></div>
    <header className={styles.header}>
      <WeddingBrand />
      <nav aria-label="Wedding navigation" className={styles.nav}>
        <Link href={`${weddingHome}#celebrations`}>The celebrations</Link>
        <Link href={`${weddingHome}#wedding-films`} className={styles.desktopNav}>The films</Link>
        <Link href={`${weddingHome}#wedding-photographs`} className={styles.desktopNav}>The photographs</Link>
      </nav>
      <a className={styles.headerCta} href="#wedding-enquiry">Tell us your date <ArrowUpRight size={16} aria-hidden="true" /></a>
    </header>
    {children}
    <footer className={styles.footer}>
      <div className={styles.footerTop}><WeddingBrand /><p>A Kolkata heart.<br /><em>An all-India love story.</em></p><a href="#wedding-enquiry">Let’s tell yours <ArrowUpRight size={19} aria-hidden="true" /></a></div>
      <nav className={styles.footerLinks} aria-label="Explore wedding celebrations"><Link href={weddingHome}>Wedding photography & films</Link>{weddingCelebrations.map(item => <Link key={item.slug} href={weddingHref(item)}>{item.name}</Link>)}</nav>
      <div className={styles.footerBottom}><span>© {new Date().getFullYear()} Sparklines Studio · Weddings, held close.</span><MotionSwitch /><a href="tel:+919641861932">+91 96418 61932</a></div>
    </footer>
  </div></StudioMotion>;
}
