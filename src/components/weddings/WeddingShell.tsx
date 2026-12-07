import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { weddingCelebrations, weddingGallery, weddingHome, weddingHref, weddingPhotography, weddingVideography } from "@/data/weddings";
import { StudioMotion } from "@/components/studio/StudioMotion";
import { WeddingAnchorSync } from "./WeddingParallax";
import { WeddingNavigation } from "./WeddingNavigation";
import { WeddingMotion } from "./WeddingMotion";
import styles from "./weddings.module.css";

function WeddingBrand() {
  return <Link href={weddingHome} className={styles.brand} aria-label="Sparklines Weddings home"><Image src="/logo.png" alt="Sparklines Studio" width={3755} height={1113} className={styles.brandLogo} unoptimized /></Link>;
}

export function WeddingShell({ children }: { children: React.ReactNode }) {
  return <StudioMotion><div className={styles.page} data-wedding-root>
    <WeddingAnchorSync />
    <WeddingMotion />
    <a className={styles.skipLink} href="#main-content">Skip to content</a>
    <WeddingNavigation />
    {children}
    <footer className={styles.footer}>
      <div className={styles.footerTop}><WeddingBrand /><p>Wedding photography & films.<br /><em>Across India.</em></p><a href="#wedding-enquiry">Request a quote <ArrowUpRight size={19} aria-hidden="true" /></a></div>
      <nav className={styles.footerLinks} aria-label="Explore wedding services"><Link href={weddingPhotography}>Wedding photography</Link><Link href={weddingVideography}>Wedding videography</Link><Link href={weddingGallery}>Gallery</Link><Link href={weddingHome}>Wedding overview</Link>{weddingCelebrations.map(item => <Link key={item.slug} href={weddingHref(item)}>{item.name}</Link>)}</nav>
      <div className={styles.footerBottom}><span>© {new Date().getFullYear()} Sparklines Studio</span><div className={styles.footerPhones}><a href="tel:+919641861932">+91 96418 61932</a><a href="tel:+918101520236">+91 81015 20236</a></div></div>
    </footer>
  </div></StudioMotion>;
}
