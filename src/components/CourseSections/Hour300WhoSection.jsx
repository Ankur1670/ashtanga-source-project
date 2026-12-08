import Image from "next/image";
import {
  PiListChecksDuotone,
  PiCertificateDuotone,
  PiMedalDuotone,
} from "react-icons/pi";

import "./course-base.scss";
import "./AudienceSection.scss";
import "./Hour200.scss";

/*
  WHO SHOULD JOIN THE 300 HOUR YOGA TTC  (300 hour page)
  Same design as the 100 hour "Who is it for" section.
  Row 1: text on the left, photo on the right.
  Row 2: photo on the left, text on the right.
*/

export default function Hour300WhoSection() {
  return (
    <section
      id="who-should-join-300-hour"
      className="cs-section cs-audience-section h200-bg-grad"
      aria-labelledby="who-should-join-300-title"
    >
      <div className="container">
        <header className="cs-audience-header">
          <h2 id="who-should-join-300-title">
            Who Should Join the <span>300 Hour Yoga TTC In Rishikesh</span>
          </h2>
        </header>

        {/* ================= ROW 1 : text left, photo right ================= */}
        <div className="cs-aud-row cs-aud-row--photo-right">
          <div className="cs-audience-content">
            <article className="cs-aud-card">
              <div className="cs-aud-card__head">
                <span className="cs-aud-icon" aria-hidden="true">
                  <PiListChecksDuotone />
                </span>
                <h3>Eligibility and Prerequisites</h3>
              </div>
              <p>You should have a regular yoga practice and a basic understanding of yoga and teaching methodology from your earlier training. Before arrival, you should have a 200 hour YTTC certification from registered yoga school. This keeps every student at a similar starting point.</p>
            </article>

            <article className="cs-aud-card">
              <div className="cs-aud-card__head">
                <span className="cs-aud-icon" aria-hidden="true">
                  <PiCertificateDuotone />
                </span>
                <h3>Certified 200 Hour Teachers</h3>
              </div>
              <p>This course adds depth, structure and confidence to existing classes for any professional who is already teaching. Many of our own graduates come back after a year or two of teaching because of the meaningful knowledge gained with the reality of the classroom experience.</p>
            </article>
          </div>

          <div className="cs-aud-visual">
            <div className="cs-aud-dots" aria-hidden="true" />
            <div className="cs-aud-outline" aria-hidden="true" />

            <div className="cs-aud-photo">
              <Image
                src="/images/gallary-300-hour-6.webp"
                alt="Students practising during the 300 hour yoga teacher training in Rishikesh"
                fill
                sizes="(max-width: 991px) 100vw, 40vw"
              />
              <div className="cs-aud-photo__overlay" />
              <span className="cs-aud-corner cs-aud-corner--tl" />
              <span className="cs-aud-corner cs-aud-corner--br" />
              <span className="cs-aud-shine" />
            </div>
          </div>
        </div>

        {/* ================= ROW 2 : photo left, text right ================= */}
        <div className="cs-aud-row cs-aud-row--photo-left">
          <div className="cs-aud-visual">
            <div className="cs-aud-dots" aria-hidden="true" />
            <div className="cs-aud-outline" aria-hidden="true" />

            <div className="cs-aud-photo">
              <Image
                src="/images/gallary-300-hour-8.webp"
                alt="Outdoor yoga by the Ganges in Rishikesh"
                fill
                sizes="(max-width: 991px) 100vw, 40vw"
              />
              <div className="cs-aud-photo__overlay" />
              <span className="cs-aud-corner cs-aud-corner--tl" />
              <span className="cs-aud-corner cs-aud-corner--br" />
              <span className="cs-aud-shine" />
            </div>
          </div>

          <div className="cs-audience-content">
            <article className="cs-aud-card">
              <div className="cs-aud-card__head">
                <span className="cs-aud-icon" aria-hidden="true">
                  <PiMedalDuotone />
                </span>
                <h3>Experienced Practitioners Looking for RYT 500</h3>
              </div>
              <p>Long-time students, physiotherapists, massage therapists and wellness professionals who have already done 200 hour course can pursue it. If you want to study yoga seriously and understand it beyond exercise this 300 hour ytt programme is for you. It will help you register yourself as RYT 500, as you will already have 200 hour certification, this course will provide you with 300 ttc certification collectively making 500 hour YTTC.</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
