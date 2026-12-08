import { PiFireDuotone, PiSunHorizonDuotone } from "react-icons/pi";
import "./course-base.scss";
import "./AboutSection.scss";

/*
  CULTURAL EXCURSIONS AND SPIRITUAL EXPERIENCES  (300 hour page)
  Same design as the 100 hour "About" section. Edit the words between the tags.
*/

export default function Hour300CultureSection() {
  return (
    <section
      id="cultural-excursions-300"
      className="cs-section cs-about-section"
      aria-labelledby="culture-300-title"
    >
      <div className="container">
        <header className="cs-about-header">
          <h2 id="culture-300-title">
            Cultural Excursions and <span>Spiritual Experiences</span>
          </h2>

          <p className="cs-about-intro">Yoga is more than what happens on the mat. These experiences help you feel the culture behind the practice.</p>
        </header>

        <div className="cs-about-layout">
          <article className="cs-panel cs-panel--stack cs-panel--idea cs-reveal">
            <div className="cs-panel__head">
              <span className="cs-panel__icon" aria-hidden="true">
                <PiFireDuotone />
              </span>
              <h3>Opening Havan and Ganga Aarti</h3>
            </div>

            <div className="cs-panel__body">
              <p>The course begins with an opening havan, a traditional fire ceremony. During your stay, you attend the evening Ganga Aarti at Parmarth Niketan Ashram.</p>
            </div>
          </article>

          <article className="cs-panel cs-panel--stack cs-panel--next cs-reveal">
            <div className="cs-panel__head">
              <span className="cs-panel__icon" aria-hidden="true">
                <PiSunHorizonDuotone />
              </span>
              <h3>Sunrise Trek, Meditation Cave and Outdoor Yoga</h3>
            </div>

            <div className="cs-panel__body">
              <p>You visit Kunjapuri or Balkumari Temple for sunrise, a quiet meditation cave, and a sunset view from the Bhootnath Temple. You also practice yoga by the Ganges, enjoy a classical music concert with gurukul students and try a dance class. If you want a shorter stay before committing to the full course, try our 14 days yoga retreat in Rishikesh.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
