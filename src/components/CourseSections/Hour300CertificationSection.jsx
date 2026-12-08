import {
  PiSealCheckDuotone,
  PiListChecksDuotone,
  PiCheckBold,
  PiPathDuotone,
} from "react-icons/pi";

import "./course-base.scss";
import "./WhyChooseSection.scss";
import "./Hour200.scss";

/*
  YOGA ALLIANCE RYT 300 CERTIFICATION  (300 hour page)
  Same card design as the 100 hour "Why choose" section.
  Edit the words between the tags. The ticked lines are the "assessed" list.
*/

const assessed = [
  "A written assignment",
  "A practical class that you design, sequence and teach",
  "Your conduct during the training",
  "At least 90% attendance, with a valid reason for any absence",
];

export default function Hour300CertificationSection() {
  return (
    <section
      id="yoga-alliance-ryt-300"
      className="cs-section cs-why-section h200-ya-section"
      aria-labelledby="yoga-alliance-300-title"
    >
      <div className="container">
        <header className="cs-why-header">
          <h2 id="yoga-alliance-300-title">
            Yoga Alliance <em>RYT 300 Certification</em>
          </h2>
        </header>

        <div className="cs-why-pair">
          <article className="cs-why-card cs-reveal">
            <span className="cs-why-icon" aria-hidden="true">
              <PiSealCheckDuotone />
            </span>

            <h3>What the Certificate Means for Your Teaching Career</h3>

            <p>After you complete this 300 hour yoga teacher training in Rishikesh, you receive our school certificate with the help of which you can register yourself as RYT 300 on yoga alliance official website. It is recognised worldwide and shows that you completed an advanced, structured programme with a registered school. It helps you teach advanced classes, lead workshops and retreats, and take the next step towards RYT 500. Over the years, our graduates have used this certificate to find work in studios and wellness centres in many countries.</p>
          </article>

          <article className="cs-why-card cs-reveal">
            <span className="cs-why-icon" aria-hidden="true">
              <PiListChecksDuotone />
            </span>

            <h3>Assessment and Attendance Requirements</h3>

            <p>We assess you fairly and openly through:</p>

            <ul className="h200-ticks">
              {assessed.map((text) => (
                <li key={text}>
                  <span aria-hidden="true">
                    <PiCheckBold />
                  </span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* FULL-WIDTH CARD (same card design as the two above):
            HOW TO REGISTER WITH YOGA ALLIANCE (h3) */}
        <article className="cs-why-card cs-reveal">
          <span className="cs-why-icon" aria-hidden="true">
            <PiPathDuotone />
          </span>

          <h3>How to Register with Yoga Alliance After Graduation</h3>

          <p>When you complete the course, you can use your certificate to apply for your Yoga Alliance teacher registration. Our team explains each step, so you know exactly what to do after you return home.</p>
        </article>
      </div>
    </section>
  );
}
