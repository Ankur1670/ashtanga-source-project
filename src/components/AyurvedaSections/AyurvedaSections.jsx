import Image from "next/image";
import {
  PiFlowerLotusDuotone,
  PiLeafDuotone,
  PiHandsPrayingDuotone,
  PiPersonSimpleTaiChiDuotone,
  PiWindDuotone,
  PiFireDuotone,
  PiMountainsDuotone,
  PiBookOpenDuotone,
  PiChalkboardTeacherDuotone,
  PiCertificateDuotone,
  PiBedDuotone,
  PiSealCheckDuotone,
  PiCheckBold,
  PiClockDuotone,
  PiChartBarDuotone,
  PiCurrencyCircleDollarDuotone,
  PiGraduationCapDuotone,
  PiInfoDuotone,
  PiDropDuotone,
  PiSparkleDuotone,
  PiScalesDuotone,
  PiHandHeartDuotone,
  PiHeartbeatDuotone,
  PiPlantDuotone,
} from "react-icons/pi";

// the Therapy Course cards use the retreat card designs
import "../CourseSections/course-base.scss";
import "../CourseSections/AboutSection.scss";
import "../RetreatSections/Retreat.scss";
import "./Ayurveda.scss";

/* Where "Enquire Now" and "Apply Now" go: the enquiry form at the top */
const APPLY_HREF = "#ce-enquiry-form";

/* Icon keys used in ayurveda-content.js */
const ICONS = {
  seed: PiPersonSimpleTaiChiDuotone,
  lotus: PiFlowerLotusDuotone,
  leaf: PiLeafDuotone,
  hands: PiHandsPrayingDuotone,
  wind: PiWindDuotone,
  fire: PiFireDuotone,
  mountain: PiMountainsDuotone,
  book: PiBookOpenDuotone,
  mentor: PiChalkboardTeacherDuotone,
  certificate: PiCertificateDuotone,
  home: PiBedDuotone,
  seal: PiSealCheckDuotone,
  clock: PiClockDuotone,
  level: PiChartBarDuotone,
  fees: PiCurrencyCircleDollarDuotone,
  cap: PiGraduationCapDuotone,
  info: PiInfoDuotone,
  drop: PiDropDuotone,
  sparkle: PiSparkleDuotone,
  scales: PiScalesDuotone,
  massage: PiHandHeartDuotone,
  pulse: PiHeartbeatDuotone,
  plant: PiPlantDuotone,
};

function Icon({ name }) {
  const Cmp = ICONS[name] || PiFlowerLotusDuotone;
  return <Cmp aria-hidden="true" />;
}

/* One section: white or gradient background, centred container */
export function Section({ id, tone, titleId, children }) {
  return (
    <section
      id={id}
      className={`ay-section ay-section--${tone}`}
      aria-labelledby={titleId}
    >
      <div className="container">{children}</div>
    </section>
  );
}

/* The h2: centred, the end of the text ("em") is orange and italic */
export function Head({ id, h2, em }) {
  const tail = em && h2.endsWith(em) ? em : null;

  return (
    <header className="ay-head">
      <h2 id={id}>
        {tail ? (
          <>
            {h2.slice(0, h2.length - tail.length)}
            <span>{tail}</span>
          </>
        ) : (
          h2
        )}
      </h2>
    </header>
  );
}

