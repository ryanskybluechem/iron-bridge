"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

const STACK_KEY = "ib_nav_stack_v1";
const DIR_KEY = "ib_nav_dir_v1";

type PushDir = "forward" | "back";

interface ViewTransitionLike {
  skipTransition?: () => void;
}

function readStack(): string[] {
  try {
    const raw = sessionStorage.getItem(STACK_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStack(stack: string[]) {
  try {
    sessionStorage.setItem(STACK_KEY, JSON.stringify(stack.slice(-30)));
  } catch {
    // ignore storage errors
  }
}

function setDirection(dir: PushDir) {
  document.documentElement.dataset.pushDir = dir;
  try {
    sessionStorage.setItem(DIR_KEY, dir);
  } catch {
    // ignore storage errors
  }
}

function inferDirection(currentPath: string, nextPath: string): PushDir {
  const stack = readStack();
  const prevIdx = stack.lastIndexOf(nextPath);
  const currIdx = stack.lastIndexOf(currentPath);

  if (prevIdx !== -1 && (currIdx === -1 || prevIdx < currIdx)) {
    writeStack(stack.slice(0, prevIdx + 1));
    return "back";
  }

  if (
    (nextPath === "/" || nextPath === "/v2") &&
    currentPath !== "/" &&
    currentPath !== "/v2"
  ) {
    writeStack([nextPath]);
    return "back";
  }

  const nextStack =
    stack[stack.length - 1] === currentPath
      ? [...stack, nextPath]
      : [currentPath, nextPath];
  writeStack(nextStack);
  return "forward";
}

function parseInternalHref(anchor: HTMLAnchorElement): URL | null {
  if (anchor.target && anchor.target !== "_self") return null;
  if (anchor.hasAttribute("download")) return null;
  const rawHref = anchor.getAttribute("href") || "";
  if (
    !rawHref ||
    rawHref.startsWith("#") ||
    rawHref.startsWith("mailto:") ||
    rawHref.startsWith("tel:")
  ) {
    return null;
  }
  try {
    const url = new URL(anchor.href, window.location.href);
    if (url.origin !== window.location.origin) return null;
    return url;
  } catch {
    return null;
  }
}

/**
 * Ultra-snappy directional page-push transition controller.
 * - Prefetches destination routes on pointerenter / touchstart / focusin so
 *   clicks resolve in a single frame from RAM.
 * - Commits View Transitions synchronously in useLayoutEffect (zero rAF lag).
 * - If a cold uncached route exceeds 140ms, skips the transition cleanly via
 *   skipTransition() so the UI never freezes or plays a fake slide.
 * - Forward pushes left; backward pushes right.
 */
export default function PagePushTransition() {
  const pathname = usePathname();
  const router = useRouter();
  const resolveRef = useRef<(() => void) | null>(null);
  const pathnameRef = useRef(pathname);
  const prefetchedRef = useRef<Set<string>>(new Set());

  // Resolve active View Transition synchronously when React commits the new route
  useLayoutEffect(() => {
    const prevPath = pathnameRef.current;
    pathnameRef.current = pathname;

    if (prevPath !== pathname && !window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }

    if (resolveRef.current) {
      const done = resolveRef.current;
      resolveRef.current = null;
      done();
    }
  }, [pathname]);

  useEffect(() => {
    const stack = readStack();
    if (stack.length === 0) {
      writeStack([pathname]);
    } else if (stack[stack.length - 1] !== pathname) {
      const idx = stack.lastIndexOf(pathname);
      if (idx !== -1) {
        writeStack(stack.slice(0, idx + 1));
      } else {
        writeStack([...stack, pathname]);
      }
    }
  }, [pathname]);

  useEffect(() => {
    const warmLink = (target: EventTarget | null) => {
      const anchor = (target as Element | null)?.closest?.(
        "a[href]"
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      const url = parseInternalHref(anchor);
      if (!url || url.pathname === pathnameRef.current) return;
      const dest = `${url.pathname}${url.search}`;
      if (prefetchedRef.current.has(dest)) return;
      prefetchedRef.current.add(dest);
      try {
        router.prefetch(dest);
      } catch {
        // ignore prefetch errors
      }
    };

    const onPointerEnter = (e: Event) => warmLink(e.target);
    const onTouchStart = (e: Event) => warmLink(e.target);
    const onFocusIn = (e: Event) => warmLink(e.target);

    document.addEventListener("pointerenter", onPointerEnter, {
      capture: true,
      passive: true,
    });
    document.addEventListener("touchstart", onTouchStart, {
      capture: true,
      passive: true,
    });
    document.addEventListener("focusin", onFocusIn, {
      capture: true,
      passive: true,
    });

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      return () => {
        document.removeEventListener("pointerenter", onPointerEnter, true);
        document.removeEventListener("touchstart", onTouchStart, true);
        document.removeEventListener("focusin", onFocusIn, true);
      };
    }

    const onPopState = () => {
      const nextPath = window.location.pathname;
      const dir = inferDirection(pathnameRef.current, nextPath);
      setDirection(dir);
    };
    window.addEventListener("popstate", onPopState);

    const onClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const target = e.target as Element | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;

      const url = parseInternalHref(anchor);
      if (!url || url.pathname === pathnameRef.current) return;

      const dir = inferDirection(pathnameRef.current, url.pathname);
      setDirection(dir);

      const doc = document as Document & {
        startViewTransition?: (cb: () => void | Promise<void>) => ViewTransitionLike;
      };
      if (typeof doc.startViewTransition !== "function") return;

      e.preventDefault();
      const dest = `${url.pathname}${url.search}${url.hash}`;

      let vt: ViewTransitionLike | undefined;
      let settled = false;
      let timer = 0;

      const finish = (timedOut: boolean) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        if (resolveRef.current === onCommit) {
          resolveRef.current = null;
        }
        if (timedOut) {
          try {
            vt?.skipTransition?.();
          } catch {
            // ignore
          }
        }
        resolveFn?.();
      };

      let resolveFn: (() => void) | null = null;
      const onCommit = () => finish(false);

      vt = doc.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            resolveFn = resolve;
            resolveRef.current = onCommit;
            // If a cold uncached route takes >140ms, skip the animation instead
            // of freezing the old page or playing a fake slide.
            timer = window.setTimeout(() => finish(true), 140);
            router.push(dest);
          })
      );
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("pointerenter", onPointerEnter, true);
      document.removeEventListener("touchstart", onTouchStart, true);
      document.removeEventListener("focusin", onFocusIn, true);
      window.removeEventListener("popstate", onPopState);
      document.removeEventListener("click", onClick, true);
    };
  }, [router]);

  return null;
}
