"use client";

import { useState } from "react";
import { HOMEPAGE_FAQ } from "@/app/(v2)/lib/seo";

export default function V2Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const items = HOMEPAGE_FAQ.slice(0, 6);

  return (
    <div className="v2-faq-list">
      {items.map((item, idx) => {
        const isOpen = open === idx;
        return (
          <div key={item.q} className="v2-faq-item">
            <button
              type="button"
              className="v2-faq-btn"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : idx)}
            >
              <span className="v2-faq-num">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="v2-faq-q">{item.q}</span>
              <span className="v2-faq-icon" aria-hidden="true">
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen ? <div className="v2-faq-a">{item.a}</div> : null}
          </div>
        );
      })}
    </div>
  );
}
