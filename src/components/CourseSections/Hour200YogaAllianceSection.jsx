import {
  PiSealCheckDuotone,
  PiPathDuotone,
  PiCheckBold,
} from "react-icons/pi";

import "./course-base.scss";
import "./WhyChooseSection.scss";
import "./Hour200.scss";

/*
  YOGA ALLIANCE RYT 200: CERTIFICATION AND REGISTRATION  (200 hour page)
  ----------------------------------------------------------------------
  Same card design as the 100 hour "Why choose" section.
  To change the words, edit the text between the tags below.
*/

const recognition = [
  "The subject and syllabus content of the Course meets the international standard of yoga teaching.",
  "Your teaching skills are developed through a tested and structured teaching syllabus.",
  "The qualification is recognised by employers and studios worldwide.",
  "You can teach classes, workshops and private sessions.",
];

const pathway = [
  "Complete all classes, assessments and the attendance requirement.",
  "Receive your certificate from our school.",
  "Create your profile on the Yoga Alliance website.",
  "Submit your certificate and pay the registration fee.",
  "Receive your RYT 200 status after approval.",
];

export default function Hour200YogaAllianceSection() {
  return (
    <section
      id="yoga-alliance-ryt-200"
      className="cs-section cs-why-section h200-ya-section"
      aria-labelledby="yoga-alliance-title"
    >
      <div className="container">
        {/* HEADER (full width, centred) */}
        <header className="cs-why-header">
          <h2 id="yoga-alliance-title">
            Yoga Alliance RYT 200: <em>Certification and Registration</em>
          </h2>

          <p>
            Yoga Alliance is an international authority that sets standards for
            yoga teacher training. The first step is to finish a recognised 200
            hour programme from a RYS (registered yoga school) that can be used
            to obtain a credential that is respected by studios and wellness
            centres all over the world (RYT 200).
          </p>
        </header>

        {/* TWO CARDS SIDE BY SIDE */}
        <div className="cs-why-pair">
          <article className="cs-why-card cs-reveal">
            <span className="cs-why-icon" aria-hidden="true">
              <PiSealCheckDuotone />
            </span>

            <h3>What 200 Hour Yoga Teacher Training Yoga Alliance Recognition Means</h3>

            <ul className="h200-ticks">
              {recognition.map((text) => (
                <li key={text}>
                  <span aria-hidden="true">
                    <PiCheckBold />
                  </span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="cs-why-card cs-reveal">
            <span className="cs-why-icon" aria-hidden="true">
              <PiPathDuotone />
            </span>

            <h3>Pathway to RYT 200 After Graduation</h3>

            <ol className="h200-steps">
              {pathway.map((text) => (
                <li key={text}>
                  <span>{text}</span>
                </li>
              ))}
            </ol>
          </article>
        </div>
      </div>
    </section>
  );
}
