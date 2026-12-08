"use client";

import { useState } from "react";
import { PiPlusBold } from "react-icons/pi";
import "./Retreat.scss";

/* ---------- FAQ section (white background) ----------
   Props:
   title - the h2 text
   faqs  - [{ q, a }]  (q = question, a = answer)
   Every FAQ is full width. The question is an h3 (25px), the answer a paragraph.
   One answer is open at a time; the first one is open when the page loads.
------------------------------------------------------- */
export default function RetreatFaq({ title, faqs = [] }) {
  const [open, setOpen] = useState(0);

  return (
    <section className="rt-section rt-section--white" id="retreat-faqs">
      <div className="container">
        <header className="rt-head">
          <h2>{title}</h2>
          <svg className="rt-wave" viewBox="0 0 120 14" aria-hidden="true" focusable="false">
            <path d="M2 7c9 0 9-5 18-5s9 10 18 10 9-10 18-10 9 10 18 10 9-10 18-10 9 5 10 5" />
          </svg>
        </header>

        <div className="rt-faq">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div className={`rt-faq__item${isOpen ? " is-open" : ""}`} key={item.q}>
                <h3 className="rt-faq__q">
                  <button
                    type="button"
                    id={`rt-faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`rt-faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span className="rt-faq__mark" aria-hidden="true">
                      Q
                    </span>
                    <span className="rt-faq__text">{item.q}</span>
                    <span className="rt-faq__toggle" aria-hidden="true">
                      <PiPlusBold />
                    </span>
                  </button>
                </h3>

                <div
                  className="rt-faq__panel"
                  id={`rt-faq-a-${i}`}
                  role="region"
                  aria-labelledby={`rt-faq-q-${i}`}
                >
                  <div className="rt-faq__panel-inner">
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
