"use client";

import { useEffect } from "react";

/**
 * Bespoke architectural motion controller for /v2.
 * Zero generic opacity fade-ins. Instead:
 * 1. Subtle GPU hero parallax depth as the proof strip glides over the bridge
 * 2. Mechanical tabular-nums odometer count-ups for institutional figures
 * 3. Architectural clip-path shutters, steel-beam divider welds, and ledger gauge bars
 * 4. Pointer-tracked forged-iron specular spotlight on strategy rows & ledger
 * 5. Restrained magnetic cursor pull on primary & ghost buttons
 */
export default function V2Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    if (reduced) {
      root.classList.add("v2-motion-static");
      return;
    }

    // ─── 1. Scroll progress hairline + hero parallax + reveal sync ──────
    const heroMedia = document.querySelector<HTMLElement>(".v2-hero-media");
    const heroEl = document.querySelector<HTMLElement>(".v2-hero");
    const pendingAnim = new Set<HTMLElement>();
    const pendingCounters = new Set<HTMLElement>();

    const animateCounter = (el: HTMLElement) => {
      if (el.dataset.counted === "1") return;
      el.dataset.counted = "1";
      pendingCounters.delete(el);

      const target = Number(el.dataset.v2Count || "0");
      const prefix = el.dataset.v2Prefix || "";
      const suffix = el.dataset.v2Suffix || "";
      const decimals = Number(el.dataset.v2Decimals || "0");
      const startVal = Number(el.dataset.v2Start || "0");
      const duration = Number(el.dataset.v2Duration || "820");

      if (!Number.isFinite(target)) return;

      const t0 = performance.now();
      const fmt = (val: number) => {
        if (decimals > 0) {
          return `${prefix}${val.toFixed(decimals)}${suffix}`;
        }
        return `${prefix}${Math.round(val).toLocaleString("en-US")}${suffix}`;
      };

      const step = (now: number) => {
        const progress = Math.min(1, (now - t0) / duration);
        // Quartic ease-out for crisp mechanical deceleration
        const eased = 1 - Math.pow(1 - progress, 4);
        const current = startVal + (target - startVal) * eased;
        el.textContent = fmt(current);
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = fmt(target);
        }
      };

      requestAnimationFrame(step);
    };

    const triggerAnim = (el: HTMLElement) => {
      el.classList.remove("v2-arm");
      el.classList.add("v2-in");
      pendingAnim.delete(el);
    };

    const syncViewport = () => {
      const limit = window.innerHeight + 100;
      for (const el of pendingAnim) {
        if (el.getBoundingClientRect().top <= limit) {
          triggerAnim(el);
        }
      }
      for (const el of pendingCounters) {
        if (el.getBoundingClientRect().top <= window.innerHeight * 0.96) {
          animateCounter(el);
        }
      }
    };

    let scrollRaf = 0;
    const onScrollFrame = () => {
      scrollRaf = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.max(0, Math.min(1, y / max)) : 0;
      root.style.setProperty("--v2-scroll", p.toFixed(4));

      // Subtle hero parallax while hero is in viewport
      if (heroMedia && heroEl) {
        const h = heroEl.offsetHeight || window.innerHeight;
        if (y <= h + 120) {
          const offset = Math.round(y * 0.16 * 10) / 10;
          heroMedia.style.transform = `translate3d(0, ${offset}px, 0)`;
        }
      }

      if (pendingAnim.size > 0 || pendingCounters.size > 0) {
        syncViewport();
      }
    };

    const queueScroll = () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(onScrollFrame);
    };

    // ─── 2. Arm architectural beams, clip wipes, shutters & gauge bars ──
    const animNodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-v2-anim]")
    );
    const foldLimit = window.innerHeight + 60;
    for (const el of animNodes) {
      if (el.getBoundingClientRect().top > foldLimit) {
        el.classList.add("v2-arm");
        pendingAnim.add(el);
      } else {
        el.classList.add("v2-in");
      }
    }

    const counterNodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-v2-count]")
    );
    for (const el of counterNodes) {
      if (el.getBoundingClientRect().top <= window.innerHeight * 0.96) {
        animateCounter(el);
      } else {
        pendingCounters.add(el);
      }
    }

    let io: IntersectionObserver | null = null;
    if (
      (pendingAnim.size > 0 || pendingCounters.size > 0) &&
      typeof IntersectionObserver !== "undefined"
    ) {
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const target = entry.target as HTMLElement;
            if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
              if (pendingAnim.has(target)) {
                triggerAnim(target);
                io?.unobserve(target);
              }
              if (pendingCounters.has(target)) {
                animateCounter(target);
                io?.unobserve(target);
              }
            }
          }
        },
        { rootMargin: "80px 0px 80px 0px", threshold: 0.02 }
      );
      for (const el of pendingAnim) io.observe(el);
      for (const el of pendingCounters) io.observe(el);
    }

    // ─── 3. Pointer-tracked forged-iron spotlight + magnetic buttons ────
    const cleanups: Array<() => void> = [];

    if (finePointer) {
      const spotlightEls = Array.from(
        document.querySelectorAll<HTMLElement>("[data-v2-spot]")
      );
      for (const el of spotlightEls) {
        const onMove = (e: MouseEvent) => {
          const r = el.getBoundingClientRect();
          el.style.setProperty("--mx", `${(e.clientX - r.left).toFixed(1)}px`);
          el.style.setProperty("--my", `${(e.clientY - r.top).toFixed(1)}px`);
        };
        el.addEventListener("mousemove", onMove, { passive: true });
        cleanups.push(() => el.removeEventListener("mousemove", onMove));
      }

      const magnetEls = Array.from(
        document.querySelectorAll<HTMLElement>("[data-v2-magnet]")
      );
      for (const el of magnetEls) {
        const onMove = (e: MouseEvent) => {
          const r = el.getBoundingClientRect();
          const relX = (e.clientX - r.left) / r.width - 0.5;
          const relY = (e.clientY - r.top) / r.height - 0.5;
          const tx = (relX * 7).toFixed(2);
          const ty = (relY * 5).toFixed(2);
          el.style.setProperty("--mx", `${(e.clientX - r.left).toFixed(1)}px`);
          el.style.setProperty("--my", `${(e.clientY - r.top).toFixed(1)}px`);
          el.style.setProperty("--tx", `${tx}px`);
          el.style.setProperty("--ty", `${ty}px`);
        };
        const onLeave = () => {
          el.style.setProperty("--tx", "0px");
          el.style.setProperty("--ty", "0px");
        };
        el.addEventListener("mousemove", onMove, { passive: true });
        el.addEventListener("mouseleave", onLeave, { passive: true });
        cleanups.push(() => {
          el.removeEventListener("mousemove", onMove);
          el.removeEventListener("mouseleave", onLeave);
        });
      }
    }

    onScrollFrame();
    window.addEventListener("scroll", queueScroll, { passive: true });
    window.addEventListener("resize", queueScroll, { passive: true });
    window.addEventListener("hashchange", queueScroll, { passive: true });

    return () => {
      cancelAnimationFrame(scrollRaf);
      window.removeEventListener("scroll", queueScroll);
      window.removeEventListener("resize", queueScroll);
      window.removeEventListener("hashchange", queueScroll);
      io?.disconnect();
      for (const fn of cleanups) fn();
    };
  }, []);

  return null;
}
