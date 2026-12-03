"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion, useInView, useSpring } from "framer-motion";
import { useStudioMotion } from "./StudioMotion";
import styles from "./interactive-mascot.module.css";

/** Decorative artwork only: controls and text must stay outside the moving layer. */
export function InteractiveMascot({ children, strength = 22 }: { children: ReactNode; strength?: number }) {
  const root = useRef<HTMLDivElement>(null);
  const visible = useInView(root, { margin: "80px" });
  const { enabled } = useStudioMotion();
  const x = useSpring(0, { stiffness: 180, damping: 23, mass: .7 });
  const y = useSpring(0, { stiffness: 180, damping: 23, mass: .7 });
  const tilt = useSpring(0, { stiffness: 150, damping: 24 });
  const lookX = useSpring(0, { stiffness: 230, damping: 25 });
  const lookY = useSpring(0, { stiffness: 230, damping: 25 });

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const pupils = [...element.querySelectorAll<SVGGElement>("[data-ai-pupils]")];
    const paintEyes = () => pupils.forEach(group => {
      const travel = Number(group.dataset.pupilRange || 5);
      group.setAttribute("transform", `translate(${lookX.get() * travel} ${lookY.get() * travel})`);
    });
    const reset = () => { x.set(0); y.set(0); tilt.set(0); lookX.set(0); lookY.set(0); };
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!enabled || !visible || !pointer.matches) {
      [x, y, tilt, lookX, lookY].forEach(value => value.jump(0));
      pupils.forEach(group => group.removeAttribute("transform"));
      return;
    }

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const bounds = element.getBoundingClientRect();
      // Subtract the current displacement to avoid a self-chasing feedback loop.
      const dx = event.clientX - (bounds.left + bounds.width / 2 - x.get());
      const dy = event.clientY - (bounds.top + bounds.height * .43 - y.get());
      const distance = Math.hypot(dx, dy);
      const eyeDistance = Math.max(130, distance);
      lookX.set(dx / eyeDistance);
      lookY.set(dy / eyeDistance);
      const radius = Math.min(360, Math.max(130, bounds.width * .55 + 75));
      const force = Math.pow(Math.max(0, 1 - distance / radius), 1.3) * strength;
      x.set(-dx / Math.max(1, distance) * force);
      y.set(-dy / Math.max(1, distance) * force);
      tilt.set(-dx / Math.max(1, distance) * force * .11);
    };
    const stopX = lookX.on("change", paintEyes);
    const stopY = lookY.on("change", paintEyes);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("blur", reset);
    document.addEventListener("pointerleave", reset);
    return () => {
      stopX(); stopY(); reset();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", reset);
      document.removeEventListener("pointerleave", reset);
      pupils.forEach(group => group.removeAttribute("transform"));
    };
  }, [enabled, visible, strength, x, y, tilt, lookX, lookY]);

  return <motion.div ref={root} className={styles.surface} data-mascot-interactive data-motion={enabled ? "on" : "off"} style={{ x, y, rotate: tilt }}>{children}</motion.div>;
}
