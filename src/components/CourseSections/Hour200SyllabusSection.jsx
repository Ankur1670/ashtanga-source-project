"use client";

import { useState } from "react";
import Image from "next/image";
import { PiFlowerLotusDuotone, PiCheckBold, PiCaretDownBold } from "react-icons/pi";

import "./course-base.scss";
import "./SyllabusSection.scss";
import "./Hour200.scss";

/*
  200 HOUR SYLLABUS  (200 hour page)
  ----------------------------------
  Same design as the 100 hour syllabus.
  To change a point, edit the text in the lists below.
  - Every area uses the same lotus icon.
  - hours : the hours shown after the area name
  - image : the photo shown on the right when the area is open
*/

const areas = [
  {
    title: "Techniques, Training and Practice",
    hours: "110",
    image: "/images/gallary-200-hour-3.webp",
    alt: "Students practising asana during 200 hour yoga teacher training",
    groups: [
      {
        title: "Ashtanga Vinyasa Asana",
        points: [
          "History and introduction to Ashtanga Vinyasa yoga",
          "Opening sequence: Samasthiti, Surya Namaskar A and B",
          "Standing sequence asanas",
          "Primary series (seated) asanas",
          "Finishing sequence asanas",
          "Mysore style practice",
          "Use of yoga props",
        ],
      },
      {
        title: "Hatha Yoga Asana",
        points: [
          "Philosophy, scriptures and aims of Hatha yoga",
          "Surya Namaskar and Chandra Namaskar",
          "Warm-up and loosening practices",
          "Shashankasana, Marjari-asana, Bitilasana, Vyaghrasana",
          "Ushtrasana, Dhanurasana, Bhujangasana, Setu Asana",
          "Trikonasana, Parivrtta Trikonasana, Virabhadrasana series",
          "Paschimottanasana, Janu Sirshasana, Navasana, Ardha Matsyendrasana",
          "Garudasana, Natarajasana, Bakasana, Vashishthasana",
          "Sarvangasana, Halasana, Chakrasana, Sirshasana",
        ],
      },
      {
        title:
          "Standing, Seated, Forward Bends, Backbends, Twists and Balancing Postures",
        points: [
          "Standing postures",
          "Seated postures",
          "Forward bends",
          "Backbends",
          "Twists",
          "Balancing postures",
          "Relaxation techniques",
        ],
      },
      {
        title: "Pranayama and Jal Neti",
        points: [
          "Jal Neti and Sutra Neti",
          "Best postures for pranayama",
          "Nadi Shodhana and Anulom Vilom",
          "Bhastrika and Kapalbhati",
          "Bhramari, Sheetali and Sheetkari",
          "Surya Bhedana and Chandra Bhedi",
          "Antar Kumbhaka and Bahir Kumbhaka",
          "Clavicular, thoracic and diaphragmatic breathing",
          "Chin Mudra and Bhairava Mudra",
        ],
      },
      {
        title: "Meditation, Mantra and Singing Bowl Meditation",
        points: [
          "Basics and history of meditation",
          "OM mantra and Shiva mantra meditation",
          "Breath awareness (Anapana) and body awareness meditation",
          "Chakra meditation and Trataka",
          "Nada Brahma and singing bowl meditation",
          "Yoga Nidra",
          "Dynamic and Kirtan meditation",
          "Vipassana (silence)",
          "Meditation postures: Sukhasana, Ardha Padmasana, Dhyana Mudra",
        ],
      },
      {
        title: "Kundalini Yoga and Weekly Yin / Restorative Class",
        points: [
          "Introduction to Kundalini yoga",
          "Kriyas and breathing practices",
          "Weekly Yin and restorative yoga class",
          "Use of props and relaxation",
        ],
      },
    ],
  },
  {
    title: "Anatomy and Physiology",
    hours: "20",
    image: "/images/gallary-200-hour-5.webp",
    alt: "Yoga practice beside a skeleton model during anatomy classes",
    groups: [
      {
        title: "Skeletal, Muscular and Respiratory Systems",
        points: [
          "Introduction to the human body",
          "Body planes and directional terms",
          "Cells, tissues and organs",
          "Skeletal system: axial and appendicular",
          "Shoulder girdle and pelvic girdle",
          "Muscular system",
          "Respiratory and digestive systems",
        ],
      },
      {
        title: "Body Mechanics and Injury Prevention",
        points: [
          "Types of joints and angular movements",
          "Deformities of the spine",
          "Safe movement principles",
          "Injury prevention in asana practice",
        ],
      },
    ],
  },
  {
    title: "Yoga Humanities",
    hours: "30",
    image: "/images/gallary-200-hour-1.webp",
    alt: "Students sitting together for a yoga philosophy class",
    groups: [
      {
        title: "History and Philosophy of Yoga",
        points: [
          "Meaning and goal of yoga",
          "History and development of yoga",
          "Eight limbs of yoga",
          "Karma, Bhakti, Gyan and Dhyana yoga",
          "Trigunas: Sattva, Rajas and Tamas",
          "Teachings of the Buddha and Ramana Maharshi",
        ],
      },
      {
        title: "Yogic Ethics and Lifestyle Principles",
        points: [
          "Yamas and Niyamas",
          "Pratyahara, Dharana, Dhyana and Samadhi",
          "Yogic lifestyle and mind-body awareness",
        ],
      },
      {
        title: "Ayurveda Basics",
        points: [
          "Lifestyle according to Ayurveda",
          "Ayurveda cooking class",
          "Introduction to a Satvik diet",
        ],
      },
    ],
  },
  {
    title: "Professional Essentials",
    hours: "40",
    image: "/images/gallary-200-hour-2.webp",
    alt: "Teachers and students together at the yoga school in Rishikesh",
    groups: [
      {
        title: "Teaching Methodology",
        points: [
          "Class planning and structure",
          "Verbal communication",
          "Student observation",
          "Classroom management",
          "Creating safe learning spaces",
        ],
      },
      {
        title: "Alignment and Adjustments",
        points: [
          "Postural awareness",
          "Common alignment principles",
          "Safe adjustment techniques",
          "Options for different abilities",
        ],
      },
      {
        title: "Class Sequencing and Practice Teaching",
        points: [
          "Creating balanced sequences",
          "Planning beginner-friendly classes",
          "Peer teaching sessions",
          "Teaching in a supportive group",
        ],
      },
      {
        title: "Voice, Demonstration and Feedback",
        points: [
          "Clear instructions and cueing",
          "Demonstration techniques",
          "Constructive feedback from teachers",
          "Building teaching presence",
        ],
      },
    ],
  },
];


