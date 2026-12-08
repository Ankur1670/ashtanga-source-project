import Image from "next/image";
import {
  PiMapPinDuotone,
  PiNavigationArrowDuotone,
  PiFlowerLotusDuotone,
  PiWaveformDuotone,
  PiMoonStarsDuotone,
  PiLightningDuotone,
  PiLightbulbDuotone,
  PiShieldCheckDuotone,
  PiSparkleDuotone,
  PiBowlSteamDuotone,
  PiVinylRecordDuotone,
  PiBellDuotone,
  PiMusicNotesDuotone,
  PiChalkboardTeacherDuotone,
  PiMountainsDuotone,
  PiHandsPrayingDuotone,
  PiCertificateDuotone,
  PiPlantDuotone,
  PiAirplaneTiltDuotone,
  PiTrainDuotone,
  PiTaxiDuotone,
  PiBusDuotone,
  PiInfoDuotone,
  PiChartBarDuotone,
  PiBookOpenDuotone,
  PiCurrencyCircleDollarDuotone,
  PiCheckBold,
  PiCompassDuotone,
} from "react-icons/pi";

// the cards use the retreat card designs, and the shared Ayurveda page parts
import "../CourseSections/course-base.scss";
import "../CourseSections/AboutSection.scss";
import "../RetreatSections/Retreat.scss";
import "../AyurvedaSections/Ayurveda.scss";
import "./Sound.scss";
import { Section, Head } from "../AyurvedaSections/AyurvedaSections";

/* Where "Enquire Now" and "Apply Now" go: the enquiry form at the top */
const APPLY_HREF = "#ce-enquiry-form";

/* Icon keys used in sound-content.js */
const ICONS = {
  sleep: PiMoonStarsDuotone,
  focus: PiFlowerLotusDuotone,
  energy: PiLightningDuotone,
  idea: PiLightbulbDuotone,
  shield: PiShieldCheckDuotone,
  chakra: PiSparkleDuotone,
  bowl: PiBowlSteamDuotone,
  gong: PiVinylRecordDuotone,
  chimes: PiBellDuotone,
  drum: PiMusicNotesDuotone,
  team: PiChalkboardTeacherDuotone,
  mountain: PiMountainsDuotone,
  hands: PiHandsPrayingDuotone,
  certificate: PiCertificateDuotone,
  growth: PiPlantDuotone,
  air: PiAirplaneTiltDuotone,
  train: PiTrainDuotone,
  taxi: PiTaxiDuotone,
  bus: PiBusDuotone,
  wave: PiWaveformDuotone,
  info: PiInfoDuotone,
  level: PiChartBarDuotone,
  book: PiBookOpenDuotone,
  fees: PiCurrencyCircleDollarDuotone,
  compass: PiCompassDuotone,
};

function Icon({ name }) {
  const Cmp = ICONS[name] || PiFlowerLotusDuotone;
  return <Cmp aria-hidden="true" />;
}

/* Photos on top of the four course cards (the files are in public/images) */
const COURSE_PHOTOS = {
  1: { src: "/images/gallary-yoga-retreat-8.webp", position: "center 30%" },
  3: { src: "/images/gallary-yoga-retreat-4.webp", position: "center 25%" },
  5: { src: "/images/gallary-yoga-retreat-9.webp", position: "center 55%" },
  7: { src: "/images/gallary-yoga-retreat-5.webp", position: "center 20%" },
};

/* "$295 with private room, $235 without stay" -> the first amount + the rest */
function splitFee(fee) {
  const m = fee.match(/^(\$\d+)\s*(.*)$/);
  return m ? { price: m[1], rest: m[2] } : { price: fee, rest: "" };
}

/* The school address and map (the same pin as the Travel Assistance map) */
const SCHOOL_ADDRESS =
  "Yoga Village - Jonk, Ram Jhula, Swargashram, Rishikesh, Uttarakhand, India - 249304";
const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3451.120595260194!2d78.3184472!3d30.1193625!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39091765073af617%3A0x22865758041d32ca!2sAshtanga%20Yoga%20in%20Rishikesh%20-%20Yoga%20with%20Yogi%20Neeraj%20Rayal!5e0!3m2!1sen!2sin!4v1756847623655!5m2!1sen!2sin";
const MAP_LINK =
  "https://maps.google.com/?q=Yoga+Village+Jonk+Ram+Jhula+Rishikesh+249304";

/* The lotus badge + h3 used on the retreat pages */
function GlHead({ title, as: Tag = "h3" }) {
  return (
    <div className="rt-gl-head">
      <span className="cs-panel__icon" aria-hidden="true">
        <PiFlowerLotusDuotone />
      </span>
      <Tag>{title}</Tag>
    </div>
  );
}