/* ==========================================================
   1. AYURVEDA COURSES (white)
   h2, two centred paragraphs, three course cards (7, 10, 15 days; the
   middle one is the featured card), then the study course block with four
   arch tiles.
========================================================== */
function CoursePackage({ p, featured }) {
  return (
    <article className={`ay-pk${featured ? " ay-pk--feature" : ""}`}>
      <header className="ay-pk__head">
        <Image
          src={p.image}
          alt=""
          fill
          sizes="(max-width: 991px) 100vw, 380px"
          className="ay-pk__img"
        />
        <span className="ay-pk__shade" aria-hidden="true" />

        <span className="ay-pk__ring" aria-hidden="true">
          <strong>{p.days}</strong>
          <small>DAYS</small>
        </span>

        <p className="ay-pk__title">{p.title}</p>

        <span className="ay-pk__price">
          <strong>${p.price}</strong> USD /student
        </span>
      </header>

      <div className="ay-pk__body">
        <div className="ay-pk__facts">
          <div>
            <Icon name="level" />
            <span>
              <small>LEVEL</small>
              <b>{p.level}</b>
            </span>
          </div>
          <div>
            <Icon name="clock" />
            <span>
              <small>DURATION</small>
              <b>{p.duration}</b>
            </span>
          </div>
        </div>

        <p className="ay-pk__duration">
          <strong>Duration:</strong> {p.duration} <em>{p.durationNote}</em>
        </p>

        <p className="ay-pk__summary">{p.summary}</p>

        <ul className="ay-pk__rows">
          <li>
            <span className="ay-pk__ic">
              <Icon name="seed" />
            </span>
            <span>
              <small>DAILY TRAINING</small>
              <b>{p.daily}</b>
            </span>
          </li>
          <li>
            <span className="ay-pk__ic">
              <Icon name="fees" />
            </span>
            <span>
              <small>COURSE FEES</small>
              <b>{p.fees}</b>
            </span>
          </li>
          <li>
            <span className="ay-pk__ic">
              <Icon name="certificate" />
            </span>
            <span>
              <small>CERTIFICATION</small>
              <b>{p.certification}</b>
            </span>
          </li>
        </ul>

        <div className="ay-pk__actions">
          <a href={APPLY_HREF} className="btn-vt btn-vt--outline">
            Enquire Now
          </a>
          <a href="/enroll-now/?type=ayurveda" className="btn-vt">
            Apply Now
          </a>
        </div>
      </div>
    </article>
  );
}

export function AyCoursesSection({ data }) {
  return (
    <Section id="ayurveda-courses" tone="white" titleId="ay-courses-title">
      <Head
        id="ay-courses-title"
        h2={data.h2}
        em="Learn Ayurveda and Panchakarma"
      />

      <div className="ay-intro">
        {data.texts.map((t) => (
          <p key={t.slice(0, 24)}>{t}</p>
        ))}
      </div>

      <div className="ay-packages">
        {data.packages.map((p, i) => (
          <CoursePackage p={p} featured={i === 1} key={p.days} />
        ))}
      </div>

      <div className="ay-study">
        <figure className="ay-study__media">
          <Image
            src={data.study.image}
            alt={data.study.imageAlt}
            fill
            sizes="(max-width: 991px) 100vw, 480px"
            className="ay-study__img"
          />
          <span className="ay-study__shade" aria-hidden="true" />
        </figure>

        <div className="ay-study__body">
          <span className="ay-study__bar" aria-hidden="true" />
          <h3 className="ay-h3">{data.study.h3}</h3>
          <p className="ay-study__lead">{data.study.intro}</p>

          <ul className="ay-arches">
            {data.study.items.map((it) => (
              <li className="ay-arch" key={it.text}>
                <span className="ay-arch__icon" aria-hidden="true">
                  <Icon name={it.icon} />
                </span>
                <span className="ay-arch__text">{it.text}</span>
              </li>
            ))}
          </ul>

          <p className="ay-study__text">{data.study.text}</p>
        </div>
      </div>
    </Section>
  );
}