export default function Hour200SyllabusSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeArea = areas[activeIndex];
  const fullTitle = (area) => `${area.title} (${area.hours} Hours)`;

  return (
    <section
      id="syllabus-curriculum-200"
      className="cs-section cs-syl-section h200-syl"
      aria-labelledby="syllabus-200-title"
    >
      <div className="container">
        {/* HEADER */}
        <header className="cs-syl-header">
          <h2 id="syllabus-200-title">
            200 Hour Yoga Teacher Training Course in Rishikesh:{" "}
            <span>Syllabus and Curriculum</span>
          </h2>

          <p>The syllabus is divided into four areas that add up to 200 hours.</p>
        </header>

        <div className="cs-syl-layout">
          {/* LEFT: areas */}
          <div className="cs-syl-list">
            {areas.map((area, index) => {
              const isActive = activeIndex === index;

              return (
                <article
                  className={`cs-syl-item ${isActive ? "is-active" : ""}`}
                  key={area.title}
                >
                  <h3 className="cs-syl-heading">
                    <button
                      type="button"
                      className="cs-syl-trigger"
                      id={`syllabus-200-trigger-${index}`}
                      aria-expanded={isActive}
                      aria-controls={`syllabus-200-panel-${index}`}
                      onClick={() => setActiveIndex(index)}
                    >
                      <span className="cs-syl-icon" aria-hidden="true">
                        <PiFlowerLotusDuotone />
                      </span>

                      <span className="cs-syl-trigger__title">{fullTitle(area)}</span>

                      <span className="cs-syl-toggle" aria-hidden="true">
                        <PiCaretDownBold />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`syllabus-200-panel-${index}`}
                    className="cs-syl-panel"
                    role="region"
                    aria-labelledby={`syllabus-200-trigger-${index}`}
                  >
                    <div className="cs-syl-panel__inner" tabIndex={isActive ? 0 : -1}>
                      {area.groups.map((group) => (
                        <div className="h200-syl-group" key={group.title}>
                          <h4>{group.title}</h4>

                          <ul className="cs-syl-points">
                            {group.points.map((point) => (
                              <li key={point}>
                                <span className="cs-syl-check" aria-hidden="true">
                                  <PiCheckBold />
                                </span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* RIGHT: photo (always as tall as the list) */}
          <div className="cs-syl-visual">
            <div className="cs-syl-image">
              {areas.map((area, index) => (
                <div
                  className={`cs-syl-slide ${activeIndex === index ? "is-active" : ""}`}
                  key={area.title}
                >
                  <Image
                    src={area.image}
                    alt={area.alt}
                    fill
                    sizes="(max-width: 991px) 100vw, 45vw"
                  />
                </div>
              ))}

              <div className="cs-syl-image__overlay" aria-hidden="true" />
              <span className="cs-syl-image__shine" aria-hidden="true" />

              <div className="cs-syl-card">
                <span className="cs-syl-card__tag">200 HOUR YOGA TTC</span>
                <p>{fullTitle(activeArea)}</p>

                <div className="cs-syl-pager">
                  {areas.map((area, index) => (
                    <button
                      type="button"
                      key={area.title}
                      className={activeIndex === index ? "is-active" : ""}
                      aria-label={fullTitle(area)}
                      aria-pressed={activeIndex === index}
                      onClick={() => setActiveIndex(index)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="h200-syl-note">
          A special Yin/Restorative yoga class is held once a week.
        </p>
      </div>
    </section>
  );
}