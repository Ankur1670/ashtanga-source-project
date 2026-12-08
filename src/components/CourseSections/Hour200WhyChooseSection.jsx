import {
  PiChalkboardTeacherDuotone,
  PiGraduationCapDuotone,
  PiSparkleDuotone,
  PiUsersThreeDuotone,
  PiStorefrontDuotone,
  PiUsersDuotone,
  PiUserFocusDuotone,
  PiLaptopDuotone,
  PiTentDuotone,
  PiCertificateDuotone,
  PiMedalDuotone,
  PiBookBookmarkDuotone,
  PiBookOpenTextDuotone,
  PiHeartbeatDuotone,
  PiBrainDuotone,
  PiEyeDuotone,
  PiCalendarCheckDuotone,
  PiCheckBold,
} from "react-icons/pi";

import "./course-base.scss";
import "./WhyChooseSection.scss";
import "./Hour200.scss";

/*
  WHAT YOU CAN DO AFTER COMPLETING THE COURSE  (200 hour page)
  ------------------------------------------------------------
  Same design as the 100 hour "Why choose" section.
  The lists below are one line each. Edit the words in quotes.
*/

const teach = [
  { icon: PiStorefrontDuotone, text: "Studio classes" },
  { icon: PiUsersDuotone, text: "Community sessions" },
  { icon: PiUserFocusDuotone, text: "Private lessons" },
  { icon: PiLaptopDuotone, text: "Online yoga programmes" },
  { icon: PiTentDuotone, text: "Wellness retreats" },
];

const learn = [
  { icon: PiCertificateDuotone, text: "Advanced certifications such as the 300 hour course" },
  { icon: PiMedalDuotone, text: "Specialised yoga workshops" },
  { icon: PiBookBookmarkDuotone, text: "Meditation training programmes" },
  { icon: PiBookOpenTextDuotone, text: "Continuing education courses" },
];

const leave = [
  "Better physical health",
  "Greater mental clarity",
  "Stronger self-awareness",
  "Healthier daily habits",
];

export default function Hour200WhyChooseSection() {
  return (
    <section
      id="after-the-course"
      className="cs-section cs-why-section"
      aria-labelledby="after-course-title"
    >
      <div className="container">
        {/* HEADER (full width, centred) */}
        <header className="cs-why-header">
          <h2 id="after-course-title">
            What You Can Do After <em>Completing the Course</em>
          </h2>
        </header>

        {/* FULL-WIDTH CARD: TEACH */}
        <article className="cs-why-card cs-why-card--wide cs-reveal">
          <div className="cs-why-wide__head">
            <span className="cs-why-icon" aria-hidden="true">
              <PiChalkboardTeacherDuotone />
            </span>

            <div>
              <h3>Start Teaching: Studios, Retreats, Private and Online Classes</h3>

              <p>With RYT 200 eligibility, you can teach:</p>
            </div>
          </div>

          <ul className="cs-why-list h200-list-5">
            {teach.map(({ icon: Icon, text }) => (
              <li key={text}>
                <span className="cs-why-icon cs-why-icon--sm" aria-hidden="true">
                  <Icon />
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </article>

        {/* FULL-WIDTH CARD: CONTINUE */}
        <article className="cs-why-card cs-why-card--wide cs-reveal">
          <div className="cs-why-wide__head">
            <span className="cs-why-icon" aria-hidden="true">
              <PiGraduationCapDuotone />
            </span>

            <div>
              <h3>Continue Your Yoga Education</h3>
            </div>
          </div>

          <ul className="cs-why-list">
            {learn.map(({ icon: Icon, text }) => (
              <li key={text}>
                <span className="cs-why-icon cs-why-icon--sm" aria-hidden="true">
                  <Icon />
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </article>

        {/* TWO CARDS SIDE BY SIDE */}
        <div className="cs-why-pair">
          <article className="cs-why-card cs-reveal">
            <span className="cs-why-icon" aria-hidden="true">
              <PiSparkleDuotone />
            </span>

            <h3>Personal Transformation and Lifestyle Change</h3>

            <p>
              Many students join for personal growth, not only to teach. They
              leave with:
            </p>

            <ul className="h200-ticks">
              {leave.map((text) => (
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
              <PiUsersThreeDuotone />
            </span>

            <h3>Lifelong Alumni Community</h3>

            <p>
              Your connection with the school continues after graduation, and
              you stay part of a worldwide yoga family.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
