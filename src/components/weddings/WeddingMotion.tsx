"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import { useStudioMotion } from "@/components/studio/StudioMotion";
import { weddingPhoto } from "@/data/weddingMedia";
import styles from "./wedding-editorial.module.css";

export function WeddingMotion() {
  const { enabled } = useStudioMotion();
  const pathname = usePathname();
  useEffect(() => {
    const main = document.querySelector<HTMLElement>("[data-wedding-root] main");
    if (!main || !enabled) return;
    const animations: Animation[] = [];
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        const words = element.querySelectorAll<HTMLElement>("[data-wedding-word]");
        const tile = element.hasAttribute("data-wedding-tile") || element.closest('[class*="serviceGrid"]');
        const photo = element.tagName === "IMG";
        if (words.length) words.forEach((word, index) => animations.push(word.animate([{ transform: "translateY(110%) rotate(4deg)", opacity: 0 }, { transform: "translateY(0) rotate(0deg)", opacity: 1 }], { duration: 850, delay: index * 48, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" })));
        else animations.push(element.animate(photo ? [{ clipPath: "inset(9% 5% 9% 5%)", transform: "scale(1.035)" }, { clipPath: "inset(0)", transform: "scale(1)" }] : [{ opacity: 0, transform: `translateY(${tile ? 42 : 28}px)` }, { opacity: 1, transform: "translateY(0)" }], { duration: photo ? 1100 : 800, delay: tile ? Array.from(element.parentElement?.children ?? []).indexOf(element) % 4 * 85 : 0, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }));
        observer.unobserve(element);
      }
    }, { threshold: .08, rootMargin: "0px 0px -30px 0px" });
    main.querySelectorAll<HTMLElement>("h1, h2, h3, p, [data-wedding-tile], [class*='serviceCard'], [data-wedding-photo-row], [class*='planning'] > img, [class*='budget'] > img, [class*='faqPhoto'] img").forEach(element => {
      if (!element.closest("form, dialog, [class*='masonryItem']") || element.hasAttribute("data-wedding-tile")) observer.observe(element);
    });
    return () => { observer.disconnect(); animations.forEach(animation => animation.cancel()); };
  }, [enabled, pathname]);
  return null;
}

export function WeddingTransition({ offset = 0 }: { offset?: number }) {
  const { enabled } = useStudioMotion();
  return <motion.div className={styles.transitionBand} aria-hidden="true" initial={false} whileInView={enabled ? { opacity: [0, 1], y: [28, 0] } : undefined} viewport={{ once: true, amount: .15 }} transition={{ duration: .85, ease: [.16, 1, .3, 1] }}><div className={styles.transitionRow}>{[weddingPhoto("pre-wedding", 11 + offset), weddingPhoto("haldi", 2 + offset), weddingPhoto("pre-wedding", 29 + offset)].map(photo => <Image key={photo.src} src={photo.src} alt="" width={photo.width} height={photo.height} style={{ flexGrow: photo.width / photo.height }} unoptimized loading="lazy" />)}</div></motion.div>;
}