/* ==========================================================
   1. WHAT IT IS AND HOW IT HELPS (gradient)
   h2 + text, the science (h3, two paragraphs), then the benefits (h3, six
   numbered cards) and the note.
========================================================== */
export function ShAboutSection({ data }) {
  return (
    <Section id="sound-healing-benefits" tone="grad" titleId="sh-about-title">
      <Head id="sh-about-title" h2={data.h2} em="What It Is and How It Helps" />

      <p className="ay-lead">{data.text}</p>

      <div className="rt-of sh-wrap">
        {/* the science: two paragraphs side by side on a cream card */}
        <div className="rt-of-block">
          <GlHead title={data.science.h3} />
          <div className="sh-science">
            <span className="sh-science__mark" aria-hidden="true">
              <PiWaveformDuotone />
            </span>
            {data.science.texts.map((t) => (
              <p key={t.slice(0, 24)}>{t}</p>
            ))}
          </div>
        </div>

        {/* the benefits: six wide cards with a coloured side strip */}
        <div className="rt-of-block">
          <GlHead title={data.benefits.h3} />
          <p className="sh-lead">{data.benefits.intro}</p>

          <div className="rt-bx-grid">
            {data.benefits.items.map((it, i) => (
              <article className="rt-bx" key={it.label}>
                <div className="rt-bx__side" aria-hidden="true">
                  <span className="rt-bx__icon">
                    <Icon name={it.icon} />
                  </span>
                  <span className="rt-bx__no">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="rt-bx__body">
                  <p className="sh-title">{it.label}</p>
                  <p>{it.text}</p>
                </div>
              </article>
            ))}
          </div>

          <p className="ay-pnote">
            <Icon name="info" />
            <span>{data.benefits.note}</span>
          </p>
        </div>
      </div>
    </Section>
  );
}

