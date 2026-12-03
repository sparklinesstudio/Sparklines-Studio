import { ArrowDown, ArrowUpRight } from "lucide-react";
import { AiSeoMascot } from "@/components/studio/AiSeoArtwork";
import { MotionSwitch } from "@/components/studio/StudioMotion";
import styles from "./ai-seo-hero.module.css";
import pageStyles from "./ai-seo.module.css";

export function AiSeoHero() {
  return <section className={styles.hero} aria-labelledby="ai-title">
    <div className={styles.heroStage} data-ai-scene>
      <div className={styles.heroKicker}><span>SPARKLINES STUDIO / AI SEARCH</span><span>HUMAN THINKING. NEW SEARCH.</span></div>
      <h1 id="ai-title" className={styles.heroTitle}>
        <span className={styles.heroLineOne}>AI SEO</span>{" "}
        <span className={styles.heroLineTwo}>Agency</span>{" "}
        <span className={styles.heroLineThree}>Kolkata</span>
      </h1>
      <div className={styles.heroCharacter}><AiSeoMascot /></div>
    </div>
    <div className={styles.heroAfter} data-ai-sequence>
      <p>Turn your expertise into the answers buyers look for. We connect technical SEO, useful content and brand clarity so your business is easier to discover, understand and contact.</p>
      <div className={styles.heroCtas}><a href="#ai-enquiry-form" className={pageStyles.cta}>Request an AI SEO proposal <ArrowUpRight size={19} aria-hidden="true" /></a><a href="#ai-platforms" className={pageStyles.textLink}>See where buyers ask <ArrowDown size={16} aria-hidden="true" /></a></div>
      <div className={styles.heroMotion}><MotionSwitch /></div>
    </div>
  </section>;
}
