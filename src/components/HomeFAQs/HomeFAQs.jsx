"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import "./HomeFAQs.scss";
import { faqs } from "./faqs";

export default function HomeFAQs() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex((currentIndex) =>
      currentIndex === index ? -1 : index
    );
  };

  return (
    <section
      className="home-faqs"
      aria-labelledby="home-faqs-title"
    >
      <span
        className="home-faqs__orb home-faqs__orb--one"
        aria-hidden="true"
      />
      <span
        className="home-faqs__orb home-faqs__orb--two"
        aria-hidden="true"
      />

      <div className="container home-faqs__container">
        <div className="home-faqs__heading">
          <span className="home-faqs__eyebrow">
            <span className="home-faqs__eyebrow-dot" />
            YOUR QUESTIONS, ANSWERED
          </span>

          <h2 id="home-faqs-title">
            Frequently <span>Asked</span> Questions about Yoga School In
            Rishikesh
          </h2>

          <p>
            Everything you need to know before beginning your yoga
            journey in Rishikesh.
          </p>
        </div>

        <div className="row home-faqs__row">
          <div className="col-12">
            <div className="home-faqs__list">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;
                const answerId = `home-faq-answer-${index}`;
                const questionId = `home-faq-question-${index}`;

                return (
                  <article
                    className={`home-faqs__item ${
                      isOpen ? "is-open" : ""
                    }`}
                    key={faq.question}
                  >
                    <h3 className="home-faqs__question-heading">
                      <button
                        type="button"
                        id={questionId}
                        className="home-faqs__question"
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        onClick={() => toggleFAQ(index)}
                      >
                        <span className="home-faqs__number">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="home-faqs__question-text">
                          {faq.question}
                        </span>

                        <span className="home-faqs__toggle">
                          {isOpen ? (
                            <Minus size={19} />
                          ) : (
                            <Plus size={19} />
                          )}
                        </span>
                      </button>
                    </h3>

                    <div
                      id={answerId}
                      className="home-faqs__answer-wrap"
                      hidden={!isOpen}
                      role="region"
                      aria-labelledby={questionId}
                    >
                      <div className="home-faqs__answer">
                        <span
                          className="home-faqs__answer-line"
                          aria-hidden="true"
                        />
                        <p>{faq.answer}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