/* ==========================================================
   2. CHOOSE YOUR COURSE (white)
   h2 + text, four course cards (course, level, what you learn, fee), and
   the "How to choose" line.
========================================================== */
export function ShCoursesSection({ data }) {
  return (
    <Section id="sound-healing-courses" tone="white" titleId="sh-courses-title">
      <Head id="sh-courses-title" h2={data.h2} em="Choose Your Course" />

      <p className="ay-lead">{data.text}</p>

      <div className="sh-courses">
        {data.items.map((c, i) => {
          const photo = COURSE_PHOTOS[c.days] || COURSE_PHOTOS[1];
          const fee = splitFee(c.fee);

          return (
            <article className="sh-course" key={c.title} data-alt={i % 2 === 1}>
              {/* photo on top, with a colour wash and the day badge */}
              <header className="sh-course__photo">
                <Image
                  src={photo.src}
                  alt=""
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1199px) 40vw, 260px"
                  className="sh-course__img"
                  style={{ objectPosition: photo.position }}
                />
                <span className="sh-course__wash" aria-hidden="true" />
                <span className="sh-course__deco" aria-hidden="true" />
              </header>

              {/* the day badge sits half on the photo, half on the card */}
              <span className="sh-course__ring" aria-hidden="true">
                <strong>{c.days}</strong>
                <small>{c.days === "1" ? "DAY" : "DAYS"}</small>
              </span>

              <div className="sh-course__body">
                <p className="sh-course__title">{c.title}</p>

                <dl className="sh-course__rows">
                  <div>
                    <dt>
                      <span aria-hidden="true">
                        <Icon name="level" />
                      </span>
                      {data.head.level}
                    </dt>
                    <dd>{c.level}</dd>
                  </div>
                  <div>
                    <dt>
                      <span aria-hidden="true">
                        <Icon name="book" />
                      </span>
                      {data.head.learn}
                    </dt>
                    <dd>{c.learn}</dd>
                  </div>
                </dl>

                {/* fee: big price on a colour panel */}
                <div className="sh-course__fee">
                  <span className="sh-course__fee-label">
                    <Icon name="fees" />
                    {data.head.fee}
                  </span>
                  <p>
                    <strong>{fee.price}</strong>
                    {fee.rest && <span>{fee.rest}</span>}
                  </p>
                </div>

                <div className="sh-course__actions">
                  <a href={APPLY_HREF} className="btn-vt btn-vt--outline">
                    Enquire Now
                  </a>
                  <a href="/enroll-now/?type=sound" className="btn-vt">
                    Apply Now
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <p className="sh-choose">
        <span className="sh-choose__icon" aria-hidden="true">
          <Icon name="compass" />
        </span>
        <span>
          <strong>{data.choose.label}</strong> {data.choose.text}
        </span>
      </p>
    </Section>
  );
}

/* ==========================================================
   3. CURRICULUM (gradient)
   h2 + text, then one block for each course (h3 + line), with a card for
   each day (h4 + list) and an "Includes:" card.
========================================================== */
export function ShCurriculumSection({ data }) {
  return (
    <Section id="sound-healing-curriculum" tone="grad" titleId="sh-cur-title">
      <Head id="sh-cur-title" h2={data.h2} em="Course Curriculum" />

      <p className="ay-lead">{data.text}</p>

      <div className="sh-curs">
        {data.courses.map((c) => {
          const n = c.groups.length;
          const cols = n === 2 ? 2 : n === 6 ? 3 : 4;

          return (
            <section className="sh-cur" key={c.h3}>
              <header className="sh-cur__head">
                <span className="sh-cur__no" aria-hidden="true">
                  <strong>{c.days}</strong>
                  <small>{c.days === "1" ? "DAY" : "DAYS"}</small>
                </span>
                <div>
                  <h3>{c.h3}</h3>
                  <p>{c.text}</p>
                </div>
              </header>

              <div className={`sh-cur__grid sh-cur__grid--${cols}`}>
                {c.groups.map((g) => (
                  <article
                    className={`sh-day${g.includes ? " sh-day--includes" : ""}`}
                    key={g.h4}
                  >
                    <h4>{g.h4}</h4>
                    <ul>
                      {g.items.map((t) => (
                        <li key={t}>
                          <span aria-hidden="true">
                            <PiCheckBold />
                          </span>
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </Section>
  );
}

/* ==========================================================
   4. INSTRUMENTS (white)
   h2 + text, four round-badge cards, then the "Basics of playing safely" line.
========================================================== */
export function ShInstrumentsSection({ data }) {
  return (
    <Section id="sound-healing-instruments" tone="white" titleId="sh-ins-title">
      <Head id="sh-ins-title" h2={data.h2} em="You Will Learn" />

      <p className="ay-lead">{data.text}</p>

      <div className="sh-ins">
        {/* left: a teal stage with sound rings and the safe-playing note */}
        <aside className="sh-ins__stage">
          <div className="sh-ins__rings" aria-hidden="true">
            <span />
            <span />
            <span />
            <i>
              <PiBowlSteamDuotone />
            </i>
          </div>

          <div className="sh-ins__safe">
            <span className="sh-ins__safe-icon" aria-hidden="true">
              <PiShieldCheckDuotone />
            </span>
            <p>
              <strong>{data.safe.label}</strong> {data.safe.text}
            </p>
          </div>
        </aside>

        {/* right: the four instruments as tiles */}
        <div className="sh-ins__grid">
          {data.items.map((it, i) => (
            <article className="sh-tile" key={it.label}>
              <span className="sh-tile__no" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="sh-tile__icon" aria-hidden="true">
                <Icon name={it.icon} />
              </span>
              <p className="sh-tile__title">{it.label}</p>
              <p className="sh-tile__text">{it.text}</p>
              <span className="sh-tile__bars" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ==========================================================
   5. WHY CHOOSE US (gradient)
   h2, the h3 line, then five outlined cards (three, then two wider).
========================================================== */
export function ShWhySection({ data }) {
  return (
    <Section id="sound-healing-institute" tone="grad" titleId="sh-why-title">
      <Head id="sh-why-title" h2={data.h2} em="Why Choose Us" />

      <div className="rt-of sh-wrap">
        <div className="rt-of-block">
          <GlHead title={data.h3} />

          <div className="rt-of-practices rt-of-practices--five">
            {data.items.map((it) => (
              <article className="rt-of-practice" key={it.label}>
                <div className="rt-of-practice__in">
                  <span className="cs-panel__icon" aria-hidden="true">
                    <Icon name={it.icon} />
                  </span>
                  <p className="sh-title">{it.label}</p>
                  <p>{it.text}</p>
                  <span className="rt-of-practice__mark" aria-hidden="true">
                    <Icon name={it.icon} />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ==========================================================
   6. HOW TO REACH US (white)
   h2 + text, then four steps on one dotted route (air, train, taxi, bus).
========================================================== */
export function ShReachSection({ data }) {
  return (
    <Section id="how-to-reach-us" tone="white" titleId="sh-reach-title">
      <Head id="sh-reach-title" h2={data.h2} em="How to Reach Us" />

      <p className="ay-lead">{data.text}</p>

      <div className="sh-reach">
        {/* left: the four ways to come, one under the other */}
        <ol className="sh-route">
          {data.items.map((it) => (
            <li className="sh-route__stop" key={it.label}>
              <span className="sh-route__medal" aria-hidden="true">
                <Icon name={it.icon} />
              </span>
              <div className="sh-route__card">
                <p className="sh-route__title">{it.label}</p>
                <p>{it.text}</p>
              </div>
            </li>
          ))}
        </ol>

        {/* right: the map with the school address */}
        <div className="sh-map">
          <div className="sh-map__frame">
            <iframe
              src={MAP_EMBED}
              title="Map of Ashtanga Yoga In Rishikesh, Jonk, Ram Jhula, Swargashram"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="sh-map__address">
            <span className="sh-map__pin" aria-hidden="true">
              <PiMapPinDuotone />
            </span>
            <div>
              <p className="sh-map__name">Ashtanga Yoga In Rishikesh</p>
              <address>{SCHOOL_ADDRESS}</address>
            </div>
            <a
              href={MAP_LINK}
              className="btn-vt"
              target="_blank"
              rel="noopener noreferrer"
            >
              <PiNavigationArrowDuotone aria-hidden="true" />
              &nbsp;Get Directions
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
