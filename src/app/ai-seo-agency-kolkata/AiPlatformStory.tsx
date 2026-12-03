"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type RefObject } from "react";
import { cubicBezier, motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useStudioMotion } from "@/components/studio/StudioMotion";
import { InteractiveMascot } from "@/components/studio/InteractiveMascot";
import styles from "./ai-platform-story.module.css";

const platforms = [
  { name: "ChatGPT", file: "openai.svg", color: "#b9d9ca", turn: -8, scatterX: -.24, scatterY: -.04 },
  { name: "Gemini", file: "gemini-color.svg", color: "#e8edff", turn: 6, scatterX: -.04, scatterY: .17 },
  { name: "Grok", file: "grok.svg", color: "#ff8e58", turn: -5, scatterX: .21, scatterY: -.11 },
  { name: "Claude", file: "claude.svg", color: "#efd9c4", turn: 8, scatterX: -.12, scatterY: -.23 },
  { name: "Meta AI", file: "metaai-color.svg", color: "#cbd8ff", turn: -7, scatterX: .15, scatterY: .14 },
] as const;

type Point = { x: number; y: number };
type IconLayout = { size: number; start: Point; scatter: Point; end: Point; endScale: number; scatterScale: number };

function PlatformMark({ index }: { index: number }) {
  const platform = platforms[index];
  return <Image src={`/ai-platforms/${platform.file}`} alt="" width={80} height={80} className={styles.logo} />;
}

function TravellingIcon({ index, layout, progress }: { index: number; layout: IconLayout; progress: MotionValue<number> }) {
  const platform = platforms[index];
  const stops = [0, .12, .39 + index * .012, .66 + index * .012, .86 + index * .012, 1];
  const ease = cubicBezier(.45, 0, .2, 1);
  const x = useTransform(progress, stops, [layout.start.x, layout.start.x, layout.scatter.x, layout.end.x + (index % 2 ? -28 : 28), layout.end.x, layout.end.x], { ease });
  const y = useTransform(progress, stops, [layout.start.y, layout.start.y - 8, layout.scatter.y, layout.end.y + (index % 2 ? 24 : -24), layout.end.y, layout.end.y], { ease });
  const scale = useTransform(progress, stops, [1, 1.07, layout.scatterScale, layout.endScale * 1.14, layout.endScale, layout.endScale], { ease });
  const rotate = useTransform(progress, stops, [platform.turn, platform.turn * 1.3, -platform.turn * 2.8, platform.turn * .7, 0, 0], { ease });
  const labelOpacity = useTransform(progress, [0, .15, .29], [1, 1, 0]);

  return <motion.div className={styles.travellingIcon} style={{ x, y, scale, rotate, width: layout.size, height: layout.size }} aria-hidden="true">
    <InteractiveMascot strength={12}><div className={styles.tile} style={{ background: platform.color }}><PlatformMark index={index} /></div></InteractiveMascot>
    <motion.span className={styles.tileLabel} style={{ opacity: labelOpacity }}>{platform.name}</motion.span>
  </motion.div>;
}

function PlatformPhrase({ index, progress, animated }: { index: number; progress: MotionValue<number>; animated: boolean }) {
  const platform = platforms[index];
  const opacity = useTransform(progress, [.48 + index * .035, .67 + index * .035], [.15, 1]);
  return <motion.span className={styles.platformName} style={{ opacity: animated ? opacity : 1 }}>
    <span data-platform-slot className={styles.inlineSlot} style={{ background: platform.color }} aria-hidden="true"><PlatformMark index={index} /></span>
    {platform.name}{index < platforms.length - 2 ? ", " : index === platforms.length - 2 ? " & " : ". "}
  </motion.span>;
}

function useIconLayout(stage: RefObject<HTMLDivElement | null>, enabled: boolean) {
  const [layout, setLayout] = useState<IconLayout[] | null>(null);

  useEffect(() => {
    const element = stage.current;
    if (!element || !enabled) return;
    let active = true;
    let frame = 0;

    const measure = () => {
      if (!active) return;
      const bounds = element.getBoundingClientRect();
      const slots = element.querySelectorAll<HTMLElement>("[data-platform-slot]");
      const size = Math.min(150, Math.max(48, bounds.width * .12));
      setLayout(Array.from(slots, (slot, index) => {
        const target = slot.getBoundingClientRect();
        return {
          size,
          start: { x: bounds.width * (.1 + (index + .5) * .8 / 5) - size / 2, y: bounds.height * .73 - size / 2 },
          scatter: { x: bounds.width * (.5 + platforms[index].scatterX * 1.2) - size / 2, y: bounds.height * (.5 + platforms[index].scatterY * 1.2) - size / 2 },
          end: { x: target.left - bounds.left + target.width / 2 - size / 2, y: target.top - bounds.top + target.height / 2 - size / 2 },
          endScale: target.width / size,
          scatterScale: Math.min(.85, Math.max(.42, 60 / size)),
        };
      }));
    };
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(measure); };
    const observer = new ResizeObserver(schedule);
    observer.observe(element);
    element.querySelectorAll<HTMLElement>("[data-platform-slot]").forEach(slot => observer.observe(slot));
    void document.fonts.ready.then(schedule);
    schedule();
    return () => { active = false; cancelAnimationFrame(frame); observer.disconnect(); };
  }, [stage, enabled]);

  return layout;
}

