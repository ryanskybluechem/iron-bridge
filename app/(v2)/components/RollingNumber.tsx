"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  value: number;
  format?: (n: number) => string;
  duration?: number;
  className?: string;
  rollOnMount?: boolean;
  srLabel?: string;
}

const defaultFormat = (n: number) => Math.round(n).toLocaleString("en-US");

/**
 * Rolling-odometer digits.
 * Renders clean static text during SSR so search crawlers and AI bots read
 * exact figures ($15M+) instead of stacked 0123456789 digit strips; upgrades
 * to the rolling odometer smoothly on client mount.
 */
export default function RollingNumber({
  value,
  format = defaultFormat,
  duration = 700,
  className = "",
  rollOnMount = false,
  srLabel,
}: Props) {
  const [hydrated, setHydrated] = useState(false);
  const [shown, setShown] = useState(rollOnMount ? 0 : value);
  const rafRef = useRef<number>(0);
  const fromRef = useRef<number>(rollOnMount ? 0 : value);
  const startRef = useRef<number>(0);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    fromRef.current = shown;
    startRef.current = performance.now();
    const target = value;

    const tick = () => {
      const t = (performance.now() - startRef.current) / duration;
      if (t >= 1) {
        setShown(target);
        return;
      }
      const e = 1 - Math.pow(1 - t, 3);
      setShown(fromRef.current + (target - fromRef.current) * e);
      rafRef.current = requestAnimationFrame(tick);
    };

    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration, hydrated]);

  const accessibleText = srLabel ?? format(Math.round(value));

  if (!hydrated) {
    return (
      <span className={`rolling-num ${className}`.trim()}>
        {accessibleText}
      </span>
    );
  }

  const text = format(Math.round(shown));
  const chars = text.split("");

  let digitIndex = 0;
  const totalDigits = chars.filter((c) => /\d/.test(c)).length;

  return (
    <span className={`rolling-num ${className}`.trim()}>
      <span className="sr-only">{accessibleText}</span>
      {chars.map((ch, i) => {
        if (/\d/.test(ch)) {
          const d = parseInt(ch, 10);
          const stagger = totalDigits > 1 ? (digitIndex / totalDigits) * 0.08 : 0;
          digitIndex++;
          return (
            <span key={i} className="rolling-num-digit" aria-hidden="true">
              <span
                className="rolling-num-strip"
                style={{
                  transform: `translateY(${-d * 10}%)`,
                  transitionDelay: `${stagger}s`,
                }}
              >
                {Array.from({ length: 10 }).map((_, n) => (
                  <span key={n}>{n}</span>
                ))}
              </span>
            </span>
          );
        }
        return (
          <span key={i} className="rolling-num-static" aria-hidden="true">
            {ch === " " ? "\u00a0" : ch}
          </span>
        );
      })}
    </span>
  );
}
