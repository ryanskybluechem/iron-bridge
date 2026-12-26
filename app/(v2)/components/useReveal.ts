"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Shared progressive-enhancement scroll reveal hook.
 *
 * Defaults to visible (`true`) on SSR and initial paint so non-JS crawlers,
 * AI snapshotters, and above-the-fold elements never see opacity: 0 or clipped
 * content. Once mounted on the client, elements currently below the viewport
 * arm for scroll reveal and animate cleanly as they enter view (unless the user
 * prefers reduced motion).
 */
export function useReveal(ref: RefObject<HTMLElement | null>) {
  const [shown, setShown] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setShown(true);
      return;
    }

    const initialRect = el.getBoundingClientRect();
    // Already in view or above the viewport on mount — keep immediately visible.
    if (initialRect.top < window.innerHeight * 0.94 || initialRect.bottom < 0) {
      setShown(true);
      return;
    }

    // Element starts below the fold: arm it for smooth scroll reveal.
    setShown(false);

    let timer: ReturnType<typeof setTimeout> | null = null;
    let io: IntersectionObserver | null = null;

    function cleanup() {
      io?.disconnect();
      io = null;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (timer) clearTimeout(timer);
      timer = null;
    }

    function reveal() {
      setShown(true);
      cleanup();
    }

    function check() {
      timer = null;
      const node = ref.current;
      if (!node) return;
      const r = node.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.92 || r.bottom < 0) reveal();
    }

    function onScroll() {
      if (timer) clearTimeout(timer);
      timer = setTimeout(check, 120);
    }

    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting || e.boundingClientRect.bottom < 0) {
              reveal();
              break;
            }
          }
        },
        { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
      );
      io.observe(el);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return cleanup;
  }, [ref]);

  return shown;
}
