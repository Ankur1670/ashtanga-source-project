"use client";

import { useState } from "react";
import Image from "next/image";
import { PiFlowerLotusDuotone, PiCheckBold, PiCaretDownBold } from "react-icons/pi";

import "./course-base.scss";
import "./SyllabusSection.scss";
import "./Hour200.scss";
import "./Hour300.scss";

/*
  300 HOUR SYLLABUS  (300 hour page)
  ----------------------------------
  Same design as the 100 hour syllabus. A long area scrolls inside its own tab.
  To change a point, edit the text in the list below.
  - title  : the name of the area (the tab)
  - groups : the headings inside the tab. level 4 = main heading, 5, 6, 7 = smaller headings.
  - points : the lines under a heading
  - image  : the photo shown on the right when the area is open
*/

const areas = [
    {
        "title":  "Hatha and Vinyasa Yoga",
        "groups":  [
                       {
                           "level": 4,
                           "title":  "Surya Namaskar and Chandra Namaskar",
                           "points":  [
                                          "Surya Namaskar: Pranamasana, Hasta Uttanasana, Padahastasana, Ashwa Sanchalanasana, Dandasana, Ashtanga Namaskar, Bhujangasana",
                                          "Chandra Namaskar: Ardha Chandrasana"
                                      ]
                       },
                       {
                           "level": 4,
                           "title":  "Advanced Asana List",
                           "points":  [
                                          "Stambhan Asana, Parivritti Janu Sirshasana, Hanumanasana, Brahmacharyasana",
                                          "Ardha Padma Paschimottanasana, Poorna Matsyendrasana, Tolangulasana, Matsyasana",
                                          "Yogamudrasana, Gupta Padmasana, Baddha Padmasana, Kukkutasana",
                                          "Garghasana, Shalabhasana, Hamsasana, Mayurasana, Padma Mayurasana",
                                          "Eka Padottanasana, Utthita Janu Sirshasana, Bhumi Pada Mastakasana, Moordhasana",
                                          "Padma Sarvangasana, Salamba Sirshasana, Niralamba Sirshasana, Oordhwa Padmasana",
                                          "Kapali Asana, Niralamba Paschimottanasana, Ardha Padma Padottanasana, Vatayanasana",
                                          "Pada Angushthasana, Poorna Bhujangasana, Koormasana, Poorna Shalabhasana",
                                          "Poorna Dhanurasana, Dhanurakarshanasana, Prishthasana, Grivasana",
                                          "Sirshapada Bhumi Sparshasana, Moolabandhasana, Gorakshasana, Astavakrasana",
                                          "Vrischikasana, Eka Pada Sirsasana, Utthan Eka Pada Sirsasana, Dwi Pada Sirshasana",
                                          "Dwi Pada Kandharasana, Kashyapasana, Padma Parvatasana, Vishwamitrasana"
                                      ]
                       }
                   ],
        "image":  "/images/gallary-300-hour-3.webp",
        "alt":  "Hatha and Vinyasa Yoga during the 300 hour yoga teacher training in Rishikesh"
    },
    {
        "title":  "Ashtanga Vinyasa Yoga",
        "groups":  [
                       {
                           "level": 4,
                           "title":  "Four-Week Ashtanga Plan",
                           "points":  [

                                      ]
                       },
                       {
                           "level": 5,
                           "title":  "Week 1 – Half Primary Series",
                           "points":  [
                                          "Recap of the Half Primary Series",
                                          "Memorising and understanding the sequence to prepare for Mysore practice"
                                      ]
                       },
                       {
                           "level": 5,
                           "title":  "Weeks 2  – Full Primary Series and Mysore Practice",
                           "points":  [
                                          "Mysore-style practice of the Ashtanga Vinyasa Yoga. Full Primary Series to help each of you develop at your own pace.",
                                          "Led Class of the Ashtanga Vinyasa",
                                          "Full Primary Series / Teaching practice"
                                      ]
                       },
                       {
                           "level": 5,
                           "title":  "Week 3 & 4 – Ashtanga Vinyasa Yoga — Intermediate Series (Second Series)",
                           "points":  [

                                      ]
                       },
                       {
                           "level": 6,
                           "title":  "1. Opening Sequence",
                           "points":  [
                                          "Surya Namaskara A — 5 rounds",
                                          "Surya Namaskara B — 5 rounds"
                                      ]
                       },
                       {
                           "level": 6,
                           "title":  "2. Standing Sequence",
                           "points":  [
                                          "Padangusthasana",
                                          "Pada Hastasana",
                                          "Utthita Trikonasana",
                                          "Parivrtta Trikonasana",
                                          "Utthita Parsvakonasana",
                                          "Parivrtta Parsvakonasana",
                                          "Prasarita Padottanasana A",
                                          "Prasarita Padottanasana B",
                                          "Prasarita Padottanasana C",
                                          "Prasarita Padottanasana D",
                                          "Parsvottanasana",
                                          "Utthita Hasta Padangusthasana",
                                          "Ardha Baddha Padmottanasana",
                                          "Utkatasana",
                                          "Virabhadrasana A",
                                          "Virabhadrasana B"
                                      ]
                       },
                       {
                           "level": 6,
                           "title":  "3. Intermediate Series — Nadi Shodhana",
                           "points":  [

                                      ]
                       },
                       {
                           "level": 7,
                           "title":  "Backbends",
                           "points":  [
                                          "Pashasana",
                                          "Krounchasana",
                                          "Shalabhasana A",
                                          "Shalabhasana B",
                                          "Bhekasana",
                                          "Dhanurasana",
                                          "Parsva Dhanurasana",
                                          "Ustrasana",
                                          "Laghu Vajrasana",
                                          "Kapotasana"
                                      ]
                       },
                       {
                           "level": 7,
                           "title":  "Leg Behind Head Sequence",
                           "points":  [
                                          "Supta Vajrasana",
                                          "Dwi Pada Sirsasana",
                                          "Yoga Nidrasana",
                                          "Tittibhasana",
                                          "Pincha Mayurasana",
                                          "Karandavasana",
                                          "Mayurasana",
                                          "Nakrasana"
                                      ]
                       },
                       {
                           "level": 7,
                           "title":  "Standing and Seated Postures",
                           "points":  [
                                          "Vatayanasana",
                                          "Parighasana",
                                          "Gomukhasana",
                                          "Supta Urdhva Pada Vajrasana"
                                      ]
                       },
                       {
                           "level": 7,
                           "title":  "Headstand Sequence",
                           "points":  [
                                          "Mukta Hasta Sirsasana A",
                                          "Mukta Hasta Sirsasana B",
                                          "Mukta Hasta Sirsasana C",
                                          "Baddha Hasta Sirsasana A",
                                          "Baddha Hasta Sirsasana B",
                                          "Baddha Hasta Sirsasana C",
                                          "Baddha Hasta Sirsasana D"
                                      ]
                       },
                       {
                           "level": 6,
                           "title":  "4. Closing Sequence",
                           "points":  [
                                          "Urdhva Dhanurasana",
                                          "Paschimottanasana",
                                          "Sarvangasana",
                                          "Halasana",
                                          "Karnapidasana",
                                          "Urdhva Padmasana",
                                          "Pindasana",
                                          "Matsyasana",
                                          "Uttana Padasana",
                                          "Sirsasana",
                                          "Baddha Padmasana",
                                          "Yoga Mudra",
                                          "Padmasana",
                                          "Utpluthih",
                                          "Shavasana"
                                      ]
                       }
                   ],
        "image":  "/images/gallary-300-hour-9.webp",
        "alt":  "Ashtanga Vinyasa Yoga during the 300 hour yoga teacher training in Rishikesh"
    },
    {
        "title":  "Pranayama, Mudra, Bandha and Shatkarma",
        "groups":  [
                       {
                           "level": 4,
                           "title":  "Pranayama Techniques",
                           "points":  [
                                          "What is pranayama, three best postures for pranayama",
                                          "Clavicular, thoracic, Nadi Shodhana (Anulom Vilom)",
                                          "Bhastrika, Kapalbhati, Bhramari, Ujjayi",
                                          "Sheetali, Sheetkari, Surya Bhedana, Chandra Bhedi",
                                          "Murcha, Udgeeth, Plavini, Simhasana"
                                      ]
                       },
                       {
                           "level": 4,
                           "title":  "Mudras, Bandhas and Mantras",
                           "points":  [
                                          "Gyan, Yoni, Bhairava, Ashwini, Vayu, Pran, Prithvi and Kaki mudras",
                                          "Mula Bandha, Uddiyana Bandha, Jalandhara Bandha, Maha Bandha",
                                          "Om Namah Shivaya, Maha Mrityunjaya, Surya, Chandra, Mangala, Buddha, Shukra and Shani mantras"
                                      ]
                       },
                       {
                           "level": 4,
                           "title":  "Jal Neti and Sutra Neti",
                           "points":  [
                                          "Jal Neti",
                                          "Sutra Neti"
                                      ]
                       }
                   ],
        "image":  "/images/gallary-300-hour-7.webp",
        "alt":  "Pranayama, Mudra, Bandha and Shatkarma during the 300 hour yoga teacher training in Rishikesh"
    },
    {
        "title":  "Meditation",
        "groups":  [
                       {
                           "level": 4,
                           "title":  "Mantra and Chakra Meditations",
                           "points":  [
                                          "What is meditation and its benefits",
                                          "Aum, Om Namaha Shivaya, Sarve Bhavantu Sukhinah, Om Mani Padme Hum",
                                          "Hare Krishna Kirtan, self-surrender meditation",
                                          "Muladhara, Swadhisthana, Manipura, Anahata, Vishuddha, Ajna and Sahasrara chakra mantra meditations"
                                      ]
                       },
                       {
                           "level": 4,
                           "title":  "Yoga Nidra, Vipassana, Tratak and Sound Bowl Meditation",
                           "points":  [
                                          "Yoga Nidra, Yoga Nidra with sound healing bowls",
                                          "Vipassana, Jyoti Tratak",
                                          "Sound healing bowls and gong meditation",
                                          "Dynamic moving meditation, walking meditation",
                                          "Breathing awareness, thought observation",
                                          "Meditation poses: Sukhasana, Ardha Padmasana, Padmasana"
                                      ]
                       }
                   ],
        "image":  "/images/gallary-300-hour-4.webp",
        "alt":  "Meditation during the 300 hour yoga teacher training in Rishikesh"
    },
    {
        "title":  "Yoga Therapy and Ayurveda",
        "groups":  [
                       {
                           "level": 4,
                           "title":  "Yoga Therapy",
                           "points":  [

                                      ]
                       },
                       {
                           "level": 5,
                           "title":  "Musculoskeletal and Digestive Issues",
                           "points":  [
                                          "Definition, fundamentals and principles of yoga therapy",
                                          "Arthritis, osteoporosis, back pain",
                                          "Constipation, irritable bowel syndrome"
                                      ]
                       },
                       {
                           "level": 5,
                           "title":  "Respiratory and Nervous System Issues",
                           "points":  [
                                          "Asthma, sinusitis",
                                          "Anxiety, migraine, depression"
                                      ]
                       },
                       {
                           "level": 4,
                           "title":  "Ayurveda",
                           "points":  [

                                      ]
                       },
                       {
                           "level": 5,
                           "title":  "Doshas, Prakriti and Agni",
                           "points":  [
                                          "Introduction, definition and origin",
                                          "Dosha, dhatu, mala, agni and ama",
                                          "Prakriti (body constitution) and questionnaire"
                                      ]
                       },
                       {
                           "level": 5,
                           "title":  "Diet According to Doshas",
                           "points":  [
                                          "Ayurvedic dietary rules",
                                          "Ashta Ahara Vidhi Vishesha Ayatana",
                                          "Diet according to doshas"
                                      ]
                       }
                   ],
        "image":  "/images/gallary-300-hour-5.webp",
        "alt":  "Yoga Therapy and Ayurveda during the 300 hour yoga teacher training in Rishikesh"
    },
    {
        "title":  "Yoga Philosophy",
        "groups":  [
                       {
                           "level": 4,
                           "title":  "Shad Darshan and Sankhya",
                           "points":  [
                                          "Meaning of the word yoga and its goal",
                                          "Shad Darshan: Aastika and Naastika Darshan",
                                          "Sankhya Darshan: Prakriti and Purusha"
                                      ]
                       },
                       {
                           "level": 4,
                           "title":  "Patanjali Yoga Sutras, Chapters 1 to 3",
                           "points":  [
                                          "Introduction and the four chapters of the Yoga Sutras",
                                          "Chapter 1, Chapter 2, Chapter 3"
                                      ]
                       }
                   ],
        "image":  "/images/gallary-300-hour-1.webp",
        "alt":  "Yoga Philosophy during the 300 hour yoga teacher training in Rishikesh"
    },
    {
        "title":  "Anatomy and Physiology",
        "groups":  [
                       {
                           "level": 4,
                           "title":  "Skeletal, Shoulder, Pelvic and Spine Anatomy",
                           "points":  [
                                          "Skeletal system and function",
                                          "Shoulder anatomy with important muscles",
                                          "Pelvic girdle with muscle names",
                                          "Spine anatomy and its importance in yoga practice"
                                      ]
                       },
                       {
                           "level": 4,
                           "title":  "Body Systems, Chakras, Nadis and Panchakosha",
                           "points":  [
                                          "Respiratory, circulatory, digestive and nervous systems: function and problems",
                                          "Kundalini Shakti, chakras and the endocrine system",
                                          "Nadis, prana, panchakosha"
                                      ]
                       }
                   ],
        "image":  "/images/gallary-300-hour-6.webp",
        "alt":  "Anatomy and Physiology during the 300 hour yoga teacher training in Rishikesh"
    },
    {
        "title":  "Teaching Practice and Evaluation",
        "groups":  [
                       {
                           "level": 4,
                           "title":  "Demonstration, Alignment and Instructions",
                           "points":  [
                                          "Demonstration and teaching methodology",
                                          "Alignment",
                                          "Instructions"
                                      ]
                       },
                       {
                           "level": 4,
                           "title":  "Written Test, Practical Test, Attendance and Behaviour",
                           "points":  [
                                          "Written test",
                                          "Asana practical test",
                                          "Attendance",
                                          "Performance and behaviour"
                                      ]
                       }
                   ],
        "image":  "/images/gallary-300-hour-2.webp",
        "alt":  "Teaching Practice and Evaluation during the 300 hour yoga teacher training in Rishikesh"
    }
];

