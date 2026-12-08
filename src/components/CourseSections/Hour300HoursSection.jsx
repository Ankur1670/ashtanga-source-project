import Image from "next/image";
import {
  PiChalkboardTeacherDuotone,
  PiBookOpenTextDuotone,
  PiNotePencilDuotone,
  PiCalendarCheckDuotone,
} from "react-icons/pi";

import "./course-base.scss";
import "./GainSection.scss";
import "./Hour200.scss";
import "./Hour300.scss";

/*
  HOW THE 300 HOURS ARE COUNTED  (300 hour page)
  Same design as the 100 hour "What you will gain" section.
  To change a line, edit the text below.
*/

const hours = [
  { icon: PiChalkboardTeacherDuotone, text: "Classes: 216 hours (24 training days at 9 hours a day)" },
  { icon: PiBookOpenTextDuotone, text: "Self-study: 48 hours (2 hours a day)" },
  { icon: PiNotePencilDuotone, text: "Pre-course assignment: 36 hours" },
];

export default function Hour300HoursSection() {
  return (
    <section
      id="how-300-hours-are-counted"
      className="cs-section cs-gain-section h200-bg-white"
      aria-labelledby="how-300-hours-title"
    >
      <div className="container">
        {/* HEADER */}
        <header className="cs-gain-header">
          <h2 id="how-300-hours-title">
            How the 300 Hours Are Counted in Our <span>300 Hour Yoga TTC</span>
          </h2>

          <p>We believe students should know exactly how their hours are earned. Here is how our 300 hour yoga ttc is calculated.</p>
        </header>

        <div className="cs-gain-layout">
          {/* LEFT: the lines (no box) */}
          <div className="cs-gain-skills cs-reveal">
            <div className="h200-gain-group">
              <div className="cs-gain-title">
                <span className="cs-gain-icon" aria-hidden="true">
                  <PiBookOpenTextDuotone />
                </span>
                <h3>Class Hours, Self-Study and Pre-Course Assignment</h3>
              </div>

              <ul className="cs-gain-list">
                {hours.map(({ icon: Icon, text }) => (
                  <li key={text}>
                    <span className="cs-gain-icon cs-gain-icon--sm" aria-hidden="true">
                      <Icon />
                    </span>
                    <span className="cs-gain-list__text">{text}</span>
                  </li>
                ))}
              </ul>

              <p className="h300-total">Total: 300 hours.</p>
            </div>

            <div className="h200-gain-group">
              <div className="cs-gain-title">
                <span className="cs-gain-icon" aria-hidden="true">
                  <PiCalendarCheckDuotone />
                </span>
                <h3>Training Days, Off Days and Check-In Day</h3>
              </div>

              <p className="h200-gain-text">The course has 24 training days and 2 days off, plus one check-in day before the course begins and one check-out day. That makes 28 days in total. Arriving a day early lets you rest and settle in before the opening ceremony.</p>
            </div>
          </div>

          {/* RIGHT: image (no text) */}
          <div className="cs-gain-visual cs-reveal">
            <div className="cs-gain-dots" aria-hidden="true" />
            <div className="cs-gain-ring" aria-hidden="true" />

            <div className="cs-gain-image">
              <Image
                src="/images/gallary-300-hour-7.webp"
                alt="Meditation by the river during the 300 hour yoga teacher training"
                fill
                sizes="(max-width: 991px) 100vw, 40vw"
              />
              <div className="cs-gain-image__overlay" />
              <span className="cs-gain-image__shine" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
