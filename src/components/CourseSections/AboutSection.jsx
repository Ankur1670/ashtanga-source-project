import Link from "next/link";
import {
  PiLightbulbFilamentDuotone,
  PiClipboardTextDuotone,
  PiTrendUpDuotone,
  PiCalendarCheckDuotone,
  PiFlowerLotusDuotone,
  PiCertificateDuotone,
} from "react-icons/pi";
import "./course-base.scss";
import "./AboutSection.scss";

export default function AboutSection() {
  return (
    <section
      id="about-100-hour"
      className="cs-section cs-about-section"
      aria-labelledby="about-100-hour-title"
    >
      <div className="container">
        {/* HEADER */}
        <header className="cs-about-header">
          <h2 id="about-100-hour-title">
            About Our <span>100 Hour Yoga Teacher Training</span> in Rishikesh
          </h2>

          <p className="cs-about-intro">
            This 100 hour yoga teacher training in Rishikesh is a first step
            into proper yoga training. It is a 15 days course, which can be
            easily fitted into a holiday break or work break. This course
            creates a clear base for your yoga fundamentals. You will learn it
            step by step and clear your doubts anytime with our teachers.
          </p>
        </header>

        <div className="cs-about-layout">
          {/* IDEA */}
          <article className="cs-panel cs-panel--stack cs-panel--idea cs-reveal">
            <div className="cs-panel__head">
              <span className="cs-panel__icon" aria-hidden="true">
                <PiLightbulbFilamentDuotone />
              </span>
              <h3>The Idea Behind This Course</h3>
            </div>

            <div className="cs-panel__body">
              <p>
                Yoga is not just performing poses and making your body
                flexible. It also directs the breath, the mind and your daily
                lifestyle. This is what our course is developed around. Every
                day includes Movement, Breathing, stillness, and Study.
              </p>

              <p>
                You just not perform poses, you discover why a pose is
                effective, how to perform it safely and how to teach it to
                someone else. The Ganga, the hills and the peaceful surrounding
                of Rishikesh also helps focus properly.
              </p>
            </div>
          </article>

          {/* SNAPSHOT */}
          <article className="cs-panel cs-panel--snapshot cs-reveal">
            <div className="cs-snapshot-head">
              <div className="cs-snapshot-head__title">
                <span className="cs-panel__icon" aria-hidden="true">
                  <PiClipboardTextDuotone />
                </span>
                <h3>Course Snapshot</h3>
              </div>
              <p>Here are the main facts about the course.</p>
            </div>

            <div className="cs-snapshot-grid">
              <div className="cs-snapshot-item">
                <span className="cs-panel__icon cs-panel__icon--sm" aria-hidden="true">
                  <PiCalendarCheckDuotone />
                </span>
                <h4>Duration and Start Dates</h4>
                <p>
                  This course is 15 days long. You have one day to arrive, 11
                  days of training, 2 days to rest and 1 day of departure. You
                  can register for the course by filling our form below the
                  header section.
                </p>
              </div>

              <div className="cs-snapshot-item">
                <span className="cs-panel__icon cs-panel__icon--sm" aria-hidden="true">
                  <PiFlowerLotusDuotone />
                </span>
                <h4>Level and Language</h4>
                <p>
                  The course is suitable for both beginners as well as daily
                  yoga practitioners, this course starts with the fundamentals
                  progressing towards teaching methodology and advanced
                  practices. Special skills are not required. Classes are taught
                  in English.
                </p>
              </div>

              <div className="cs-snapshot-item">
                <span className="cs-panel__icon cs-panel__icon--sm" aria-hidden="true">
                  <PiCertificateDuotone />
                </span>
                <h4>Certificate and Price</h4>
                <p>
                  At the end of the course you receive a 100 hour course
                  certificate from our school. The fees (including
                  accommodation) is $549 for double sharing room and 649$ for
                  private room per person.
                </p>
              </div>
            </div>
          </article>

          {/* NEXT STEP */}
          <article className="cs-panel cs-panel--stack cs-panel--next cs-reveal">
            <div className="cs-panel__head">
              <span className="cs-panel__icon" aria-hidden="true">
                <PiTrendUpDuotone />
              </span>
              <h3>A First Step Towards the 200 Hour Course</h3>
            </div>

            <div className="cs-panel__body">
              <p>
                This course is opted as a beginning course by many students. If
                you get connected with the practice and wants to go deeper, you
                can move on to our{" "}
                <Link href="/200-hour-yoga-teacher-training-in-rishikesh">
                  200 hour yoga teacher training in Rishikesh
                </Link>
                . In 100 hour course you will learn the basics of Hatha,
                Ashtanga, pranayama, meditation, philosophy and anatomy, it is
                also the first half of 200 hour ttc. You can join anytime for
                200 hour course which will be resumed from where you left, so
                you have to complete only 100 hours more of advanced study.
                There is no rush, you can take the course whenever it is
                comfortable for you.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}