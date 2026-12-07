"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useStudioMotion } from "@/components/studio/StudioMotion";
import { weddingPhoto } from "@/data/weddingMedia";
import { WeddingSticker } from "./WeddingParallax";
import styles from "./wedding-experience.module.css";

function StoryPhoto({ index, progress, enabled }: { index: number; progress: MotionValue<number>; enabled: boolean }) {
  const photo = weddingPhoto(index === 1 ? "haldi" : "pre-wedding", [7, 5, 22][index]);
  const x = useTransform(progress, [0, .75, 1], [["-180%", "-145%", "-145%"], ["-50%", "-50%", "-50%"], ["80%", "45%", "45%"]][index]);
  const y = useTransform(progress, [0, .8, 1], [[110, 25, 25], [220, -5, -5], [80, 15, 15]][index]);
  const rotate = useTransform(progress, [0, .8], [[-22, -8], [10, 3], [25, 9]][index]);
  return <motion.figure className={styles.storyPhoto} style={enabled ? { x, y, rotate } : undefined}><Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} unoptimized loading="lazy" /><figcaption>{["The almost-missed moments.", "The gloriously messy ones.", "The forever favourites."][index]}</figcaption></motion.figure>;
}

export function WeddingScrollStory() {
  const target = useRef<HTMLElement>(null);
  const { enabled } = useStudioMotion();
  const { scrollYProgress } = useScroll({ target, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: .3 });
  return <section ref={target} className={`${styles.storyRunway} ${enabled ? styles.storyAnimated : styles.storyStatic}`} aria-labelledby="story-heading"><div className={styles.storyStage}><div className={styles.storyCopy}><span className={styles.kicker}>A THOUSAND LITTLE MOMENTS. ONE BEAUTIFUL STORY.</span><h2 id="story-heading">You live the day.<br /><em>We keep the feeling.</em></h2><a href="#wedding-enquiry">Let’s make it yours <ArrowUpRight size={16} /></a></div><div className={styles.storyPhotos}>{[0, 1, 2].map(index => <StoryPhoto key={index} index={index} progress={progress} enabled={enabled} />)}</div><WeddingSticker variant="flower" className={styles.storyFlower} /><WeddingSticker variant="bow" className={styles.storyBow} /><span className={styles.storyFootnote}>For the way you’ll remember it. And the way it felt.</span></div></section>;
}
