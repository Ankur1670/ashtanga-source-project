import Image from "next/image";
import Link from "next/link";
import {
  PiPlantDuotone,
  PiTargetDuotone,
  PiChalkboardTeacherDuotone,
  PiArrowUpRightBold,
} from "react-icons/pi";

import "./course-base.scss";
import "./AudienceSection.scss";

/*
  WHO IS THIS COURSE FOR
  ----------------------
  Plain HTML-style section. To change a heading or a paragraph,
  edit the words between the tags. To change a photo, edit the
  src line of its <Image />.

  Row 1: text on the left, photo on the right.
  Row 2: photo on the left, text on the right.
*/

export default function AudienceSection() {
  return (
    <section
      id="who-is-it-for"
      className="cs-section cs-audience-section"
      aria-labelledby="who-is-it-for-title"
    >
      <div className="container">
        <header className="cs-audience-header">
          <span className="cs-audience-eyebrow">FIND YOUR PATH IN YOGA</span>

          <h2 id="who-is-it-for-title">
            Who Is This <span>100 Hour Yoga TTC</span> in Rishikesh For?
          </h2>

          <p>
            Whether you are beginning your yoga journey, looking to deepen
            your existing practice, or taking your first steps towards
            becoming a yoga teacher, this course offers a supportive
            environment to learn, explore and grow.
          </p>
        </header>

        {/* ================= ROW 1 : text left, photo right ================= */}
        <div className="cs-aud-row cs-aud-row--photo-right">
          <div className="cs-audience-content">
            {/* Card 1 */}
            <article className="cs-aud-card">
              <div className="cs-aud-card__head">
                <span className="cs-aud-icon" aria-hidden="true">
                  <PiPlantDuotone />
                </span>
                <h3>Beginners Who Want a Strong Foundation</h3>
              </div>
              <p>
                Special knowledge and previous experience is not required.
                Teachers begin at the start and progress gradually. By the end,
                you will know the main poses, how to breathe and how to sit for
                meditation.
              </p>
            </article>

            {/* Card 2 */}
            <article className="cs-aud-card">
              <div className="cs-aud-card__head">
                <span className="cs-aud-icon" aria-hidden="true">
                  <PiTargetDuotone />
                </span>
                <h3>Regular Practitioners who want to go deeper</h3>
              </div>
              <p>
                This course teaches you the logic behind the poses. You learn
                alignment, breath control, yoga theory and how the body works.
                A lot of students report that after this course, their approach
                towards the practice changes as it becomes more meaningful.
              </p>
            </article>
          </div>

          <div className="cs-aud-visual">
            <div className="cs-aud-dots" aria-hidden="true" />
            <div className="cs-aud-outline" aria-hidden="true" />

            <div className="cs-aud-photo">
              <Image
                src="/images/gallary-100-hour-2.webp"
                alt="Students practising yoga during 100 Hour Yoga Teacher Training in Rishikesh"
                fill
                sizes="(max-width: 991px) 100vw, 40vw"
                quality={90}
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
                src="/images/gallary-100-hour-3.webp"
                alt="Yoga teacher training class in Rishikesh"
                fill
                sizes="(max-width: 991px) 100vw, 40vw"
                quality={90}
              />
              <div className="cs-aud-photo__overlay" />
              <span className="cs-aud-corner cs-aud-corner--tl" />
              <span className="cs-aud-corner cs-aud-corner--br" />
              <span className="cs-aud-shine" />
            </div>
          </div>

          <div className="cs-audience-content">
            {/* Card 3 (holds the 200 hour block) */}
            <article className="cs-aud-card cs-aud-card--last">
              <div className="cs-aud-card__head">
                <span className="cs-aud-icon" aria-hidden="true">
                  <PiChalkboardTeacherDuotone />
                </span>
                <h3>Future Yoga Teachers</h3>
              </div>
              <p>
                If you want to be a teacher, this course teaches you how to
                conduct a class. You develop skills in providing clear
                directions, observing students and helping them along. It is a
                path towards teaching and not a complete foundation.
              </p>

              <div className="cs-aud-next">
                <h4>Students Planning a 200 Hour Course Later</h4>
                <p>
                  A short course is a good way to try a school before you commit
                  to a longer one. Teachers are met and routine is observed.
                  Then you can choose your next step, such as the{" "}
                  <Link href="/200-hour-yoga-teacher-training-in-rishikesh">
                    200 hour yoga teacher training in Rishikesh
                  </Link>
                  , with confidence.
                </p>
                <Link
                  href="/200-hour-yoga-teacher-training-in-rishikesh"
                  className="btn-vt cs-aud-next__link"
                >
                  Explore 200 Hour Training
                  <PiArrowUpRightBold aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
