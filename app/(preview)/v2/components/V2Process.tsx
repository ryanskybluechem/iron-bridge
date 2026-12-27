"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import ScrollShader from "@/app/(v2)/components/ScrollShader";
import { DEFAULT_PARAMS, type ShaderParams } from "@/app/(v2)/components/shaderParams";

export interface V2ProcessStep {
  n: string;
  k: string;
  t: string;
  d: string;
}

const DOTS_PER_GAP = 14;

export default function V2Process({ steps }: { steps: V2ProcessStep[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);
  const paramsRef = useRef<ShaderParams>({ ...DEFAULT_PARAMS });
  const [enabled, setEnabled] = useState(true);
  const [activeIdx, setActiveIdx] = useState(0);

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

  return (
    <div
      className={`nh-track${enabled ? "" : " nh-track--static"}`}
      ref={trackRef}
    >
      <div className="nh-stage">
        <div className="nh-shader" aria-hidden="true">
          <ScrollShader progressRef={progressRef} paramsRef={paramsRef} />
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

          <div className="nh-slide-stack">
            {steps.map((s, i) => (
              <article
                key={s.n}
                className={
                  "nh-slide" + (activeIdx === i ? " nh-slide--active" : "")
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
                <h3 className="nh-slide-title">
                  {s.t.split(/\s+/).map((w, wi, arr) => (
                    <Fragment key={wi}>
                      <span className="nh-title-word">
                        <span
                          className="nh-title-word-inner"
                          style={{
                            ["--wd" as string]: `${160 + wi * 60}ms`,
                          }}
                        >
                          {w}
                        </span>
                      </span>
                      {wi < arr.length - 1 ? " " : null}
                    </Fragment>
                  ))}
                </h3>
                <p className="nh-slide-desc">{s.d}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="nh-progress" aria-hidden="true">
          {steps.map((s, i) => {
            const segStart = i / steps.length;
            return (
              <div key={s.n} className="nh-progress-group">
                <span
                  className={
                    "nh-progress-num" +
                    (activeIdx === i ? " nh-progress-num--on" : "")
                  }
                >
                  {s.n}
                </span>
                {i < steps.length - 1 ? (
                  <span className="nh-progress-dots">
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
