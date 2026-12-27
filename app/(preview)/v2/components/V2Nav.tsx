"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const LINKS = [
  { label: "Strategies", href: "#strategies" },
  { label: "Case Study", href: "#case-study" },
  { label: "Process", href: "#process" },
  { label: "Team", href: "#team" },
  { label: "Tools", href: "/tools" },
];

export default function V2Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`v2-nav${solid ? " is-solid" : ""}`}>
      <div className="v2-wrap">
        <div className="v2-nav-row">
          <Link href="/v2" className="v2-brand" aria-label="Iron Bridge Solutions">
            <img
              src="/iron-bridge-wordmark-nav.svg"
              alt="Iron Bridge Solutions"
              width={114}
              height={32}
              decoding="async"
            />
          </Link>

          <nav className="v2-nav-links" aria-label="Primary navigation">
            {LINKS.map((item) =>
              item.href.startsWith("/") ? (
                <Link key={item.label} href={item.href} prefetch={false}>
                  {item.label}
                </Link>
              ) : (
                <a key={item.label} href={item.href}>
                  {item.label}
                </a>
              )
            )}
          </nav>

          <div className="v2-nav-right">
            <Link href="/contact" prefetch={false} className="v2-btn v2-btn--nav" data-v2-magnet="">
              Request a Review
              <svg className="v2-btn-arrow" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>

          <button
            type="button"
            className="v2-burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "×" : "≡"}
          </button>
        </div>
      </div>
      <div className="v2-nav-progress" aria-hidden="true" />

      {open ? (
        <div className="v2-drawer">
          <div className="v2-wrap">
            <div className="v2-drawer-links">
              {LINKS.map((item) =>
                item.href.startsWith("/") ? (
                  <Link
                    key={item.label}
                    href={item.href}
                    prefetch={false}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                )
              )}
            </div>
            <div className="v2-drawer-cta">
              <Link
                href="/contact"
                prefetch={false}
                className="v2-btn v2-btn--primary"
                onClick={() => setOpen(false)}
              >
                Request a Review
                <svg className="v2-btn-arrow" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
