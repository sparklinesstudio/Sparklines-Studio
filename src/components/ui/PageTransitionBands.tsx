"use client";

import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import styles from "./page-transition-bands.module.css";

function TransitionGlyph({ index }: { index: number }) {
  if (index === 1) return <svg className={styles.eyes} viewBox="0 0 120 110" fill="none" aria-hidden="true"><path d="M2 28Q60-26 118 28 60 82 2 28ZM2 82Q60 28 118 82 60 136 2 82Z" fill="currentColor" /><circle cx="60" cy="28" r="16" fill="var(--band-bg)" /><circle cx="60" cy="82" r="16" fill="var(--band-bg)" /></svg>;
  if (index === 2) return <svg className={styles.spinner} viewBox="0 0 100 100" aria-hidden="true">{Array.from({ length: 8 }, (_, i) => <circle key={i} cx={50 + 36 * Math.cos(i * Math.PI / 4)} cy={50 + 36 * Math.sin(i * Math.PI / 4)} r="7" fill="currentColor" />)}</svg>;
  return <svg className={styles.spark} viewBox="0 0 100 100" aria-hidden="true"><path d="m50 0 9 29 24-20-12 29 29 12-29 9 20 24-29-12L50 100l-9-29-24 20 12-29L0 50l29-9L9 17l29 12Z" fill="currentColor" /><circle cx="50" cy="50" r="15" fill="var(--band-dot)" /></svg>;
}

export function PageTransitionBands({ state, color, accentColor, duration, stagger, wedding = false }: { state: "covering" | "covered" | "revealing"; color: string; accentColor: string; duration: number; stagger: number; wedding?: boolean }) {
  const bands = [
    { word: wedding ? "TOGETHER" : "IDENTITY", background: wedding ? "#faf4e8" : "#f3f3ef", foreground: wedding ? "#651d2c" : "#11130f", tilt: -3 },
    { word: wedding ? "ALWAYS" : "SPEED", background: accentColor, foreground: wedding ? "#efc566" : "#fff1e6", tilt: 3 },
    { word: wedding ? "FOREVER" : "SALES", background: color, foreground: wedding ? "#faf4e8" : "#e4e9ff", tilt: -2 },
  ];

  return <div className={styles.overlay} data-page-transition={state} aria-hidden="true">
    {bands.map((band, index) => <motion.div key={band.word} className={styles.row}
      initial={{ x: index % 2 ? "120%" : "-120%" }}
      animate={{ x: state === "revealing" ? (index % 2 ? "-120%" : "120%") : "0%" }}
      transition={{ duration, delay: (state === "revealing" ? 2 - index : index) * stagger, ease: [.76, 0, .24, 1] }}
      style={{ top: `${index * 33.333 - 8}%`, zIndex: index + 1 }}>
      <div className={styles.band} style={{ "--band-bg": band.background, "--band-dot": accentColor, background: band.background, color: band.foreground, transform: `rotate(${band.tilt}deg)` } as CSSProperties}>
        <div className={styles.track}>{[0, 1].map(copy => <div className={styles.repeat} key={copy}>{[0, 1].map(item => <span key={item}>{band.word}<TransitionGlyph index={index} /></span>)}</div>)}</div>
      </div>
    </motion.div>)}
  </div>;
}
