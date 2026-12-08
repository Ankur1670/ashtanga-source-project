import { PiChalkboardTeacherDuotone, PiFlowerLotusDuotone } from "react-icons/pi";
import "./course-base.scss";
import "./AboutSection.scss";
import "./Hour200.scss";

/*
  WHY TAKE 300 YOGA TEACHER TRAINING AFTER YOUR 200 HOUR COURSE  (300 hour page)
  Same design as the 100 hour "About" section. Edit the words between the tags.
*/

export default function Hour300WhyTakeSection() {
  return (
    <section
      id="why-take-300-hour"
      className="cs-section cs-about-section h200-bg-white"
      aria-labelledby="why-take-300-title"
    >
      <div className="container">
        <header className="cs-about-header">
          <h2 id="why-take-300-title">
            Why Take <span>300 Yoga Teacher Training After Your 200 Hour Course</span>
          </h2>
        </header>

        <div className="cs-about-layout">
          <article className="cs-panel cs-panel--stack cs-panel--idea cs-reveal">
            <div className="cs-panel__head">
              <span className="cs-panel__icon" aria-hidden="true">
                <PiChalkboardTeacherDuotone />
              </span>
              <h3>Teaching Skills You Develop</h3>
            </div>

            <div className="cs-panel__body">
              <p>Plans classes with purpose, safely sequence poses and offers simple, confident cues. You will practice observing students, making thoughtful modifications and adjustments to the asanas. At the end of this course, you will be able to conduct a full class and structure workshops, classes with a theme and retreat sessions.</p>
            </div>
          </article>

          <article className="cs-panel cs-panel--stack cs-panel--next cs-reveal">
            <div className="cs-panel__head">
              <span className="cs-panel__icon" aria-hidden="true">
                <PiFlowerLotusDuotone />
              </span>
              <h3>Personal practice you deepen</h3>
            </div>

            <div className="cs-panel__body">
              <p>A good teacher is first a good student. Daily Mysore-style classes and instruction enhance strength, flexibility, balance and body awareness. You also develop a regular pranayama and meditation routine that supports your own practice after the course has been completed.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
