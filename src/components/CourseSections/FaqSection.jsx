"use client";

import { useState } from "react";
import { PiPlusBold, PiCheckBold } from "react-icons/pi";

import "./course-base.scss";
import "./FaqSection.scss";
import { FAQS } from "./faq100-data";

/* number shown on each card: 01, 02, 03 ... */
const pad = (n) => String(n + 1).padStart(2, "0");

function FaqCard({ index, item, open, onToggle }) {
  const panelId = `cs-faq-panel-${index}`;
  const buttonId = `cs-faq-btn-${index}`;

  return (
    <article className={`cs-faq-card${open ? " is-open" : ""}`}>
      <h3 className="cs-faq-q">
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span className="cs-faq-num" aria-hidden="true">
            {pad(index)}
          </span>

          <span className="cs-faq-q__text">{item.q}</span>

          <span className="cs-faq-toggle" aria-hidden="true">
            <PiPlusBold />
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className="cs-faq-panel"
      >
        <div className="cs-faq-panel__inner">
          <div className="cs-faq-answer">
            {item.answer && <p>{item.answer}</p>}

            {item.list && (
              <ul>
                {item.list.map((line) => (
                  <li key={line}>
                    <i aria-hidden="true">
                      <PiCheckBold />
                    </i>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            )}

            {item.note && (
              <p className="cs-faq-note">
                <strong>{item.noteLabel}</strong> {item.note}
              </p>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function FaqSection({
  faqs = FAQS,
  titleStart = "Frequently Asked Questions on",
  titleEm = "100 Hour Yoga Teacher Training",
  titleEnd = "In Rishikesh",
}) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (i) => setOpenIndex((cur) => (cur === i ? -1 : i));

  return (
    <section
      id="faqs"
      className="cs-section cs-faq-section"
      aria-labelledby="faq-title"
    >
      <div className="container">
        <header className="cs-faq-header">
          <h2 id="faq-title">
            {titleStart} <em>{titleEm}</em> {titleEnd}
          </h2>
        </header>

        {/* every FAQ is full width, one under the other */}
        <div className="cs-faq-list">
          {faqs.map((item, index) => (
            <FaqCard
              key={item.q}
              index={index}
              item={item}
              open={openIndex === index}
              onToggle={() => toggle(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
