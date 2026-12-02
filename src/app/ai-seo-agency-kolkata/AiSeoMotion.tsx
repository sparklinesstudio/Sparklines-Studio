"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useStudioMotion } from "@/components/studio/StudioMotion";

const entrances = {
  content: { opacity: 0.5, translate: "0 18px" },
  artwork: { opacity: 0.5, translate: "0 16px", scale: "0.94", rotate: "-3deg" },
} satisfies Record<string, Keyframe>;

export function AiSeoMotion({ children, className }: { children: ReactNode; className: string }) {
  const root = useRef<HTMLDivElement>(null);
  const seen = useRef(new WeakSet<Element>());
  const { enabled } = useStudioMotion();

  useEffect(() => {
    const page = root.current;
    if (!page || !enabled || !("IntersectionObserver" in window) || !Element.prototype.animate) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;

    const completed = seen.current;
    const active = new Set<Animation>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting || preference.matches) continue;

        const element = entry.target;
        observer.unobserve(element);
        completed.add(element);
        if (element.contains(document.activeElement)) continue;

        const artwork = element.getAttribute("data-ai-reveal") === "artwork";
        const animation = element.animate(
          [artwork ? entrances.artwork : entrances.content, { opacity: 1, translate: "0 0", scale: "1", rotate: "0deg" }],
          { duration: artwork ? 650 : 470, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        );
        active.add(animation);
        animation.addEventListener("finish", () => active.delete(animation), { once: true });
      }
    }, { threshold: 0.12 });

    for (const element of page.querySelectorAll("[data-ai-reveal]")) {
      if (!completed.has(element)) observer.observe(element);
    }

    return () => {
      observer.disconnect();
      active.forEach(animation => animation.cancel());
    };
  }, [enabled]);

  return <div ref={root} className={className}>{children}</div>;
}
