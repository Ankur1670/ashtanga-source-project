import Image from "next/image";
import { PiCertificateDuotone } from "react-icons/pi";

import "./course-base.scss";
import "./AssessmentSection.scss";

/*
  WHAT IS A 300 HOUR YOGA TEACHER TRAINING COURSE?  (300 hour page)
  Same design as the 100 hour "Assessment and Attendance" section (photo left, words right).
  To change the words, edit the text between the tags. To change the photo, edit the "src" line.
*/

export default function Hour300WhatIsSection() {
  return (
    <section
      id="what-is-300-hour"
      className="cs-section cs-asm-section"
      aria-labelledby="what-is-300-title"
    >
      <div className="container">
        <div className="cs-asm-layout">
          {/* LEFT: photo (as tall as the content) */}
          <div className="cs-asm-visual cs-reveal">
            <div className="cs-asm-back" aria-hidden="true" />

            <div className="cs-asm-image">
              <Image
                src="/images/gallary-300-hour-5.webp"
                alt="Teacher training class during the 300 hour yoga teacher training in Rishikesh"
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
            <h2 id="what-is-300-title">
              What Is a <em>300 Hour Yoga Teacher Training Course?</em>
            </h2>

            <p>A 300 hour yoga teacher training is the advanced stage of yoga teacher education. When you add it to a 200 hour certificate, you collectively reach the 500 hours required for RYT 500. The first course teaches you the basics of practice and teaching. This one helps you understand yoga more deeply and teach it with skill, safety and maturity.</p>

            <p>In our school, the course is formed on years of practical teaching experience. Since 2017, we have seen what new teachers struggle with after their first certification, such as sequencing, adjusting, speaking clearly and teaching mixed-level groups. This 300 yoga teacher training specifically addresses those needs.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
