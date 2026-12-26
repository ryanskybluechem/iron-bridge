"use client";

import { useState } from "react";
import { HOMEPAGE_FAQ, type FaqItem } from "../lib/seo";

export default function FAQ({ items = HOMEPAGE_FAQ }: { items?: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="faq-list">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div
            key={i}
            className={"faq-item " + (isOpen ? "faq-item--open" : "")}
          >
            <button
              type="button"
              className="faq-q"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
            >
              <span className="faq-q-num">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="faq-q-text">{it.q}</span>
              <span className="faq-q-toggle" aria-hidden="true">
                {isOpen ? "−" : "+"}
              </span>
            </button>
            <div className="faq-a-wrap" aria-hidden={!isOpen}>
              <div className="faq-a">{it.a}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
