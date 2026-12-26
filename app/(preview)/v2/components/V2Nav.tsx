"use client";

import { useState } from "react";
import Link from "next/link";
import Wordmark from "@/app/(v2)/components/Wordmark";

const NAV_ITEMS = [
  { label: "Mandate", href: "#mandate" },
  { label: "Practices", href: "#practices" },
  { label: "Case Study", href: "#case-study" },
  { label: "Process", href: "#process" },
  { label: "Leadership", href: "#leadership" },
  { label: "Insights", href: "#insights" },
];

export default function V2Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="v2-nav">
      <div className="v2-container">
        <div className="v2-nav-inner">
          <Link
            href="/v2"
            className="v2-brand"
            aria-label="Iron Bridge Solutions"
          >
            <Wordmark tagline={false} />
          </Link>

          <nav className="v2-nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="v2-nav-actions">
            <a href="tel:8013896558" className="v2-nav-phone">
              801-389-6558
            </a>
            <Link href="/contact" className="v2-btn v2-btn--outline-dark">
              Private Consultation
            </Link>
          </div>

          <button
            type="button"
            className="v2-nav-burger"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "×" : "≡"}
          </button>
        </div>
      </div>

      {open ? (
        <div className="v2-mobile-drawer">
          <div className="v2-container">
            <div className="v2-mobile-links">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="v2-mobile-cta">
              <Link
                href="/contact"
                className="v2-btn v2-btn--ivory"
                onClick={() => setOpen(false)}
              >
                Request Confidential Review →
              </Link>
              <a href="tel:8013896558" className="v2-nav-phone">
                Direct: 801-389-6558
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
