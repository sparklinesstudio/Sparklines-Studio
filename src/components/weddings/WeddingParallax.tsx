"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useStudioMotion } from "@/components/studio/StudioMotion";
import styles from "./wedding-experience.module.css";

// Motion enhancement changes the scroll story's height after hydration. Restore
// an initial hash destination after fonts and layout settle, unless the reader
// has already started scrolling. Later motion toggles don't move the reader.
export function WeddingAnchorSync() {
  const pathname = usePathname();
  useEffect(() => {
    if (!window.location.hash) return;
    let cancelled = false;
    let outer = 0;
    let inner = 0;
    const cancel = () => { cancelled = true; };
    window.addEventListener("wheel", cancel, { passive: true, once: true });
    window.addEventListener("touchmove", cancel, { passive: true, once: true });
    void document.fonts.ready.then(() => {
      outer = requestAnimationFrame(() => {
        inner = requestAnimationFrame(() => {
          if (cancelled) return;
          try { document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView({ behavior: "instant" }); } catch { /* Leave malformed hashes to native navigation. */ }
        });
      });
    });
    return () => { cancelled = true; cancelAnimationFrame(outer); cancelAnimationFrame(inner); window.removeEventListener("wheel", cancel); window.removeEventListener("touchmove", cancel); };
  }, [pathname]);
  return null;
}

export function WeddingParallax({ children, className = "", distance = 55, rotate = 0, style }: { children: ReactNode; className?: string; distance?: number; rotate?: number; style?: CSSProperties }) {
  const target = useRef<HTMLDivElement>(null);
  const { enabled } = useStudioMotion();
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 130, damping: 30, mass: .35 });
  const y = useTransform(progress, [0, 1], [distance, -distance]);
  const turn = useTransform(progress, [0, 1], [-rotate, rotate]);
  return <motion.div ref={target} className={className} style={{ ...style, ...(enabled ? { y, rotate: turn } : {}) }}>{children}</motion.div>;
}

export function WeddingSticker({ variant = "flower", className = "", label }: { variant?: "flower" | "camera" | "heart" | "bow" | "doves"; className?: string; label?: string }) {
  return <WeddingParallax className={`${styles.sticker} ${styles[variant]} ${className}`} distance={35} rotate={9}>
    <div className={styles.stickerFloat} aria-hidden="true"><svg viewBox="0 0 160 160" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {variant === "flower" && <>{Array.from({ length: 8 }, (_, i) => <path key={i} d="M80 71C45 52 57 21 80 12c23 9 35 40 0 59Z" transform={`rotate(${i * 45} 80 80)`} fill="currentColor" stroke="var(--sticker-outline, #faf4e8)" />)}<circle cx="80" cy="80" r="18" fill="var(--sticker-outline, #faf4e8)" /><circle cx="80" cy="80" r="10" /></>}
      {variant === "camera" && <><path d="m44 45 12-16h48l12 16h22v80H22V45Z" fill="#faf4e8" /><circle cx="80" cy="84" r="30" fill="#efc566" /><circle cx="80" cy="84" r="22" /><path d="M72 68a18 18 0 0 1 24 14M31 57h16m72 1h10M29 118h102" /><circle cx="120" cy="68" r="4" /><path className={styles.cameraFlash} d="m124 15 3 11 11 3-11 3-3 11-3-11-11-3 11-3Z" fill="#efc566" /></>}
      {variant === "heart" && <><path d="M80 132C29 101 17 78 27 53c11-29 43-27 53-4 10-23 42-25 53 4 10 25-2 48-53 79Z" fill="#a52c30" stroke="#faf4e8" strokeWidth="5" /><path d="M46 53c-7 4-9 12-7 20" stroke="#faf4e8" /><path d="m110 20 2 8 8 2-8 2-2 8-2-8-8-2 8-2Z" fill="#efc566" /></>}
      {variant === "bow" && <><path d="M78 72C38 7 5 45 25 73c11 17 34 15 53-1Zm4 0c40-65 73-27 53 1-11 17-34 15-53-1Z" fill="#a52c30" stroke="#faf4e8" strokeWidth="3" /><path d="M73 81 42 142l-5-25-23 3 48-45m25 6 31 61 5-25 23 3-48-45" fill="#a52c30" stroke="#faf4e8" strokeWidth="3" /><ellipse cx="80" cy="75" rx="13" ry="17" fill="#651d2c" stroke="#faf4e8" strokeWidth="2" /><path d="m31 55 35 16m62-16L94 71" stroke="#efc566" /></>}
      {variant === "doves" && <><path d="M76 89C44 47 30 54 17 36c-1 31 14 42 28 51-23-1-28 13-30 27 24-11 41-3 55-15l8-3m6-7c32-42 46-35 59-53 1 31-14 42-28 51 23-1 28 13 30 27-24-11-41-3-55-15l-8-3" fill="#faf4e8" /><path d="M80 83c-12-14-23-4-16 5l16 13 16-13c7-9-4-19-16-5Z" fill="#a52c30" /><path d="m54 105-8 16m60-16 8 16" /><circle cx="65" cy="82" r="1.5" fill="currentColor" /><circle cx="95" cy="82" r="1.5" fill="currentColor" /></>}
    </svg></div>{label && <span>{label}</span>}
  </WeddingParallax>;
}
