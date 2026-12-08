import Image from "next/image";
import {
  PiNotePencilDuotone,
  PiPersonSimpleTaiChiDuotone,
  PiCalendarCheckDuotone,
  PiCertificateDuotone,
} from "react-icons/pi";

import "./course-base.scss";
import "./AssessmentSection.scss";

/*
  CERTIFICATION - ASSESSMENT AND ATTENDANCE
  -----------------------------------------
  To change a list item, edit the bold part (title) or the text after it.
  To change the photo, edit the "src" line below.
*/

const assessments = [
  {
    icon: PiNotePencilDuotone,
    title: "Written assignment:",
    text: "part of your 12 hours of self-study",
  },
  {
    icon: PiPersonSimpleTaiChiDuotone,
    title: "Practical class:",
    text: "you lead a short yoga session",
  },
  {
    icon: PiCalendarCheckDuotone,
    title: "Attendance and conduct:",
    text: "at least 90% attendance is needed",
  },
];

export default function AssessmentSection() {
  return (
    <section
      id="certification-assessment"
      className="cs-section cs-asm-section"
      aria-labelledby="assessment-title"
    >
      <div className="container">
        <div className="cs-asm-layout">
          {/* LEFT: photo (as tall as the content) */}
          <div className="cs-asm-visual cs-reveal">
            <div className="cs-asm-back" aria-hidden="true" />

            <div className="cs-asm-image">
              <Image
                src="/images/gallary-100-hour-9.webp"
                alt="Students and teachers holding a yoga certificate at the school in Rishikesh"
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
            <h2 id="assessment-title">
              100 Hour Yoga Certification:{" "}
              <em>Assessment and Attendance</em>
            </h2>

            <p>
              At the end, you receive a 100 hour yoga certification from our
              school. It demonstrates completion of our course. It is not a Yoga
              Alliance certificate and does not make you an RYT certified
              teacher.
            </p>

            <p className="cs-asm-lead">You are assessed in three ways:</p>

            <ul className="cs-asm-list">
              {assessments.map(({ icon: Icon, title, text }) => (
                <li className="cs-asm-item cs-reveal" key={title}>
                  <span className="cs-asm-icon" aria-hidden="true">
                    <Icon />
                  </span>

                  <span className="cs-asm-item__text">
                    <strong>{title}</strong> {text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
