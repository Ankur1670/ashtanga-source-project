import Image from "next/image";
import {
  PiPersonSimpleTaiChiDuotone,
  PiSunHorizonDuotone,
  PiCubeDuotone,
  PiWindDuotone,
  PiFlowerLotusDuotone,
  PiTreeStructureDuotone,
  PiBoneDuotone,
  PiChalkboardTeacherDuotone,
  PiStarDuotone,
  PiHeartbeatDuotone,
  PiBrainDuotone,
} from "react-icons/pi";

import "./course-base.scss";
import "./GainSection.scss";

/*
  WHAT YOU WILL GAIN
  ------------------
  To change a skill, edit the text in the list below.
  Each skill has its own icon (the first item in each pair).
*/

const skills = [
  {
    icon: PiPersonSimpleTaiChiDuotone,
    text: "Maintain basic ashtanga vinyasa and Hatha postures with good alignment",
  },
  {
    icon: PiSunHorizonDuotone,
    text: "Practice the opening sequence and sun salutations",
  },
  {
    icon: PiCubeDuotone,
    text: "Use props to ensure poses are safe",
  },
  {
    icon: PiWindDuotone,
    text: "Follow breathing and cleansing practices",
  },
  {
    icon: PiFlowerLotusDuotone,
    text: "Sit for meditation and guide a simple meditation",
  },
  {
    icon: PiTreeStructureDuotone,
    text: "Understand the eight limbs of yoga",
  },
  {
    icon: PiBoneDuotone,
    text: "Be able to identify the primary parts of the body and their movement",
  },
  {
    icon: PiChalkboardTeacherDuotone,
    text: "Learn the first steps of teaching, alignment and adjustment",
  },
];

export default function GainSection() {
  return (
    <section
      id="what-you-will-gain"
      className="cs-section cs-gain-section"
      aria-labelledby="what-you-will-gain-title"
    >
      <div className="container">
        {/* HEADER */}
        <header className="cs-gain-header">
          <h2 id="what-you-will-gain-title">
            What You Will Gain from This{" "}
            <span>100 Hour Yoga Teacher Training</span> Course
          </h2>

          <p>
            This 100 hour yoga teacher training course in Rishikesh gives you
            both practical and theoretical knowledge.
          </p>

          <p>You learn the skills which you can easily use, such as:</p>
        </header>

        <div className="cs-gain-layout">
          {/* SKILLS (no box) */}
          <div className="cs-gain-skills cs-reveal">
            <div className="cs-gain-title">
              <span className="cs-gain-icon" aria-hidden="true">
                <PiStarDuotone />
              </span>
              <h3>Skills You Learn</h3>
            </div>

            <ul className="cs-gain-list">
              {skills.map(({ icon: Icon, text }) => (
                <li key={text}>
                  <span className="cs-gain-icon cs-gain-icon--sm" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="cs-gain-list__text">{text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* IMAGE (no text) */}
          <div className="cs-gain-visual cs-reveal">
            <div className="cs-gain-dots" aria-hidden="true" />
            <div className="cs-gain-ring" aria-hidden="true" />

            <div className="cs-gain-image">
              <Image
                src="/images/gallary-100-hour-5.webp"
                alt="Yoga practice during 100 Hour Yoga Teacher Training"
                fill
                sizes="(max-width: 991px) 100vw, 40vw"
                quality={90}
              />
              <div className="cs-gain-image__overlay" />
              <span className="cs-gain-image__shine" />
            </div>
          </div>
        </div>

        {/* BENEFITS */}
        <div className="cs-gain-benefits cs-reveal">
          <div className="cs-gain-benefits__head">
            <span className="cs-gain-icon" aria-hidden="true">
              <PiHeartbeatDuotone />
            </span>
            <h3>Benefits for Body and Mind</h3>
          </div>

          <div className="cs-gain-benefits__body">
            <p>
              Daily practice builds flexibility, strength and balance. Slow
              breathing and meditation puts the mind at ease. Many students
              feel more relaxed, sleep better and gain more concentration power.
            </p>

            <div className="cs-gain-symbols" aria-hidden="true">
              <span className="cs-gain-icon cs-gain-icon--sm">
                <PiPersonSimpleTaiChiDuotone />
              </span>
              <span className="cs-gain-icon cs-gain-icon--sm">
                <PiWindDuotone />
              </span>
              <span className="cs-gain-icon cs-gain-icon--sm">
                <PiBrainDuotone />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
