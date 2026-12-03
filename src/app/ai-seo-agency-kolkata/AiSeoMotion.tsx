"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useStudioMotion } from "@/components/studio/StudioMotion";

export function AiSeoMotion({ children, className }: { children: ReactNode; className: string }) {
  const root = useRef<HTMLDivElement>(null);
  const seen = useRef(new WeakSet<Element>());
  const { enabled } = useStudioMotion();

  useEffect(() => {
    const page = root.current;
    if (!page || !enabled || !("IntersectionObserver" in window)) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;

    const completed = seen.current;
    const playing = new Set<Element>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting || preference.matches) continue;

        const element = entry.target;
        observer.unobserve(element);
        completed.add(element);
        element.setAttribute("data-ai-playing", "");
        playing.add(element);
      }
    }, { threshold: 0.12 });

    for (const element of page.querySelectorAll("[data-ai-reveal], [data-ai-scene], [data-ai-sequence]")) {
      if (!completed.has(element)) observer.observe(element);
    }

    return () => {
      observer.disconnect();
      playing.forEach(element => element.removeAttribute("data-ai-playing"));
    };
  }, [enabled]);

  return <div ref={root} className={className}>{children}</div>;
}
