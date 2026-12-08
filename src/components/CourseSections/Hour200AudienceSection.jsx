import Image from "next/image";
import {
  PiPlantDuotone,
  PiTargetDuotone,
  PiChalkboardTeacherDuotone,
  PiHeartbeatDuotone,
  PiAirplaneTiltDuotone,
} from "react-icons/pi";

import "./course-base.scss";
import "./AudienceSection.scss";

/*
  WHO IS THIS 200 HOUR TTC SUITABLE FOR  (200 hour page)
  ------------------------------------------------------
  Same design as the 100 hour "Who is it for" section.
  To change a heading or a paragraph, edit the words between the tags.
  Row 1: text on the left, photo on the right.
  Row 2: photo on the left, text on the right.
*/

export default function Hour200AudienceSection() {
  return (
    <section
      id="who-is-200-hour-for"
      className="cs-section cs-audience-section"
      aria-labelledby="who-is-200-hour-for-title"
    >
      <div className="container">
        <header className="cs-audience-header">
          <h2 id="who-is-200-hour-for-title">
            Who Is This <span>200 Hour Yoga TTC</span> Suitable For?
          </h2>

          <p>
            This 200 hour yoga teacher training in Rishikesh is available to
            every individual who wants to learn yoga in a structured and
            traditional method. No previous experience is necessary.
          </p>

          <p>This course suits:</p>
        </header>

        {/* ================= ROW 1 : text left, photo right ================= */}
        <div className="cs-aud-row cs-aud-row--photo-right">
          <div className="cs-audience-content">
            <article className="cs-aud-card">
              <div className="cs-aud-card__head">
                <span className="cs-aud-icon" aria-hidden="true">
                  <PiPlantDuotone />
                </span>
                <h3>Complete beginners:</h3>
              </div>
              <p>
                No teaching experience or advance practice is required. This
                course starts with the foundations of Ashtanga Vinyasa and
                Hatha yoga, and progresses gradually so you learn each posture,
                breathing exercise and teaching skills step by step. We lead you
                in each class and help you to build your confidence as you
                learn.
              </p>
            </article>

            <article className="cs-aud-card">
              <div className="cs-aud-card__head">
                <span className="cs-aud-icon" aria-hidden="true">
                  <PiTargetDuotone />
                </span>
                <h3>Regular yoga practitioners:</h3>
              </div>
              <p>
                If you already practice at home or at a Yoga Centre and you want
                to take a deeper dive - this training will help you uncover the
                logics behind Yoga practices. You learn about alignment,
                anatomy, pranayama, meditation and Yoga philosophy, this
                enhances your asana practice and the reason behind each
                practice.
              </p>
            </article>

            <article className="cs-aud-card">
              <div className="cs-aud-card__head">
                <span className="cs-aud-icon" aria-hidden="true">
                  <PiChalkboardTeacherDuotone />
                </span>
                <h3>Aspiring yoga teachers:</h3>
              </div>
              <p>
                If you wish to teach - the course will help you transform from a
                student to a teacher by teaching class sequences, cueing and
                getting feedback from the experienced teachers. Upon completion
                of the course you will be eligible to apply at Yoga Alliance for
                RYT 200 certification and begin your teaching journey to
                students in studios, private or online classes and hosting
                retreats worldwide.
              </p>
            </article>
          </div>

          <div className="cs-aud-visual">
            <div className="cs-aud-dots" aria-hidden="true" />
            <div className="cs-aud-outline" aria-hidden="true" />

            <div className="cs-aud-photo">
              <Image
                src="/images/gallary-200-hour-1.webp"
                alt="Students practising yoga during 200 Hour Yoga Teacher Training in Rishikesh"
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
                src="/images/gallary-200-hour-3.webp"
                alt="Yoga teacher training class in Rishikesh"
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
                  <PiHeartbeatDuotone />
                </span>
                <h3>Wellness &amp; Fitness Professionals:</h3>
              </div>
              <p>
                Fitness trainers, Physio therapists, Therapists, Nurses &amp;
                other wellness professionals can add yoga, breathwork and
                meditation to their existing practice. A knowledge of the
                anatomy and physiology classes, lessons on safe adjustments and
                injury prevention are particularly valuable in a professional
                environment.
              </p>
            </article>

            <article className="cs-aud-card">
              <div className="cs-aud-card__head">
                <span className="cs-aud-icon" aria-hidden="true">
                  <PiAirplaneTiltDuotone />
                </span>
                <h3>Travellers and students seeking personal growth:</h3>
              </div>
              <p>
                Many people join to reset, not only to teach. During the 24
                days, conducted in a peaceful atmosphere, you develop healthier
                habits and routines, deep mental clarity and a better awareness
                of yourself. Students come from many countries, and Dehradun
                airport pickup is included, so international travellers can
                arrive with ease.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
