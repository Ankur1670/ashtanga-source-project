import {
  PiChalkboardTeacherDuotone,
  PiScalesDuotone,
  PiMountainsDuotone,
  PiFireDuotone,
  PiFlameDuotone,
  PiSunHorizonDuotone,
  PiPersonSimpleTaiChiDuotone,
  PiFlowerLotusDuotone,
  PiMusicNotesDuotone,
  PiMicrophoneStageDuotone,
  PiSunDimDuotone,
} from "react-icons/pi";

import "./course-base.scss";
import "./WhyChooseSection.scss";

/*
  WHY CHOOSE OUR COURSE
  ---------------------
  To change the words, edit the text between the tags below.
  The list of experiences is the "experiences" list: one line each.
*/

const experiences = [
  { icon: PiFireDuotone, text: "Opening havan (fire ceremony)" },
  { icon: PiFlameDuotone, text: "Ganga Aarti at Parmarth Niketan" },
  { icon: PiSunHorizonDuotone, text: "Sunrise at Kunjapuri Temple" },
  { icon: PiPersonSimpleTaiChiDuotone, text: "Outdoor yoga by the Ganges" },
  { icon: PiFlowerLotusDuotone, text: "A visit to a meditation cave" },
  { icon: PiMusicNotesDuotone, text: "Bollywood and classical dance class" },
  {
    icon: PiMicrophoneStageDuotone,
    text: "A classical music concert with Gurukul students",
  },
  { icon: PiSunDimDuotone, text: "Sunset at Bhootnath Temple" },
];

export default function WhyChooseSection() {
  return (
    <section
      id="why-choose-us"
      className="cs-section cs-why-section"
      aria-labelledby="why-choose-title"
    >
      <div className="container">
        {/* HEADER (full width, centred) */}
        <header className="cs-why-header">
          <h2 id="why-choose-title">
            Why Choose Our <em>100 Hour Yoga Teacher Training Course</em> in
            Rishikesh
          </h2>

          <p>
            Many schools offer 100 hour yoga teacher training in India. Here is
            what we focus on.
          </p>
        </header>

        {/* TWO CARDS SIDE BY SIDE */}
        <div className="cs-why-pair">
          <article className="cs-why-card cs-reveal">
            <span className="cs-why-icon" aria-hidden="true">
              <PiChalkboardTeacherDuotone />
            </span>

            <h3>Teachers Who Guide You Closely</h3>

            <p>
              Our teachers explain each pose with ease and simple techniques and
              correct it with care. You can clear your doubts during the class.
              Every student gets a personalised guidance which helps them to get
              better in their practice.
            </p>
          </article>

          <article className="cs-why-card cs-reveal">
            <span className="cs-why-icon" aria-hidden="true">
              <PiScalesDuotone />
            </span>

            <h3>A Clear and Balanced Syllabus</h3>

            <p>
              You have 88 hours of classes and 12 hours of self-study. Every
              technique and practice begins with basic fundamentals so that
              beginners can get comfortable too. Everything is properly balanced
              out from syllabus to daily schedule in a way that it doesn't feels
              rushed.
            </p>
          </article>
        </div>

        {/* FULL-WIDTH CARD WITH THE EXPERIENCES */}
        <article className="cs-why-card cs-why-card--wide cs-reveal">
          <div className="cs-why-wide__head">
            <span className="cs-why-icon" aria-hidden="true">
              <PiMountainsDuotone />
            </span>

            <div>
              <h3>A Calm Setting in Rishikesh</h3>

              <p>
                Your accommodation is at our yoga school in Jonk village. You
                will be provided three satvik vegetarian meals a day. Along with
                classes, you also get opportunity to experience the cultural
                life of Rishikesh:
              </p>
            </div>
          </div>

          <ul className="cs-why-list">
            {experiences.map(({ icon: Icon, text }) => (
              <li key={text}>
                <span className="cs-why-icon cs-why-icon--sm" aria-hidden="true">
                  <Icon />
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
