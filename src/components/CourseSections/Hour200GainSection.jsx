import Image from "next/image";
import {
  PiChatCircleTextDuotone,
  PiPersonSimpleTaiChiDuotone,
  PiHandHeartDuotone,
  PiShieldCheckDuotone,
  PiListChecksDuotone,
  PiTreeStructureDuotone,
  PiPlantDuotone,
  PiSlidersHorizontalDuotone,
  PiFlagDuotone,
  PiEyeDuotone,
  PiPuzzlePieceDuotone,
  PiStarDuotone,
} from "react-icons/pi";

import "./course-base.scss";
import "./GainSection.scss";
import "./Hour200.scss";

/*
  SKILLS YOU GAIN AS A CERTIFIED YOGA TEACHER  (200 hour page)
  ------------------------------------------------------------
  Same design as the 100 hour "What you will gain" section.
  To change a skill, edit the text in the lists below.
*/

const groups = [
  {
    icon: PiStarDuotone,
    title: "Teaching Confidence",
    text: "Practice teaching with your peers builds confidence in front of a group, one session at a time.",
    items: [],
  },
  {
    icon: PiChatCircleTextDuotone,
    title: "Clear Communication and Cueing",
    items: [
      { icon: PiChatCircleTextDuotone, text: "Give clear verbal instructions" },
      { icon: PiPersonSimpleTaiChiDuotone, text: "Demonstrate postures with confidence" },
      { icon: PiHandHeartDuotone, text: "Create a warm, welcoming class atmosphere" },
      { icon: PiShieldCheckDuotone, text: "Guide students safely" },
    ],
  },
  {
    icon: PiListChecksDuotone,
    title: "Class Planning and Progression",
    items: [
      { icon: PiListChecksDuotone, text: "Create balanced sequences" },
      { icon: PiTreeStructureDuotone, text: "Plan class flow" },
      { icon: PiPlantDuotone, text: "Design beginner-friendly sessions" },
      { icon: PiSlidersHorizontalDuotone, text: "Offer variations for different levels" },
    ],
  },
  {
    icon: PiFlagDuotone,
    title: "Leadership, Patience and Professional Habits",
    items: [
      { icon: PiFlagDuotone, text: "Leadership and self-discipline" },
      { icon: PiEyeDuotone, text: "Patience and observation" },
      { icon: PiPuzzlePieceDuotone, text: "Problem-solving" },
    ],
  },
];

export default function Hour200GainSection() {
  return (
    <section
      id="skills-you-gain"
      className="cs-section cs-gain-section"
      aria-labelledby="skills-you-gain-title"
    >
      <div className="container">
        {/* HEADER */}
        <header className="cs-gain-header">
          <h2 id="skills-you-gain-title">
            Skills You Gain as a <span>Certified Yoga Teacher</span>
          </h2>
        </header>

        <div className="cs-gain-layout">
          {/* SKILLS (no box) */}
          <div className="cs-gain-skills cs-reveal">
            {groups.map((group) => (
              <div className="h200-gain-group" key={group.title}>
                <div className="cs-gain-title">
                  <span className="cs-gain-icon" aria-hidden="true">
                    <group.icon />
                  </span>
                  <h3>{group.title}</h3>
                </div>

                {group.text && <p className="h200-gain-text">{group.text}</p>}

                <ul className="cs-gain-list">
                  {group.items.map(({ icon: Icon, text }) => (
                    <li key={text}>
                      <span className="cs-gain-icon cs-gain-icon--sm" aria-hidden="true">
                        <Icon />
                      </span>
                      <span className="cs-gain-list__text">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* TWO IMAGES (no text), together as tall as the list */}
          <div className="cs-gain-visual h200-gain-visual cs-reveal">
            <div className="cs-gain-dots" aria-hidden="true" />

            <figure className="cs-gain-image h200-gain-img h200-gain-img--a">
              <Image
                src="/images/gallary-200-hour-5.webp"
                alt="Yoga practice during 200 Hour Yoga Teacher Training"
                fill
                sizes="(max-width: 991px) 100vw, 40vw"
              />
              <div className="cs-gain-image__overlay" />
              <span className="cs-gain-image__shine" />
            </figure>

            <figure className="cs-gain-image h200-gain-img h200-gain-img--b">
              <Image
                src="/images/gallary-200-hour-2.webp"
                alt="Teachers and students together at the yoga school in Rishikesh"
                fill
                sizes="(max-width: 991px) 100vw, 40vw"
              />
              <div className="cs-gain-image__overlay" />
              <span className="cs-gain-image__shine" />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