/* ==========================================================
   2. WHAT IS PANCHAKARMA (gradient)
   Two equal text cards, three round dosha cards, one centred line, then two
   equal cards (h3 each), and the note under them.
========================================================== */
export function AyPanchakarmaSection({ data }) {
  return (
    <Section id="what-is-panchakarma" tone="grad" titleId="ay-panchakarma-title">
      <Head
        id="ay-panchakarma-title"
        h2={data.h2}
        em="Panchakarma in Ayurveda?"
      />

      {/* Dark panel: the two paragraphs and the three doshas on the left,
          a tall arch photo with the five elements on the right */}
      <div className="ay-pc">
        <div className="ay-pc__text">
          {data.texts.map((t) => (
            <p key={t.slice(0, 24)}>{t}</p>
          ))}

          <ul className="ay-pc__doshas">
            {data.doshas.map((d) => (
              <li className="ay-pc__dosha" key={d.label}>
                <span className="ay-pc__ring" aria-hidden="true">
                  <Icon name={d.icon} />
                </span>
                <strong>{d.label}</strong>
                <span>{d.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <figure className="ay-pc__media">
          <Image
            src={data.image}
            alt={data.imageAlt}
            fill
            sizes="(max-width: 991px) 100vw, 420px"
            className="ay-pc__img"
          />
          <span className="ay-pc__shade" aria-hidden="true" />

          <ul className="ay-pc__elements">
            {data.elements.map((el) => (
              <li key={el.label}>
                <Icon name={el.icon} />
                <span>{el.label}</span>
              </li>
            ))}
          </ul>
        </figure>
      </div>

      {/* The balance line sits on the bottom edge of the panel */}
      <p className="ay-pc__balance">
        <span aria-hidden="true">
          <Icon name="seal" />
        </span>
        <span>{data.balance}</span>
      </p>

      <div className="ay-pcards">
        <article className="ay-pcard">
          <div className="ay-pcard__top">
            <Image
              src={data.how.image}
              alt=""
              fill
              sizes="(max-width: 767px) 100vw, 560px"
              className="ay-pcard__img"
            />
            <span className="ay-pcard__shade" aria-hidden="true" />
            <span className="ay-pcard__icon" aria-hidden="true">
              <Icon name="drop" />
            </span>
          </div>
          <div className="ay-pcard__body">
            <h3>{data.how.h3}</h3>
            <p>{data.how.text}</p>
          </div>
        </article>

        <article className="ay-pcard">
          <div className="ay-pcard__top">
            <Image
              src={data.benefits.image}
              alt=""
              fill
              sizes="(max-width: 767px) 100vw, 560px"
              className="ay-pcard__img"
            />
            <span className="ay-pcard__shade" aria-hidden="true" />
            <span className="ay-pcard__icon" aria-hidden="true">
              <Icon name="leaf" />
            </span>
          </div>
          <div className="ay-pcard__body">
            <h3>{data.benefits.h3}</h3>
            <p>{data.benefits.intro}</p>
            <ul className="ay-pcard__list">
              {data.benefits.items.map((t) => (
                <li key={t}>
                  <span aria-hidden="true">
                    <PiCheckBold />
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>

      <p className="ay-pnote">
        <Icon name="info" />
        <span>{data.benefits.note}</span>
      </p>
    </Section>
  );
}

/* ==========================================================
   3. AYURVEDA THERAPY COURSE (white)
   h2, text, "You will learn:", seven leaf-shaped cards (four, then three),
   then Theory and Practical Training as a list of rows.
========================================================== */
export function AyTherapySection({ data }) {
  return (
    <Section id="ayurveda-therapy-course" tone="white" titleId="ay-therapy-title">
      <Head id="ay-therapy-title" h2={data.h2} em="What You Will Learn" />

      {/* Same card designs as the retreat pages ("What You Practice" and the
          round-badge cards), in orange and cream only. "rt-of" brings the
          retreat variables and card styles; "ay-ther" turns off the teal. */}
      <div className="rt-of ay-ther">
        <p className="ay-ther__lead">{data.text}</p>

        {/* seven therapies: four on the first row, three on the second */}
        <div className="rt-of-block">
          <div className="rt-gl-head">
            <span className="cs-panel__icon" aria-hidden="true">
              <PiFlowerLotusDuotone />
            </span>
            <p className="ay-ther__h">{data.lead}</p>
          </div>

          <div className="rt-of-practices ay-ther__grid">
            {data.items.map((it) => (
              <article className="rt-of-practice" key={it.label}>
                <div className="rt-of-practice__in">
                  <span className="cs-panel__icon" aria-hidden="true">
                    <Icon name={it.icon} />
                  </span>
                  <p className="ay-ther__title">{it.label}</p>
                  <p>{it.text}</p>
                  <span className="rt-of-practice__mark" aria-hidden="true">
                    <Icon name={it.icon} />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Theory and Practical Training: four round-badge cards, one wide card */}
        <div className="rt-of-block">
          <div className="rt-gl-head">
            <span className="cs-panel__icon" aria-hidden="true">
              <PiFlowerLotusDuotone />
            </span>
            <h3>{data.theory.h3}</h3>
          </div>
          <p className="ay-ther__lead ay-ther__lead--left">{data.theory.intro}</p>

          <div className="rt-of-exps">
            {data.theory.items
              .filter((it) => it.label)
              .map((it) => (
                <article className="rt-of-exp" key={it.label}>
                  <div className="rt-of-exp__band" aria-hidden="true">
                    <span className="rt-of-exp__deco" />
                  </div>
                  <span className="rt-of-exp__medal" aria-hidden="true">
                    <Icon name={it.icon} />
                  </span>
                  <div className="rt-of-exp__body">
                    <p className="ay-ther__title">{it.label}</p>
                    <p>{it.text}</p>
                  </div>
                </article>
              ))}
          </div>

          {data.theory.items
            .filter((it) => !it.label)
            .map((it) => (
              <article
                className="rt-of-practice rt-of-practice--wide ay-ther__wide"
                key={it.text}
              >
                <div className="rt-of-practice__in">
                  <span className="cs-panel__icon" aria-hidden="true">
                    <Icon name="book" />
                  </span>
                  <div className="rt-of-practice__text">
                    <p className="ay-ther__title">{it.text}</p>
                  </div>
                  <span className="rt-of-practice__mark" aria-hidden="true">
                    <Icon name="book" />
                  </span>
                </div>
              </article>
            ))}
        </div>
      </div>
    </Section>
  );
}

/* ==========================================================
   4. AYURVEDA CERTIFICATION (gradient)
   Two text cards, and the school certificate in a framed mount with a seal.
========================================================== */
export function AyCertificationSection({ data }) {
  return (
    <Section id="ayurveda-certification" tone="grad" titleId="ay-cert-title">
      <Head id="ay-cert-title" h2={data.h2} em="Certification" />

      <div className="ay-cert">
        <div className="ay-cert__text">
          <article className="ay-cert__card">
            <span className="ay-cert__icon" aria-hidden="true">
              <Icon name="certificate" />
            </span>
            <p>{data.texts[0]}</p>
          </article>

          <article className="ay-cert__card ay-cert__card--soft">
            <span className="ay-cert__icon" aria-hidden="true">
              <Icon name="cap" />
            </span>
            <p>{data.texts[1]}</p>
          </article>
        </div>

        <figure className="ay-cert__media">
          <div className="ay-cert__mat">
            <div className="ay-cert__photo">
              <Image
                src={data.image}
                alt={data.imageAlt}
                fill
                sizes="(max-width: 991px) 100vw, 560px"
                className="ay-cert__img"
              />
            </div>
          </div>
        </figure>
      </div>
    </Section>
  );
}

/* ==========================================================
   5. WHY STUDENTS CHOOSE US (white)
   h2, text, "Here is what we offer you:", six tiles in two columns, then
   "Meet Your Teachers" in one dark centred card.
========================================================== */
export function AyWhySection({ data }) {
  return (
    <Section id="why-students-choose-us" tone="white" titleId="ay-why-title">
      <Head id="ay-why-title" h2={data.h2} em="Why Students Choose Us" />

      <p className="ay-lead">{data.text}</p>
      <p className="ay-why-lead">{data.lead}</p>

      <ul className="ay-why">
        {data.items.map((it, i) => (
          <li className="ay-why__item" key={it.label}>
            <span className="ay-why__no" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="ay-why__icon" aria-hidden="true">
              <Icon name={it.icon} />
            </span>
            <span className="ay-why__text">
              <b>{it.label}</b>
              <span>{it.text}</span>
            </span>
          </li>
        ))}
      </ul>

      <article className="ay-teach">
        <span className="ay-teach__mark" aria-hidden="true">
          <Icon name="cap" />
        </span>

        <div className="ay-teach__body">
          <div className="ay-teach__head">
            <span className="ay-teach__icon" aria-hidden="true">
              <Icon name="cap" />
            </span>
            <h3>{data.teachers.h3}</h3>
            <span className="ay-teach__bar" aria-hidden="true" />
          </div>
          <p>{data.teachers.text}</p>
        </div>
      </article>
    </Section>
  );
}

/* ==========================================================
   7. EXPLORE OUR OTHER COURSES AND RETREATS (white)
   h2, then "Yoga Teacher Training" (h3, three tall photo posters) and
   "Yoga Retreats" (h3, five round-photo cards). Card names are h4.
   Names, links and photos are in ayurveda-content.js (otherAy).
========================================================== */
export function AyOtherSection({ data, tone = "white" }) {
  const SubTag = data.subTag || "h3";

  return (
    <Section id="other-courses" tone={tone} titleId="ay-other-title">
      <Head id="ay-other-title" h2={data.h3} em="Other Courses and Retreats" />

      <div className="ay-ox">
        <div>
          <header className="ay-ox__head">
            <span className="ay-ox__bar" aria-hidden="true" />
            <SubTag>{data.h4}</SubTag>
            {data.text && <p>{data.text}</p>}
          </header>

          <ul className="ay-posters">
            {data.items.map((it) => (
              <li className="ay-poster" key={it.h4}>
                <Image
                  src={it.image}
                  alt={it.alt}
                  fill
                  sizes="(max-width: 767px) 100vw, 380px"
                  className="ay-poster__img"
                />
                <span className="ay-poster__shade" aria-hidden="true" />
                <span className="ay-poster__no" aria-hidden="true">
                  <strong>{it.n}</strong>
                  <small>{it.unit || "Days"}</small>
                </span>
                <div className="ay-poster__body">
                  <h4>{it.h4}</h4>
                  <div className="ay-poster__actions">
                    <a href={it.href} className="btn-vt btn-vt--light">
                      Read More
                    </a>
                    <a href={`${it.href}#ce-enquiry-form`} className="btn-vt">
                      Book Now
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {data.second && (
          <div>
            <header className="ay-ox__head">
              <span className="ay-ox__bar" aria-hidden="true" />
              <h3>{data.second.h3}</h3>
              {data.second.text && <p>{data.second.text}</p>}
            </header>

            <ul className="ay-medals">
              {data.second.items.map((it) => (
                <li className="ay-medal" key={it.h4}>
                  <span className="ay-medal__photo">
                    <Image
                      src={it.image}
                      alt={it.alt}
                      fill
                      sizes="128px"
                      className="ay-medal__img"
                    />
                    <span className="ay-medal__no" aria-hidden="true">
                      <strong>{it.n}</strong>
                      <small>{it.unit || "Days"}</small>
                    </span>
                  </span>
                  <h4>{it.h4}</h4>
                  <div className="ay-medal__actions">
                    <a href={it.href} className="btn-vt btn-vt--outline">
                      Read More
                    </a>
                    <a href={`${it.href}#ce-enquiry-form`} className="btn-vt">
                      Book Now
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Section>
  );
}

/* ==========================================================
   6. PANCHAKARMA CENTRE: TREATMENTS AND CONSULTATION (gradient)
   h2, text, nine treatments in a 3 x 3 grid, then the price table.
========================================================== */
export function AyCentreSection({ data }) {
  return (
    <Section id="panchakarma-centre" tone="grad" titleId="ay-centre-title">
      <Head
        id="ay-centre-title"
        h2={data.h2}
        em="Treatments and Consultation"
      />

      <div className="ay-ctr">
        <div className="ay-ctr__lead">
          <span className="ay-ctr__leadicon" aria-hidden="true">
            <Icon name="leaf" />
          </span>
          <p>{data.text}</p>
          <span className="ay-ctr__mark" aria-hidden="true">
            <Icon name="leaf" />
          </span>
        </div>

        <ul className="ay-treat">
          {data.treatments.map((t, i) => (
            <li className="ay-treat__item" key={t}>
              <span className="ay-treat__icon" aria-hidden="true">
                <Icon name={data.treatmentIcons[i]} />
              </span>
              <span className="ay-treat__name">{t}</span>
              <span className="ay-treat__no" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
            </li>
          ))}
        </ul>

        <div className="ay-price">
          <div className="ay-price__head">
            <span className="ay-price__icon" aria-hidden="true">
              <Icon name="fees" />
            </span>
            <p>{data.pricesLead}</p>
          </div>

          <table className="ay-table">
            <caption className="ay-sr">Single treatment prices</caption>
            <thead>
              <tr>
                <th scope="col">{data.head[0]}</th>
                <th scope="col">{data.head[1]}</th>
              </tr>
            </thead>
            <tbody>
              {data.prices.map(([name, price]) => (
                <tr key={name}>
                  <td>{name}</td>
                  <td>
                    <span className="ay-table__pill">{price}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Section>
  );
}
