"use client";

import { useEffect } from "react";

/**
 * Lightweight micro-motion controller for /v2.
 * - Hero is always 100% visible at frame 0 (zero opacity: 0 delay).
 * - Single shared IntersectionObserver with generous preload margin so
 *   below-the-fold sections glide in before reaching eye level and never
 *   leave cards invisible when jumping to an anchor (#team, #case-study).
 * - Drives the 1.5px top scroll progress hairline via a single CSS var.
 */
export default function V2Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    // Scroll progress hairline + safety reveal sync on programmatic jumps
    let scrollRaf = 0;
    const pending = new Set<HTMLElement>();

    const revealEl = (el: HTMLElement) => {
      el.classList.remove("v2-will-reveal");
      el.classList.add("v2-revealed");
      pending.delete(el);
    };

    const syncVisible = () => {
      const limit = window.innerHeight + 120;
      for (const el of pending) {
        if (el.getBoundingClientRect().top <= limit) {
          revealEl(el);
        }
      }
    };

    const updateProgress = () => {
      scrollRaf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
      root.style.setProperty("--v2-scroll", p.toFixed(4));
      if (pending.size > 0) syncVisible();
    };

    const onScroll = () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(updateProgress);
    };

    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-v2-reveal]")
    );
    const foldLimit = window.innerHeight + 80;
    for (const el of nodes) {
      if (el.getBoundingClientRect().top > foldLimit) {
        el.classList.add("v2-will-reveal");
        pending.add(el);
      } else {
        el.classList.add("v2-revealed");
      }
    }

    let io: IntersectionObserver | null = null;
    if (pending.size > 0 && typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
              const target = entry.target as HTMLElement;
              revealEl(target);
              io?.unobserve(target);
            }
          }
        },
        { rootMargin: "120px 0px 140px 0px", threshold: 0.01 }
      );
      for (const el of pending) io.observe(el);
    }

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("hashchange", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(scrollRaf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onScroll);
      io?.disconnect();
    };
  }, []);

  return null;
}