export default function Hour300SyllabusSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeArea = areas[activeIndex];

  return (
    <section
      id="syllabus-curriculum-300"
      className="cs-section cs-syl-section h200-syl h300-syl"
      aria-labelledby="syllabus-300-title"
    >
      <div className="container">
        {/* HEADER */}
        <header className="cs-syl-header">
          <h2 id="syllabus-300-title">
            300 Hour Yoga Teacher Training <em>Syllabus</em>
          </h2>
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
                      id={`syllabus-300-trigger-${index}`}
                      aria-expanded={isActive}
                      aria-controls={`syllabus-300-panel-${index}`}
                      onClick={() => setActiveIndex(index)}
                    >
                      <span className="cs-syl-icon" aria-hidden="true">
                        <PiFlowerLotusDuotone />
                      </span>

                      <span className="cs-syl-trigger__title">{area.title}</span>

                      <span className="cs-syl-toggle" aria-hidden="true">
                        <PiCaretDownBold />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`syllabus-300-panel-${index}`}
                    className="cs-syl-panel"
                    role="region"
                    aria-labelledby={`syllabus-300-trigger-${index}`}
                  >
                    <div className="cs-syl-panel__inner" tabIndex={isActive ? 0 : -1}>
                      {area.groups.map((group, gi) => {
                        const Heading = group.level === 4 ? "h4" : group.level === 5 ? "h5" : "h6";

                        return (
                          <div className={`h200-syl-group h300-lvl-${group.level}`} key={`${group.title}-${gi}`}>
                            <Heading>{group.title}</Heading>

                            {group.points.length > 0 && (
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
                            )}
                          </div>
                        );
                      })}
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
                <span className="cs-syl-card__tag">300 HOUR YOGA TTC</span>
                <p>{activeArea.title}</p>

                <div className="cs-syl-pager">
                  {areas.map((area, index) => (
                    <button
                      type="button"
                      key={area.title}
                      className={activeIndex === index ? "is-active" : ""}
                      aria-label={area.title}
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
