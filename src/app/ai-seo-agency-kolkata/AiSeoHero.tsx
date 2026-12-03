import { ArrowDown, ArrowUpRight } from "lucide-react";
import { AiSeoMascot } from "@/components/studio/AiSeoArtwork";
import { MotionSwitch } from "@/components/studio/StudioMotion";
import styles from "./ai-seo-hero.module.css";
import pageStyles from "./ai-seo.module.css";

export function AiSeoHero() {
  return (
    <section className={styles.hero} aria-labelledby="ai-title" data-ai-scene>
      <div className={styles.copy}>
        <span className={styles.kicker}>Sparklines Studio / Search services</span>
        <h1 id="ai-title" className={styles.title}>
          <span>AI SEO <em>Agency</em></span>{" "}
          <span className={styles.city}>Kolkata</span>
        </h1>
        <p>What does AI tell buyers about your business? We test the questions people ask before they buy, trace the sources behind the answers and show you which pages to improve first.</p>
        <div className={styles.actions}>
          <a href="#ai-enquiry-form" className={pageStyles.cta}>Request an AI SEO proposal <ArrowUpRight size={18} aria-hidden="true" /></a>
          <a href="#ai-platforms" className={pageStyles.textLink}>See where buyers ask <ArrowDown size={16} aria-hidden="true" /></a>
        </div>
      </div>
      <div className={styles.artColumn}>
        <div className={styles.print}>
          <div className={styles.disc} aria-hidden="true" />
          <div className={styles.floor} aria-hidden="true" />
          <svg className={styles.printMarks} viewBox="0 0 540 440" fill="none" aria-hidden="true">
            <path d="M20 35V20h15 M505 20h15v15 M20 405v15h15 M505 420h15v-15" stroke="#dbe2ff" strokeWidth="1.5" />
            <g fill="#fff2cc"><path d="M79 76 Q82 96 100 99 Q82 102 79 122 Q76 102 58 99 Q76 96 79 76Z" /><path d="M448 241 Q450 253 462 255 Q450 257 448 270 Q446 257 434 255 Q446 253 448 241Z" /></g>
          </svg>
          <AiSeoMascot />
        </div>
        <div className={styles.motion}><MotionSwitch /></div>
      </div>
    </section>
  );
}