export function AiPlatformStory() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const { enabled } = useStudioMotion();
  const layout = useIconLayout(stage, enabled);
  const animated = enabled && layout !== null;
  const rawProgress = useMotionValue(0);
  const progress = useSpring(rawProgress, { stiffness: 210, damping: 32, mass: .45, restDelta: .0001, restSpeed: .001 });

  useEffect(() => {
    const element = section.current;
    if (!element || !animated) return;
    let frame = 0;
    const measureProgress = () => {
      frame = 0;
      const bounds = element.getBoundingClientRect();
      const distance = Math.max(1, bounds.height - window.innerHeight);
      rawProgress.set(Math.min(1, Math.max(0, -bounds.top / distance)));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measureProgress); };
    // Measure the actual runway after enhancement and whenever its size changes.
    // This also handles restored scroll positions, font loading and mobile rotation.
    const observer = new ResizeObserver(schedule);
    observer.observe(element);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    schedule();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [animated, rawProgress]);
  const introOpacity = useTransform(progress, [0, .16, .33], [1, 1, 0]);
  const introY = useTransform(progress, [0, .33], [0, -45]);
  const storyOpacity = useTransform(progress, [.53, .79], [0, 1]);
  const footerOpacity = useTransform(progress, [.8, .91], [0, 1]);
  const footerVisibility = useTransform(progress, value => value >= .79 ? "visible" : "hidden");
  const closingY = useTransform(progress, [.64, .87], [24, 0]);
  const closingScale = useTransform(progress, [.64, .86, .94], [.96, 1.015, 1]);
  const orbitOpacity = useTransform(progress, [.1, .29, .57, .78], [0, .7, .7, 0]);

  return <section id="ai-platforms" ref={section} className={styles.section} data-animated={animated ? "true" : "false"} aria-labelledby="ai-platform-title">
    <div ref={stage} className={styles.stage}>
      {animated && <motion.svg className={styles.orbitLines} viewBox="0 0 1200 700" preserveAspectRatio="none" fill="none" style={{ opacity: orbitOpacity }} aria-hidden="true"><ellipse cx="600" cy="350" rx="390" ry="170" transform="rotate(-17 600 350)" /><ellipse cx="600" cy="350" rx="295" ry="250" transform="rotate(24 600 350)" /><path d="M180 465C390 110 840 565 1050 250" strokeDasharray="3 10" /></motion.svg>}
      <motion.div className={styles.intro} style={animated ? { opacity: introOpacity, y: introY } : { opacity: 1, y: 0 }}>
        <span className={styles.eyebrow}>THE NEXT CONVERSATION ABOUT YOUR BUSINESS</span>
        <h2 id="ai-platform-title">Your next customer<br /><em>is asking AI.</em></h2>
        <p>Different tools. Real buying questions. We help turn what you know into clear, useful information about what you do.</p>
      </motion.div>

      <div className={styles.story}>
        <motion.p className={styles.sentence} style={animated ? { opacity: storyOpacity } : { opacity: 1 }}>
          Your buyers ask{" "}
          {platforms.map((platform, index) => <PlatformPhrase key={platform.name} index={index} progress={progress} animated={animated} />)}
          <motion.span className={styles.closing} style={animated ? { y: closingY, scale: closingScale } : { y: 0, scale: 1 }}>Help them discover <em>you.</em></motion.span>
        </motion.p>
        <motion.div className={styles.storyFooter} style={animated ? { opacity: footerOpacity, visibility: footerVisibility } : { opacity: 1, visibility: "visible" }}>
          <p>A clearer offer. Evidence they can check. A reason to get in touch.</p>
          <a href="#ai-enquiry-form">Find my AI visibility gaps <ArrowUpRight size={18} aria-hidden="true" /></a>
        </motion.div>
      </div>

      {animated && layout.map((icon, index) => <TravellingIcon key={platforms[index].name} index={index} layout={icon} progress={progress} />)}
      {animated && <motion.div className={styles.scrollHint} style={{ opacity: introOpacity }} aria-hidden="true">SCROLL TO CONNECT THE DOTS <ArrowDown size={14} /></motion.div>}
      {animated && <div className={styles.progressRail} aria-hidden="true"><motion.span style={{ scaleX: progress }} /></div>}
    </div>
  </section>;
}
