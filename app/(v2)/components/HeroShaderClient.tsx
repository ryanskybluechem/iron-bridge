"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { ShaderVariant } from "./HeroShader";

const HeroShader = dynamic(() => import("./HeroShader"), { ssr: false });

const VALID = new Set<ShaderVariant>(["silk", "noir", "velvet", "iron"]);

interface Props {
  intensity?: number;
  fallback?: ShaderVariant;
}

/**
 * Lazily mounts the WebGL HeroShader only when its section nears the viewport,
 * preventing two off-screen GLSL shader compilations from stalling navigation
 * back to the homepage.
 */
export default function HeroShaderClient({
  intensity = 1.0,
  fallback = "silk",
}: Props) {
  const [variant, setVariant] = useState<ShaderVariant>(fallback);
  const [ready, setReady] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const v = params.get("shader") as ShaderVariant | null;
      if (v && VALID.has(v)) setVariant(v);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setReady(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReady(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={hostRef} style={{ position: "absolute", inset: 0 }}>
      {ready ? <HeroShader intensity={intensity} variant={variant} /> : null}
    </div>
  );
}
