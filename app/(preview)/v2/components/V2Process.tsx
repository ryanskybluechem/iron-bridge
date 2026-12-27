"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  DEFAULT_PARAMS,
  type ShaderParams,
} from "@/app/(v2)/components/shaderParams";

const ScrollShader = dynamic(
  () => import("@/app/(v2)/components/ScrollShader"),
  { ssr: false }
);

export interface V2ProcessStep {
  n: string;
  k: string;
  t: string;
  d: string;
}

const DOTS_PER_GAP = 14;

/**
 * Pinned horizontal-push process choreography.
 * Scrolling forward pushes the active step cleanly to the left while the next
 * glides in from the right; scrolling backward pushes it back to the right.
 * Clicking 01–04 scrolls smoothly straight to that step.
 */
export default function V2Process({ steps }: { steps: V2ProcessStep[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);
  const paramsRef = useRef<ShaderParams>({ ...DEFAULT_PARAMS });
  const [enabled, setEnabled] = useState(true);
  const [activeIdx, setActiveIdx] = useState(0);
  const [shaderReady, setShaderReady] = useState(false);

  // Defer WebGL shader chunk + GLSL compilation until user nears this section
  useEffect(() => {
    const el = trackRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShaderReady(true);
          io.disconnect();
        }
      },
      { rootMargin: "700px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(!mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!enabled) {
      setActiveIdx(0);
      return;
    }

    let prevActive = -1;
    let queued = false;
    let raf = 0;

    const compute = () => {
      queued = false;
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) {
        el.style.setProperty("--p", "0");
        return;
      }
      const scrolled = -rect.top;
      const p = Math.max(0, Math.min(1, scrolled / scrollable));
      el.style.setProperty("--p", p.toFixed(4));
      progressRef.current = p;

      const newActive = Math.min(
        steps.length - 1,
        Math.max(0, Math.floor(p * steps.length + 0.18))
      );
      if (newActive !== prevActive) {
        prevActive = newActive;
        setActiveIdx(newActive);
      }
    };

    const onScroll = () => {
      if (queued) return;
      queued = true;
      raf = requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [enabled, steps.length]);

  const jumpToStep = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = rect.top + window.scrollY;
    const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
    const targetP = steps.length > 1 ? idx / (steps.length - 1) : 0;
    window.scrollTo({
      top: docTop + scrollable * Math.min(0.99, targetP * 0.92 + 0.01),
      behavior: "smooth",
    });
  };

  return (
    <div
      className={`nh-track${enabled ? "" : " nh-track--static"}`}
      ref={trackRef}
    >
      <div className="nh-stage">
        <div className="nh-shader" aria-hidden="true">
          {shaderReady ? (
            <ScrollShader progressRef={progressRef} paramsRef={paramsRef} />
          ) : null}
        </div>

        <div className="nh-slides">
          {enabled ? (
            <div className="nh-lead" style={{ ["--i" as string]: activeIdx }}>
              <div className="nh-step">
                <span className="nh-step-word">Step</span>
                <span className="nh-roll nh-roll--num" aria-hidden="true">
                  <span className="nh-roll-track">
                    {steps.map((s, i) => (
                      <span key={s.n} className="nh-roll-item">
                        {i + 1}
                      </span>
                    ))}
                  </span>
                </span>
                <span className="sr-only">{activeIdx + 1}</span>
              </div>
              <div className="nh-roll nh-roll--key" aria-hidden="true">
                <span className="nh-roll-track">
                  {steps.map((s) => (
                    <span key={s.n} className="nh-roll-item">
                      {s.k}
                    </span>
                  ))}
                </span>
              </div>
            </div>
          ) : null}

          <div className="nh-push-viewport">
            <div
              className="nh-push-rail"
              style={enabled ? { ["--i" as string]: activeIdx } : undefined}
            >
              {steps.map((s, i) => (
                <article
                  key={s.n}
                  className={
                    "nh-push-slide" +
                    (activeIdx === i ? " nh-push-slide--active" : "")
                  }
                  aria-hidden={enabled ? activeIdx !== i : undefined}
                >
                  {!enabled ? (
                    <div className="nh-lead nh-lead--static">
                      <div className="nh-step">
                        <span className="nh-step-word">Step</span>
                        <span className="nh-step-word nh-step-word--num">
                          {i + 1}
                        </span>
                      </div>
                      <div className="nh-lead-key">{s.k}</div>
                    </div>
                  ) : null}
                  <h3 className="nh-slide-title">{s.t}</h3>
                  <p className="nh-slide-desc">{s.d}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="nh-progress">
          {steps.map((s, i) => {
            const segStart = i / steps.length;
            return (
              <div key={s.n} className="nh-progress-group">
                <button
                  type="button"
                  onClick={() => jumpToStep(i)}
                  aria-label={`Jump to step ${i + 1}: ${s.k}`}
                  className={
                    "nh-progress-num" +
                    (activeIdx === i ? " nh-progress-num--on" : "")
                  }
                >
                  {s.n}
                </button>
                {i < steps.length - 1 ? (
                  <span className="nh-progress-dots" aria-hidden="true">
                    {Array.from({ length: DOTS_PER_GAP }).map((_, j) => {
                      const t =
                        segStart +
                        ((j + 1) / (DOTS_PER_GAP + 1)) * (1 / steps.length);
                      return (
                        <span
                          key={j}
                          className="nh-progress-dot"
                          style={{ ["--t" as string]: t.toFixed(4) }}
                        />
                      );
                    })}
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
