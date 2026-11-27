"use client";

import { useState } from "react";
import { faqs } from "@/content/site";

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <ol className="faq">
      {faqs.map((f, i) => {
        const on = open === i;
        return (
          <li key={f.q} className={on ? "is-open" : ""}>
            <h3>
              <button aria-expanded={on} aria-controls={`faq-${i}`} id={`faq-q-${i}`} onClick={() => setOpen(on ? -1 : i)}>
                <span className="faq__n">0{i + 1}</span>
                <span className="faq__q">{f.q}</span>
                <span className="faq__icon" aria-hidden="true" />
              </button>
            </h3>
            <div className="faq__a" id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
              <div>
                <p>{f.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
