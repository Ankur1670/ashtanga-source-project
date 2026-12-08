"use client";

import { useState } from "react";
import Image from "next/image";
import { PiFlowerLotusDuotone, PiCheckBold, PiCaretDownBold } from "react-icons/pi";

import "./course-base.scss";
import "./SyllabusSection.scss";

/*
  SYLLABUS
  --------
  To change a topic, edit the text below.
  - Every topic uses the same lotus icon.
  - title / points : the words shown on the left
  - image          : the photo shown on the right when the topic is open
  - fallback       : a photo used only if the image above is missing
*/

const syllabus = [
  {
    title: "Ashtanga Vinyasa Yoga",
    image: "/images/gallary-100-hour-1.webp",
    fallback: "/images/gallary-100-hour-1.webp",
    alt: "Ashtanga Vinyasa Yoga practice",
    points: [
      "History and introduction",
      "Opening sequence: Samasthiti, Surya Namaskar A and B",
      "Standing asanas: Padangusthasana to Virabhadrasana",
      "Use of props: blocks and straps",
    ],
  },
  {
    title: "Hatha Yoga, Alignment and Teaching Methodology",
    image: "/images/gallary-100-hour-2.webp",
    fallback: "/images/gallary-100-hour-2.webp",
    alt: "Hatha Yoga and alignment practice",
    points: [
      "Hatha yoga philosophy and aims",
      "Standing, forward fold, backbend and twist poses",
      "Surya and Chandra Namaskar",
      "Alignment and adjustment",
      "Learning methodology: plan and explain the lesson, demonstrate how to do it.",
    ],
  },
  {
    title: "Pranayama and Shatkarma",
    image: "/images/gallary-100-hour-3.webp",
    fallback: "/images/gallary-100-hour-3.webp",
    alt: "Pranayama and breathing practice",
    points: ["Pranayama techniques and benefits", "Jal Neti", "Sutra Neti"],
  },
  {
    title: "Meditation",
    image: "/images/gallary-100-hour-4.webp",
    fallback: "/images/gallary-100-hour-4.webp",
    alt: "Meditation practice during yoga teacher training",
    points: [
      "What meditation is and is not",
      "Om and Shiva Mantra Meditation",
      "Anapana (breath awareness)",
      "Chakra meditation",
      "Dynamic meditation",
      "Yoga Nidra",
      "Nada Brahma and sound healing",
    ],
  },
  {
    title: "Yoga Philosophy",
    image: "/images/gallary-100-hour-5.webp",
    fallback: "/images/gallary-100-hour-5.webp",
    alt: "Yoga philosophy learning session",
    points: [
      "Meaning and goals of yoga",
      "Three kinds of suffering",
      "Classical and modern yoga",
      "Patanjali Yoga Sutras",
      "Eight limbs of yoga",
      "Four paths: Karma, Bhakti, Jnana and Dhyana",
    ],
  },
  {
    title: "Yoga - Anatomy and physiology.",
    image: "/images/gallary-100-hour-6.webp",
    fallback: "/images/gallary-100-hour-6.webp",
    alt: "Yoga anatomy and physiology learning",
    points: [
      "Body planes",
      "Basic building blocks of the body",
      "Skeleton and joints",
      "Muscles",
      "Spine and movement",
    ],
  },
];

export default function SyllabusSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [missing, setMissing] = useState({});

  const activeTopic = syllabus[activeIndex];

  return (
    <section
      id="syllabus-curriculum"
      className="cs-section cs-syl-section"
      aria-labelledby="syllabus-title"
    >
      <div className="container">
        {/* HEADER */}
        <header className="cs-syl-header">
         

          <h2 id="syllabus-title">
            100 Hour Yoga TTC in Rishikesh:{" "}
            <span>Syllabus and Curriculum</span>
          </h2>

          <p>
            The 100 hours consist of 88 hours in class (11 training days × 8
            hours) and 12 hours of independent study.
          </p>
        </header>

        <div className="cs-syl-layout">
          {/* LEFT: topics */}
          <div className="cs-syl-list">
            {syllabus.map((item, index) => {
              const isActive = activeIndex === index;

              return (
                <article
                  className={`cs-syl-item ${isActive ? "is-active" : ""}`}
                  key={item.title}
                >
                  <h3 className="cs-syl-heading">
                    <button
                      type="button"
                      className="cs-syl-trigger"
                      id={`syllabus-trigger-${index}`}
                      aria-expanded={isActive}
                      aria-controls={`syllabus-panel-${index}`}
                      onClick={() => setActiveIndex(index)}
                    >
                      <span className="cs-syl-icon" aria-hidden="true">
                        <PiFlowerLotusDuotone />
                      </span>

                      <span className="cs-syl-trigger__title">{item.title}</span>

                      <span className="cs-syl-toggle" aria-hidden="true">
                        <PiCaretDownBold />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`syllabus-panel-${index}`}
                    className="cs-syl-panel"
                    role="region"
                    aria-labelledby={`syllabus-trigger-${index}`}
                  >
                    <div className="cs-syl-panel__inner">
                      <ul className="cs-syl-points">
                        {item.points.map((point) => (
                          <li key={point}>
                            <span className="cs-syl-check" aria-hidden="true">
                              <PiCheckBold />
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* RIGHT: photo (always as tall as the list) */}
          <div className="cs-syl-visual">
            <div className="cs-syl-image">
              {syllabus.map((item, index) => (
                <div
                  className={`cs-syl-slide ${
                    activeIndex === index ? "is-active" : ""
                  }`}
                  key={item.title}
                >
                  <Image
                    src={missing[index] ? item.fallback : item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 991px) 100vw, 45vw"
                    onError={() =>
                      setMissing((prev) =>
                        prev[index] ? prev : { ...prev, [index]: true }
                      )
                    }
                  />
                </div>
              ))}

              <div className="cs-syl-image__overlay" aria-hidden="true" />
              <span className="cs-syl-image__shine" aria-hidden="true" />

              <div className="cs-syl-card">
                <span className="cs-syl-card__tag">100 HOUR YOGA TTC</span>
                <p>{activeTopic.title}</p>

                <div className="cs-syl-pager">
                  {syllabus.map((item, index) => (
                    <button
                      type="button"
                      key={item.title}
                      className={activeIndex === index ? "is-active" : ""}
                      aria-label={item.title}
                      aria-pressed={activeIndex === index}
                      onClick={() => setActiveIndex(index)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
