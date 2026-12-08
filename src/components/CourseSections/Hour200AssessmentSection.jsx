import Image from "next/image";
import Link from "next/link";
import {
  PiPersonSimpleTaiChiDuotone,
  PiWindDuotone,
  PiBookOpenTextDuotone,
  PiBoneDuotone,
  PiChalkboardTeacherDuotone,
  PiListChecksDuotone,
  PiCertificateDuotone,
} from "react-icons/pi";

import "./course-base.scss";
import "./AssessmentSection.scss";

/*
  200 HOUR CERTIFICATION: WHAT YOU RECEIVE  (200 hour page)
  ---------------------------------------------------------
  Same design as the 100 hour "Assessment and Attendance" section.
  To change a list item, edit the text below.
  To change the photo, edit the "src" line.
*/

const received = [
  { icon: PiPersonSimpleTaiChiDuotone, text: "Asana practice and alignment" },
  { icon: PiWindDuotone, text: "Pranayama and meditation" },
  { icon: PiBookOpenTextDuotone, text: "Yoga philosophy" },
  { icon: PiBoneDuotone, text: "Anatomy and physiology" },
  { icon: PiChalkboardTeacherDuotone, text: "Teaching methodology" },
  { icon: PiListChecksDuotone, text: "Planning, sequencing and leading full classes" },
];

export default function Hour200AssessmentSection() {
  return (
    <section
      id="certification-200-hour"
      className="cs-section cs-asm-section h200-asm"
      aria-labelledby="certification-200-title"
    >
      <div className="container">
        <div className="cs-asm-layout">
          {/* LEFT: photo (as tall as the content) */}
          <div className="cs-asm-visual cs-reveal">
            <div className="cs-asm-back" aria-hidden="true" />

            <div className="cs-asm-image">
              <Image
                src="/images/gallary-200-hour-9.webp"
                alt="Students and teachers with a yoga certificate at the school in Rishikesh"
                fill
                sizes="(max-width: 991px) 100vw, 40vw"
              />
              <div className="cs-asm-image__overlay" aria-hidden="true" />
              <span className="cs-asm-image__shine" aria-hidden="true" />
            </div>

            <span className="cs-asm-seal" aria-hidden="true">
              <span className="cs-asm-seal__ring" />
              <PiCertificateDuotone />
            </span>
          </div>

          {/* RIGHT: content */}
          <div className="cs-asm-content">
            <h2 id="certification-200-title">
              200 Hour Yoga Teacher Training Certification:{" "}
              <em>What You Receive</em>
            </h2>

            <p>
              When completed, you'll get a 200 hour yoga teacher training
              certificate from Ashtanga Yoga School Rishikesh which certifies
              your training in:
            </p>

            <ul className="cs-asm-list">
              {received.map(({ icon: Icon, text }) => (
                <li className="cs-asm-item cs-reveal" key={text}>
                  <span className="cs-asm-icon" aria-hidden="true">
                    <Icon />
                  </span>

                  <span className="cs-asm-item__text">{text}</span>
                </li>
              ))}
            </ul>

            <div className="h200-asm-next">
              <h3>Next Level: 300 Hour Course and RYT 300</h3>

              <p>
                If you've completed your 200 Hour Yoga Teacher Training, you are
                welcome to attend our{" "}
                <Link href="/300-hour-yoga-teacher-training-in-rishikesh">
                  300 Hour Yoga Teacher Training
                </Link>{" "}
                course. It prepares students for Yoga Alliance RYT 300 and RYT
                500 certification collectively.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
