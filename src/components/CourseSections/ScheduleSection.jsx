import Image from "next/image";
import {
  PiWindDuotone,
  PiPersonSimpleTaiChiDuotone,
  PiCoffeeDuotone,
  PiLeafDuotone,
  PiBookOpenTextDuotone,
  PiChalkboardTeacherDuotone,
  PiBowlFoodDuotone,
  PiTeaBagDuotone,
  PiFlowerLotusDuotone,
  PiNotebookDuotone,
  PiForkKnifeDuotone,
  PiMoonStarsDuotone,
  PiStarDuotone,
  PiArrowRightBold,
} from "react-icons/pi";

import "./course-base.scss";
import "./ScheduleSection.scss";

/*
  DAILY SCHEDULE
  --------------
  To change a row, edit its time or title below.
  type: "class"  = a normal row
        "break"  = meal or rest (light orange row)
        "end"    = last row of the day (dark row)
  To change the special class, edit SPECIAL_CLASS.
  To change the photos, edit the "src" lines in the collage.
*/

const schedule = [
  { time: "06:00 - 06:45 am", title: "Pranayama", icon: PiWindDuotone, type: "class" },
  { time: "07:00 - 08:30 am", title: "Hatha Yoga Asana", icon: PiPersonSimpleTaiChiDuotone, type: "class" },
  { time: "08:30 - 09:45 am", title: "Breakfast & Rest", icon: PiCoffeeDuotone, type: "break" },
  { time: "10:00 - 11:00 am", title: "Ayurveda / Anatomy", icon: PiLeafDuotone, type: "class" },
  { time: "11:15 am - 12:15 pm", title: "Philosophy", icon: PiBookOpenTextDuotone, type: "class" },
  { time: "12:30 - 01:30 pm", title: "Adjustment-Alignment", icon: PiChalkboardTeacherDuotone, type: "class" },
  { time: "01:30 - 03:45 pm", title: "Lunch & Rest", icon: PiBowlFoodDuotone, type: "break" },
  { time: "04:00 - 05:30 pm", title: "Ashtanga-Vinyasa Asana", icon: PiPersonSimpleTaiChiDuotone, type: "class" },
  { time: "05:30 - 06:00", title: "Rest & Tea Time", icon: PiTeaBagDuotone, type: "break" },
  { time: "06:00 - 07:00 pm", title: "Mantras & Meditation", icon: PiFlowerLotusDuotone, type: "class" },
  { time: "07:00 - 07:30 pm", title: "Self Study", icon: PiNotebookDuotone, type: "class" },
  { time: "07:30 - 08:00 pm", title: "Dinner", icon: PiForkKnifeDuotone, type: "break" },
  { time: "09:00 pm", title: "Lights Off", icon: PiMoonStarsDuotone, type: "end" },
];

const SPECIAL_CLASS = "Yin/Restorative Yoga – Once a Week";

const TILES = [
  { src: "/images/gallary-100-hour-1.webp", alt: "Student in meditation during yoga teacher training" },
  { src: "/images/gallary-100-hour-6.webp", alt: "Downward dog practice on the school roof" },
  { src: "/images/gallary-100-hour-7.webp", alt: "Students in yoga poses on a hilltop at sunset" },
  { src: "/images/gallary-100-hour-4.webp", alt: "Standing forward fold practice on the school roof" },
];

export default function ScheduleSection({ hours = "100", tiles = TILES }) {
  return (
    <section
      id="daily-schedule"
      className="cs-section cs-sch-section"
      aria-labelledby="schedule-title"
    >
      <div className="container">
        {/* HEADER (full width, centred) */}
        <header className="cs-sch-header">
         

          <h2 id="schedule-title">
            {hours} Hour Yoga TTC in Rishikesh: <em>Daily Schedule</em>
          </h2>
        </header>

        <div className="cs-sch-layout">
          {/* LEFT: schedule */}
          <div className="cs-sch-main">
            <ol className="cs-sch-list">
              {schedule.map(({ time, title, icon: Icon, type }) => (
                <li className={`cs-sch-item cs-sch-item--${type}`} key={time}>
                  <span className="cs-sch-icon" aria-hidden="true">
                    <Icon />
                  </span>

                  <span className="cs-sch-row">
                    <span className="cs-sch-title">{title}</span>
                    <span className="cs-sch-time">{time}</span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="cs-sch-special">
              <span className="cs-sch-icon cs-sch-icon--star" aria-hidden="true">
                <PiStarDuotone />
              </span>

              <p>
                <strong>SPECIAL CLASS:</strong> {SPECIAL_CLASS}
              </p>

              <a href="#ce-enquiry-form" className="btn-vt">
                Book Course
                <PiArrowRightBold aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* RIGHT: four-photo collage (as tall as the schedule) */}
          <div className="cs-sch-collage cs-reveal">
            <div className="cs-sch-dots" aria-hidden="true" />

            <figure className="cs-sch-tile cs-sch-tile--a">
              <Image
                src={tiles[0].src}
                alt={tiles[0].alt}
                fill
                sizes="(max-width: 991px) 50vw, 24vw"
              />
            </figure>

            <figure className="cs-sch-tile cs-sch-tile--b">
              <Image
                src={tiles[1].src}
                alt={tiles[1].alt}
                fill
                sizes="(max-width: 991px) 50vw, 24vw"
              />
            </figure>

            <figure className="cs-sch-tile cs-sch-tile--c">
              <Image
                src={tiles[2].src}
                alt={tiles[2].alt}
                fill
                sizes="(max-width: 991px) 50vw, 24vw"
              />
            </figure>

            <figure className="cs-sch-tile cs-sch-tile--d">
              <Image
                src={tiles[3].src}
                alt={tiles[3].alt}
                fill
                sizes="(max-width: 991px) 50vw, 24vw"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
