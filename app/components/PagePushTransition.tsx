"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

const STACK_KEY = "ib_nav_stack_v1";
const DIR_KEY = "ib_nav_dir_v1";

type PushDir = "forward" | "back";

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

  // Navigating up to home or preview root from a deeper subpage reads as back
  if (
    (nextPath === "/" || nextPath === "/v2") &&
    currentPath !== "/" &&
    currentPath !== "/v2"
  ) {
    writeStack([nextPath]);
    return "back";
  }

  const nextStack =
    stack[stack.length - 1] === currentPath ? [...stack, nextPath] : [currentPath, nextPath];
  writeStack(nextStack);
  return "forward";
}

/**
 * Directional page-push transition controller.
 * - Forward navigation pushes the outgoing page left; incoming enters from right.
 * - Backward navigation pushes the outgoing page right; previous enters from left.
 * Supports both Next.js App Router SPA transitions (document.startViewTransition)
 * and Cross-Document View Transitions between separate root layouts (/v2 <-> /strategies etc.).
 */
export default function PagePushTransition() {
  const pathname = usePathname();
  const router = useRouter();
  const resolveRef = useRef<(() => void) | null>(null);
  const pathnameRef = useRef(pathname);

  useEffect(() => {
    pathnameRef.current = pathname;

    // Seed stack on initial load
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

    // Commit any active SPA View Transition now that React rendered the new pathname
    if (resolveRef.current) {
      const done = resolveRef.current;
      resolveRef.current = null;
      requestAnimationFrame(() => done());
    }
  }, [pathname]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const applyActivationDir = (activation?: {
      navigationType?: string;
      from?: { index?: number };
      entry?: { index?: number };
    }) => {
      if (activation?.navigationType === "traverse") {
        const fromIdx = activation.from?.index ?? 0;
        const toIdx = activation.entry?.index ?? 0;
        setDirection(toIdx < fromIdx ? "back" : "forward");
        return true;
      }
      return false;
    };

    // Set direction on outgoing document during cross-document transitions (e.g. browser Back)
    const onPageSwap = (event: Event) => {
      try {
        const swapEvent = event as Event & {
          activation?: {
            navigationType?: string;
            from?: { index?: number };
            entry?: { index?: number };
          };
        };
        applyActivationDir(swapEvent.activation);
      } catch {
        // ignore
      }
    };

    // Restore direction on cross-document arrival (e.g. /v2 <-> /strategies)
    const onPageReveal = () => {
      try {
        const nav = (window as unknown as {
          navigation?: {
            activation?: {
              navigationType?: string;
              from?: { index?: number };
              entry?: { index?: number };
            };
          };
        }).navigation;

        if (applyActivationDir(nav?.activation)) return;

        const stored = sessionStorage.getItem(DIR_KEY) as PushDir | null;
        if (stored === "back" || stored === "forward") {
          document.documentElement.dataset.pushDir = stored;
        }
      } catch {
        // ignore
      }
    };

    onPageReveal();
    window.addEventListener("pageswap", onPageSwap);
    window.addEventListener("pagereveal", onPageReveal);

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
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href") || "";
      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:")
      ) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (url.pathname === pathnameRef.current) return;

      const dir = inferDirection(pathnameRef.current, url.pathname);
      setDirection(dir);

      // Crossing between root layouts (/v2 <-> live site) uses native Cross-Document View Transition.
      const currIsV2 = pathnameRef.current === "/v2";
      const nextIsV2 = url.pathname === "/v2";
      if (currIsV2 !== nextIsV2) {
        return;
      }

      const doc = document as Document & {
        startViewTransition?: (cb: () => void | Promise<void>) => unknown;
      };
      if (typeof doc.startViewTransition !== "function") return;

      e.preventDefault();
      const dest = `${url.pathname}${url.search}${url.hash}`;

      doc.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            let settled = false;
            const finish = () => {
              if (settled) return;
              settled = true;
              resolve();
            };
            resolveRef.current = finish;
            // Safety fallback so a transition can never stall
            window.setTimeout(finish, 360);
            router.push(dest);
          })
      );
    };

    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("pageswap", onPageSwap);
      window.removeEventListener("pagereveal", onPageReveal);
      window.removeEventListener("popstate", onPopState);
      document.removeEventListener("click", onClick, true);
    };
  }, [router]);

  return null;
}
