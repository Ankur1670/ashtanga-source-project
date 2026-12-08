import {
  PiMountainsDuotone,
  PiWavesDuotone,
  PiGlobeHemisphereWestDuotone,
} from "react-icons/pi";
import "./course-base.scss";
import "./AboutSection.scss";

/*
  WHY CHOOSE A 200 HOUR YOGA TTC  (200 hour page)
  -----------------------------------------------
  Same design as the 100 hour "About" section.
  To change the words, edit the text between the tags.
*/

export default function Hour200AboutSection() {
  return (
    <section
      id="about-200-hour"
      className="cs-section cs-about-section"
      aria-labelledby="about-200-hour-title"
    >
      <div className="container">
        {/* HEADER */}
        <header className="cs-about-header">
          <h2 id="about-200-hour-title">
            Why Choose a <span>200 Hour Yoga TTC</span> in Rishikesh?
          </h2>

          <p className="cs-about-intro">
            Rishikesh is considered as the Yoga Capital of the world. Here, you
            will not only get a 200 hour yoga TTC certificate but it also adds
            so much to your experience and practice. You will learn in a town
            where yoga is still part of daily life.
          </p>
        </header>

        <div className="cs-about-layout">
          {/* 1 */}
          <article className="cs-panel cs-panel--stack cs-panel--idea cs-reveal">
            <div className="cs-panel__head">
              <span className="cs-panel__icon" aria-hidden="true">
                <PiMountainsDuotone />
              </span>
              <h3>Learn Yoga in the Place Where It Is Still Lived</h3>
            </div>

            <div className="cs-panel__body">
              <p>
                The school is surrounded by ashram, ghat and meditation caves.
                You can see yoga being practiced as a lifestyle, not just as a
                fitness program. That experience will enrich your practice and
                show you the authenticity of yoga before you teach it.
              </p>
            </div>
          </article>

          {/* 2 */}
          <article className="cs-panel cs-panel--stack cs-reveal">
            <div className="cs-panel__head">
              <span className="cs-panel__icon" aria-hidden="true">
                <PiWavesDuotone />
              </span>
              <h3>Himalayan Foothills and Ganga Setting for Focused Study</h3>
            </div>

            <div className="cs-panel__body">
              <p>
                Our school is located close to the ganga river in a peaceful
                surrounding away from the hustle and bustle of the main town.
                Quiet mornings, clean air and a simple routine followed with
                discipline helps you stay focused for all 24 days.
              </p>
            </div>
          </article>

          {/* 3 */}
          <article className="cs-panel cs-panel--stack cs-panel--next cs-reveal">
            <div className="cs-panel__head">
              <span className="cs-panel__icon" aria-hidden="true">
                <PiGlobeHemisphereWestDuotone />
              </span>
              <h3>An International Student Community</h3>
            </div>

            <div className="cs-panel__body">
              <p>
                Students join us from a variety of countries. You train with
                others that have similar objectives to you and many graduates
                maintain contact long after completing the course.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
