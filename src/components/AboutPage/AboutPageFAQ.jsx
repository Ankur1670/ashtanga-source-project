"use client";

import { useState } from "react";

const faqItems = [
  {
    question: "What Is Included In The 100 Hour Yoga TTC?",
    answer:
      "The course includes yoga asanas, pranayama, meditation, anatomy, philosophy, teaching methodology, accommodation, and healthy sattvic meals.",
  },
  {
    question: "Who Can Join The Yoga Teacher Training?",
    answer:
      "Beginners, intermediate practitioners, and advanced students from all backgrounds are welcome to join our yoga programs.",
  },
  {
    question: "Is Certification Provided After Completion?",
    answer:
      "Yes, students receive a Yoga Alliance certification after successfully completing the yoga teacher training course.",
  },
  {
    question: "What Should I Bring For The Course?",
    answer:
      "Comfortable clothes, personal essentials, notebooks, and an open mind are recommended for your yoga learning journey.",
  },
  {
    question: "Do You Provide Accommodation & Meals?",
    answer:
      "Yes, clean accommodation and nutritious vegetarian sattvic meals are included in most of our yoga programs.",
  },
];

export default function AboutPageFAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="ashtanga-faq-section" aria-labelledby="afs-title">
      <div
        className="afs-background-glow afs-background-glow-one"
        aria-hidden="true"
      />
      <div
        className="afs-background-glow afs-background-glow-two"
        aria-hidden="true"
      />

      <div className="container afs-container">
        {/* SECTION HEADING */}
        <header className="afs-heading">
          <span className="afs-eyebrow">
            <span className="afs-eyebrow-line" />
            FREQUENTLY ASKED QUESTIONS
            <span className="afs-eyebrow-line" />
          </span>

          <h2 id="afs-title" className="afs-title">
            Everything You Need To Know
            <span>About Our Yoga Courses</span>
          </h2>

          <p className="afs-intro">
            Find answers to common questions and prepare for your yoga
            journey in Rishikesh with confidence.
          </p>
        </header>

        <div className="row align-items-center afs-layout">
          {/* LEFT: IMAGE AND FLOATING SUPPORT CARD */}
          <div className="col-lg-5">
            <div className="afs-visual">
              <div className="afs-image-frame">
                <img
                  src="/images/about-new-2.webp"
                  alt="Student practising yoga during teacher training in Rishikesh"
                  className="afs-image"
                  loading="lazy"
                />

                <div className="afs-image-overlay" aria-hidden="true" />

                <div className="afs-image-caption">
                  <span>ASHTANGA YOGA · RISHIKESH</span>
                  <h3>A Space To Learn, Grow &amp; Transform</h3>
                </div>
              </div>

              

            </div>
          </div>

          {/* RIGHT: INTERACTIVE FAQ ACCORDION */}
          <div className="col-lg-7">
            <div className="afs-content">
              <div className="afs-content-heading">
               
              </div>

              <div className="afs-accordion">
                {faqItems.map((item, index) => {
                  const isOpen = activeIndex === index;
                  const panelId = `afs-answer-${index}`;
                  const triggerId = `afs-question-${index}`;

                  return (
                    <article
                      className={`afs-item${isOpen ? " is-open" : ""}`}
                      key={item.question}
                    >
                      <h3 className="afs-question-heading">
                        <button
                          type="button"
                          id={triggerId}
                          className="afs-question"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() =>
                            setActiveIndex(isOpen ? -1 : index)
                          }
                        >
                          <span className="afs-question-number">
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          <span className="afs-question-text">
                            {item.question}
                          </span>

                          <span
                            className="afs-chevron"
                            aria-hidden="true"
                          >
                            <svg viewBox="0 0 24 24" fill="none">
                              <path
                                d="m6 9 6 6 6-6"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        </button>
                      </h3>

                      <div
                        id={panelId}
                        className="afs-answer"
                        role="region"
                        aria-labelledby={triggerId}
                        hidden={!isOpen}
                      >
                        <div className="afs-answer-inner">
                          <span
                            className="afs-answer-rule"
                            aria-hidden="true"
                          />
                          <p>{item.answer}</p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="afs-bottom-note">
                <span className="afs-note-mark" aria-hidden="true">
                  i
                </span>
                <p>
                  Still have questions? Our team is here to guide you
                  through your yoga journey.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}   