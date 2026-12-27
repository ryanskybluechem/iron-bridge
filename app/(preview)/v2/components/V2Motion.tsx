"use client";

import { useEffect } from "react";

/**
 * Architectural micro-motion controller for /v2.
 * - Single shared IntersectionObserver for all [data-v2-reveal] elements
 * - Progressive enhancement: only elements below the viewport on mount get
 *   armed to animate in; SSR and reduced-motion always stay 100% visible.
 * - Drives the 1.5px top scroll progress hairline via a single CSS var.
 */
export default function V2Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      root.classList.add("v2-entered");
      return;
    }

    // Trigger subtle hero entrance on the next frame
    const heroRaf = requestAnimationFrame(() => {
      root.classList.add("v2-entered");
    });

    // Scroll progress hairline
    let scrollRaf = 0;
    const updateProgress = () => {
      scrollRaf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
      root.style.setProperty("--v2-scroll", p.toFixed(4));
    };
    const onScroll = () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    // Arm below-the-fold reveal targets
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-v2-reveal]")
    );
    const pending: HTMLElement[] = [];

    for (const el of nodes) {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.94) {
        el.classList.add("v2-will-reveal");
        pending.push(el);
      } else {
        el.classList.add("v2-revealed");
      }
    }

    let io: IntersectionObserver | null = null;
    if (pending.length > 0 && typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
              const target = entry.target as HTMLElement;
              target.classList.remove("v2-will-reveal");
              target.classList.add("v2-revealed");
              io?.unobserve(target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.04 }
      );
      for (const el of pending) io.observe(el);
    }

    return () => {
      cancelAnimationFrame(heroRaf);
      cancelAnimationFrame(scrollRaf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      io?.disconnect();
    };
  }, []);

  return null;
}
