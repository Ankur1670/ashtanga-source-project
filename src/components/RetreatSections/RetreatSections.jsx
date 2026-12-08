import Image from "next/image";
import {
  PiWindDuotone,
  PiBrainDuotone,
  PiScalesDuotone,
  PiLeafDuotone,
  PiBriefcaseDuotone,
  PiAirplaneTiltDuotone,
  PiFlowerLotusDuotone,
  PiSunHorizonDuotone,
  PiSunDuotone,
  PiMoonStarsDuotone,
  PiFireDuotone,
  PiMountainsDuotone,
  PiWavesDuotone,
  PiCoffeeDuotone,
  PiCertificateDuotone,
  PiBedDuotone,
  PiCompassDuotone,
  PiMusicNotesDuotone,
  PiMaskHappyDuotone,
  PiBuildingsDuotone,
  PiWhatsappLogoDuotone,
  PiHandsPrayingDuotone,
  PiPersonSimpleWalkDuotone,
  PiHourglassMediumDuotone,
  PiCalendarCheckDuotone,
  PiPersonSimpleTaiChiDuotone,
  PiLampDuotone,
  PiTentDuotone,
  PiSealCheckDuotone,
  PiProhibitDuotone,
  PiCheckBold,
  PiXBold,
  PiDropDuotone,
  PiWaveformDuotone,
  PiFirstAidKitDuotone,
  PiGraduationCapDuotone,
  PiHandHeartDuotone,
  PiBookOpenDuotone,
  PiMonitorDuotone,
} from "react-icons/pi";

import { glance, plan, offer, why, inclusion, band, other } from "./retreat-content";
import RetreatDayTabs from "./RetreatDayTabs";
import "../CourseSections/course-base.scss";
import "../CourseSections/AboutSection.scss";
import "./Retreat.scss";

/* ---------- Where "Apply Now" and "WhatsApp Us" go ---------- */
const APPLY_HREF = "/enroll-now/?type=retreat";
const WHATSAPP_HREF = "https://wa.me/918273667980";

/* ---------- Photos (files are in public/images) ---------- */
const photo = (n) => `/images/gallary-yoga-retreat-${n}.webp`;

/* ---------- Icon keys used in retreat-content.js ---------- */
const ICONS = {
  breath: PiWindDuotone,
  mind: PiBrainDuotone,
  balance: PiScalesDuotone,
  seed: PiPersonSimpleTaiChiDuotone,
  work: PiBriefcaseDuotone,
  plane: PiAirplaneTiltDuotone,
  leaf: PiLeafDuotone,
  arrive: PiBedDuotone,
  fire: PiFireDuotone,
  aarti: PiLampDuotone,
  sunrise: PiSunHorizonDuotone,
  sun: PiSunDuotone,
  walk: PiPersonSimpleWalkDuotone,
  moon: PiMoonStarsDuotone,
  mountain: PiMountainsDuotone,
  lotus: PiFlowerLotusDuotone,
  bowl: PiHandsPrayingDuotone,
  certificate: PiCertificateDuotone,
  tea: PiCoffeeDuotone,
  river: PiWavesDuotone,
  cave: PiTentDuotone,
  temple: PiBuildingsDuotone,
  music: PiMusicNotesDuotone,
  dance: PiMaskHappyDuotone,
  hourglass: PiHourglassMediumDuotone,
  compass: PiCompassDuotone,
  calendar: PiCalendarCheckDuotone,
  drop: PiDropDuotone,
  wave: PiWaveformDuotone,
  doctor: PiFirstAidKitDuotone,
  cap: PiGraduationCapDuotone,
  heart: PiHandHeartDuotone,
  book: PiBookOpenDuotone,
  screen: PiMonitorDuotone,
};

function Icon({ name }) {
  const Cmp = ICONS[name] || PiFlowerLotusDuotone;
  return <Cmp aria-hidden="true" />;
}

/* A little wave line that sits under every h2 */
function Wave() {
  return (
    <svg
      className="rt-wave"
      viewBox="0 0 120 14"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M2 7c9 0 9-5 18-5s9 10 18 10 9-10 18-10 9 10 18 10 9-10 18-10 9 5 10 5" />
    </svg>
  );
}

function SectionHead({ title, text }) {
  return (
    <header className="rt-head">
      <h2>{title}</h2>
      <Wave />
      {text && <p>{text}</p>}
    </header>
  );
}

function Photo({ n, alt = "", position = "center", priority = false, sizes = "(max-width: 991px) 100vw, 400px" }) {
  return (
    <Image
      src={photo(n)}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      style={{ objectFit: "cover", objectPosition: position }}
    />
  );
}

/* ==========================================================
   1. AT A GLANCE   (white background)
   The h2 uses the course About section classes (cs-about-header). The
   gradient and bottom line of cs-about-section are turned off in Retreat.scss. Left-aligned h3 headings, new cards and photos are retreat styles.
========================================================== */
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

/* Props (the 5 days page passes its own):
   data   - { h2, what, learn, who, fit? } like "glance" in retreat-content.js
   photos - { what: n, who: n }  photo numbers (gallary-yoga-retreat-n.webp)
   "learn.text" and "fit" are optional. */
export function RetreatGlanceSection({
  data = glance,
  photos = { what: 2, who: 6 },
  inColumn = false,
}) {
  // the orange italic part of the h2 (same as the course page h2)
  const parts = data.h2.match(/^(.*?)(\d+ Days? Yoga Retreat In Rishikesh)(.*)$/);
  // no "N Days Yoga Retreat In Rishikesh" in the h2: the part after the colon is orange
  const colon = parts ? null : data.h2.match(/^(.*?:\s)(.*)$/);

  return (
    <section
      id="retreat-at-a-glance"
      className={`cs-section cs-about-section rt-gl${inColumn ? " rt-gl--col" : ""}`}
      aria-labelledby="retreat-at-a-glance-title"
    >
      <div className={inColumn ? undefined : "container"}>
        <header className="cs-about-header">
          <h2 id="retreat-at-a-glance-title">
            {parts ? (
              <>
                {parts[1]}
                <span>{parts[2]}</span>
                {parts[3]}
              </>
            ) : colon ? (
              <>
                {colon[1]}
                <span>{colon[2]}</span>
              </>
            ) : (
              data.h2
            )}
          </h2>
          {data.text && <p className="cs-about-intro">{data.text}</p>}
        </header>

        {/* What this retreat is: text panel | photo */}
        <div className="rt-gl-row rt-gl-row--what cs-reveal">
          <article className="rt-gl-panel">
            <GlHead title={data.what.h3} />
            <p>{data.what.text}</p>
            {data.what.more && <p>{data.what.more}</p>}
            {data.what.list && (
              <ul className="rt-gl-list">
                {data.what.list.map((t) => (
                  <li key={t}>
                    <span className="rt-gl-list__mark" aria-hidden="true">
                      <PiCheckBold />
                    </span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            )}
          </article>
          <figure className="rt-gl-photo">
            <Photo
              n={photos.what}
              alt="Yoga practice by the Ganga in Rishikesh"
              sizes="(max-width: 991px) 100vw, 540px"
            />
            <span className="rt-gl-shine" aria-hidden="true" />
          </figure>
        </div>

        {/* What you will learn: heading, text, three cards (only some pages) */}
        {data.learn && (
          <div className="rt-gl-block cs-reveal">
            <GlHead title={data.learn.h3} />
            {data.learn.text && <p className="rt-gl-lead">{data.learn.text}</p>}
            <div className="rt-gl-cards rt-gl-cards--3">
              {data.learn.items.map((it) => (
                <article className="rt-gl-card" key={it.h4}>
                  <span className="cs-panel__icon cs-panel__icon--sm" aria-hidden="true">
                    <Icon name={it.icon} />
                  </span>
                  <h4>{it.h4}</h4>
                  <p>{it.text}</p>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Who it is for: photo | four cards */}
        <div className="rt-gl-block cs-reveal">
          <GlHead title={data.who.h3} />
          <div className="rt-gl-row rt-gl-row--who">
            <figure className="rt-gl-photo rt-gl-photo--alt">
              <Photo
                n={photos.who}
                alt="Quiet meditation during the retreat"
                sizes="(max-width: 991px) 100vw, 380px"
              />
              <span className="rt-gl-shine" aria-hidden="true" />
            </figure>
            <div className="rt-gl-cards rt-gl-cards--2">
              {data.who.items.map((it) => (
                <article className="rt-gl-card rt-gl-card--who" key={it.h4}>
                  <div className="rt-gl-card__top">
                    <span className="rt-gl-round" aria-hidden="true">
                      <Icon name={it.icon} />
                    </span>
                    <h4>{it.h4}</h4>
                  </div>
                  <p>{it.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Is this retreat right for you: two note cards (only some pages) */}
        {data.fit && (
          <div className="rt-gl-block cs-reveal">
            <GlHead title={data.fit.h3} />
            <div className="rt-gl-cards rt-gl-cards--2 rt-gl-cards--fit">
              {data.fit.items.map((it, i) => (
                <article
                  className={`rt-gl-card rt-gl-card--who${i % 2 === 1 ? " rt-gl-card--warm" : ""}`}
                  key={it.h4}
                >
                  <div className="rt-gl-card__top">
                    <span className="rt-gl-round" aria-hidden="true">
                      <Icon name={it.icon} />
                    </span>
                    <h4>{it.h4}</h4>
                  </div>
                  <p>{it.text}</p>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* One wide panel at the end (only some pages) */}
        {data.choice && (
          <div className="rt-gl-block cs-reveal">
            <article className="rt-gl-panel rt-gl-panel--wide">
              <GlHead title={data.choice.h3} />
              <p>{data.choice.text}</p>
            </article>
          </div>
        )}
      </div>
    </section>
  );
}

/* ==========================================================
   2. DAY BY DAY PLAN   (gradient background, same as the course pages)
   The h2 uses the course page h2 style. Day 1 / 2 / 3 are tabs (one day
   shows at a time, so the section is short). The typical day is one block:
   text on the left, three steps on a vertical line on the right.
========================================================== */
/* Props: data - { h2, text, days, typical } like "plan" in retreat-content.js.
   "typical.text" is optional (the 5 days content has none). */
export function RetreatPlanSection({ data = plan, tone = "grad" }) {
  // the orange italic part of the h2 (after the colon), as on the course pages
  const parts = data.h2.match(/^(.*?:\s)(.*)$/);

  return (
    <section
      className={`rt-section rt-section--${tone} rt-pl`}
      id="day-by-day-plan"
      aria-labelledby="day-by-day-plan-title"
    >
      <div className="container">
        <header className="cs-about-header">
          <h2 id="day-by-day-plan-title">
            {parts ? (
              <>
                {parts[1]}
                <span>{parts[2]}</span>
              </>
            ) : (
              data.h2
            )}
          </h2>
          <p className="cs-about-intro">{data.text}</p>
        </header>

        <RetreatDayTabs days={data.days} />

        {/* a typical day: text | three steps on a vertical line
            (only on pages whose content has one) */}
        {data.typical && (
          <div className="rt-pl-typical rt-reveal">
            <div className="rt-pl-typical__intro">
              <GlHead title={data.typical.h3} />
              {data.typical.text && <p>{data.typical.text}</p>}
            </div>
            <ol className="rt-pl-typical__list">
              {data.typical.items.map((it, i) => (
                <li className={`rt-pl-time rt-pl-time--${i + 1}`} key={it.h4}>
                  <span className="cs-panel__icon" aria-hidden="true">
                    <Icon name={it.icon} />
                  </span>
                  <div>
                    <h4>{it.h4}</h4>
                    <p>{it.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}

/* ==========================================================
   3. WHAT WE OFFER   (white background)
   The h2 uses the course page h2 style. Daily Practices are four cards with
   a gradient outline, and "Experiences Beyond the Mat" is a fifth wide card
   in the same style. The eight experiences are cards with a coloured top
   with soft rings and dots, a curved edge and a round icon badge.
========================================================== */
export function RetreatOfferSection() {
  // the orange italic part of the h2 (after the colon), as on the course pages
  const parts = offer.h2.match(/^(.*?:\s)(.*)$/);

  return (
    <section
      className="rt-section rt-section--white rt-of"
      id="what-we-offer"
      aria-labelledby="what-we-offer-title"
    >
      <div className="container">
        <header className="cs-about-header">
          <h2 id="what-we-offer-title">
            {parts ? (
              <>
                {parts[1]}
                <span>{parts[2]}</span>
              </>
            ) : (
              offer.h2
            )}
          </h2>
          <p className="cs-about-intro">{offer.text}</p>
        </header>

        {/* Daily practices: four outlined cards + one wide card */}
        <div className="rt-of-block rt-reveal">
          <GlHead title={offer.practices.h3} />
          <div className="rt-of-practices">
            {offer.practices.items.map((it) => (
              <article className="rt-of-practice" key={it.h4}>
                <div className="rt-of-practice__in">
                  <span className="cs-panel__icon" aria-hidden="true">
                    <Icon name={it.icon} />
                  </span>
                  <h4>{it.h4}</h4>
                  <p>{it.text}</p>
                  <span className="rt-of-practice__mark" aria-hidden="true">
                    <Icon name={it.icon} />
                  </span>
                </div>
              </article>
            ))}

            <article className="rt-of-practice rt-of-practice--wide">
              <div className="rt-of-practice__in">
                <span className="cs-panel__icon" aria-hidden="true">
                  <Icon name="compass" />
                </span>
                <div className="rt-of-practice__text">
                  <h4>{offer.beyond.h4}</h4>
                  <p>{offer.beyond.text}</p>
                </div>
                <span className="rt-of-practice__mark" aria-hidden="true">
                  <Icon name="compass" />
                </span>
              </div>
            </article>
          </div>
        </div>

        {/* The eight experiences */}
        <div className="rt-of-block rt-of-block--next rt-reveal">
          <div className="rt-of-exps">
            {offer.beyond.items.map((it) => (
              <article className="rt-of-exp" key={it.h4}>
                <div className="rt-of-exp__band" aria-hidden="true">
                  <span className="rt-of-exp__deco" />
                </div>
                <span className="rt-of-exp__medal" aria-hidden="true">
                  <Icon name={it.icon} />
                </span>
                <div className="rt-of-exp__body">
                  <h4>{it.h4}</h4>
                  <p>{it.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================
   4. WHY CHOOSE US   (gradient background, same as the course pages)
   The h2 uses the course page h2 style. Two cards | photo | two cards.
   Each card has a round icon badge on its top edge. Left cards are warm
   (orange), right cards are cool (teal), so both sides mirror each other.
========================================================== */
function WhyCard({ it, cool = false }) {
  return (
    <article className={`rt-why-card${cool ? " rt-why-card--cool" : ""}`}>
      <span className="rt-why-card__medal" aria-hidden="true">
        <Icon name={it.icon} />
      </span>
      <h3>{it.h3}</h3>
      <p>{it.text}</p>
    </article>
  );
}

export function RetreatWhySection() {
  // the orange italic part of the h2, as on the course pages
  const parts = why.h2.match(/^(.*?)(3 Days Yoga Retreat In Rishikesh)(.*)$/);

  return (
    <section
      className="rt-section rt-section--grad rt-wy"
      id="why-choose-us"
      aria-labelledby="why-choose-us-title"
    >
      <div className="container">
        <header className="cs-about-header">
          <h2 id="why-choose-us-title">
            {parts ? (
              <>
                {parts[1]}
                <span>{parts[2]}</span>
                {parts[3]}
              </>
            ) : (
              why.h2
            )}
          </h2>
          <p className="cs-about-intro">{why.text}</p>
        </header>

        <div className="rt-why rt-reveal">
          <div className="rt-why__col rt-why__col--l">
            {why.items.slice(0, 2).map((it) => (
              <WhyCard it={it} key={it.h3} />
            ))}
          </div>

          <div className="rt-why__visual">
            <span className="rt-why__dots" aria-hidden="true" />
            <span className="rt-why__outline" aria-hidden="true" />
            <figure className="rt-gl-photo rt-why__photo">
              <Photo
                n={7}
                alt="Group yoga practice by the river in Rishikesh"
                sizes="(max-width: 991px) 100vw, 440px"
              />
              <span className="rt-gl-shine" aria-hidden="true" />
            </figure>
          </div>

          <div className="rt-why__col rt-why__col--r">
            {why.items.slice(2).map((it) => (
              <WhyCard it={it} key={it.h3} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================
   4b. INCLUSION AND EXCLUSION   (white background)
   Two cards side by side. Inclusion (cool, teal) is wider and lists in two
   columns. Exclusion (warm, orange) is narrower. Lines are in retreat-content.js
========================================================== */
export function RetreatInclusionSection() {
  // the orange italic part of the h2 (after the colon), as on the course pages
  const parts = inclusion.h2.match(/^(.*?:\s)(.*)$/);

  return (
    <section
      className="rt-section rt-section--white rt-in"
      id="inclusion-and-exclusion"
      aria-labelledby="inclusion-and-exclusion-title"
    >
      <div className="container">
        <header className="cs-about-header">
          <h2 id="inclusion-and-exclusion-title">
            {parts ? (
              <>
                {parts[1]}
                <span>{parts[2]}</span>
              </>
            ) : (
              inclusion.h2
            )}
          </h2>
        </header>

        <div className="rt-in-grid rt-reveal">
          <article className="rt-in-card rt-in-card--in">
            <header className="rt-in-card__head">
              <span className="cs-panel__icon" aria-hidden="true">
                <PiSealCheckDuotone />
              </span>
              <h3>{inclusion.included.h3}</h3>
            </header>
            <ul className="rt-in-card__list rt-in-card__list--cols">
              {inclusion.included.items.map((t) => (
                <li key={t}>
                  <span className="rt-in-card__mark" aria-hidden="true">
                    <PiCheckBold />
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rt-in-card rt-in-card--out">
            <header className="rt-in-card__head">
              <span className="cs-panel__icon" aria-hidden="true">
                <PiProhibitDuotone />
              </span>
              <h3>{inclusion.excluded.h3}</h3>
            </header>
            <ul className="rt-in-card__list">
              {inclusion.excluded.items.map((t) => (
                <li key={t}>
                  <span className="rt-in-card__mark" aria-hidden="true">
                    <PiXBold />
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================
   5. BUTTON BAND   (tall photo, heading, short text, four facts, two buttons)
   Text is in retreat-content.js (band). Buttons are the two from the docx.
========================================================== */
/* Props:
   data     - { eyebrow?, title, accent, text, chips?, textBelow? } like "band"
   image    - photo number (gallary-yoga-retreat-n.webp)
   position - where the photo is focused
   textBelow puts the text under the buttons (the 5 days content does that). */
export function RetreatButtonBand({
  data = band,
  image = 9,
  position = "center 60%",
}) {
  const chips = data.chips || [];
  const text = data.text ? (
    <p className="rt-band__text">{data.text}</p>
  ) : null;

  return (
    <section
      className={`rt-band${data.title ? "" : " rt-band--bare"}`}
      aria-labelledby={data.title ? "rt-band-title" : undefined}
      aria-label={data.title ? undefined : data.label}
    >
      <Image
        src={photo(image)}
        alt=""
        fill
        sizes="100vw"
        className="rt-band__photo"
        style={{ objectFit: "cover", objectPosition: position }}
      />
      <div className="rt-band__shade" aria-hidden="true" />
      <span className="rt-band__ring rt-band__ring--one" aria-hidden="true" />
      <span className="rt-band__ring rt-band__ring--two" aria-hidden="true" />
      <span className="rt-band__dots" aria-hidden="true" />

      <div className="container rt-band__inner">
        <div className="rt-band__content">
          {data.eyebrow && (
            <span className="rt-band__eyebrow">
              <PiFlowerLotusDuotone aria-hidden="true" />
              {data.eyebrow}
            </span>
          )}

          {data.title && (
            <h2 id="rt-band-title">
              {data.title} <em>{data.accent}</em>
            </h2>
          )}

          {!data.textBelow && text}

          {chips.length > 0 && (
            <ul className="rt-band__chips">
              {chips.map((c) => (
                <li key={c.text}>
                  <Icon name={c.icon} />
                  <span>{c.text}</span>
                </li>
              ))}
            </ul>
          )}

          {data.buttons ? (
            /* three buttons: Reserve (orange), Apply Now and WhatsApp (white) */
            <div className="rt-band__actions">
              <a href={APPLY_HREF} className="btn-vt">
                {data.buttons[0]}
              </a>
              <a href={APPLY_HREF} className="btn-vt btn-vt--light">
                {data.buttons[1]}
              </a>
              <a
                href={WHATSAPP_HREF}
                className="btn-vt btn-vt--light"
                target="_blank"
                rel="noopener noreferrer"
              >
                <PiWhatsappLogoDuotone aria-hidden="true" />
                &nbsp;{data.buttons[2]}
              </a>
            </div>
          ) : (
            <div className="rt-band__actions">
              <a href={APPLY_HREF} className="btn-vt">
                Apply Now
              </a>
              <a
                href={WHATSAPP_HREF}
                className="btn-vt btn-vt--light"
                target="_blank"
                rel="noopener noreferrer"
              >
                <PiWhatsappLogoDuotone aria-hidden="true" />
                &nbsp;WhatsApp Us
              </a>
            </div>
          )}

          {data.textBelow && text}
        </div>
      </div>
    </section>
  );
}

/* ==========================================================
   6. EXPLORE OTHER RETREATS   (white background)
   h3 section title, h4 line, text, then four cards in a row. Each card has a
   photo, a day badge, the retreat name (h4), Read More and Book Now.
   Names, links and photos are in retreat-content.js (other.items).
========================================================== */
/* Props: data - { h3, titleTag?, h4, text, items } like "other" in
   retreat-content.js. "titleTag" is the heading level of the title
   ("h3" on the 3 days page, "h2" on the 5 days page). */
export function RetreatOtherSection({ data = other, tone = "white" }) {
  // the orange italic part of the title, as on the course pages
  const parts = data.h3.match(/^(Explore Our )(.*)$/);
  const Title = data.titleTag || "h3";
  const SubTag = data.subTag || "h4";

  return (
    <section
      className={`rt-section rt-section--${tone} rt-ot`}
      id="other-retreats"
      aria-labelledby="other-retreats-title"
    >
      <div className="container">
        <header className="cs-about-header">
          <Title id="other-retreats-title" className="rt-ot__title">
            {parts ? (
              <>
                {parts[1]}
                <span>{parts[2]}</span>
              </>
            ) : (
              data.h3
            )}
          </Title>
          <SubTag className="rt-ot__sub">{data.h4}</SubTag>
          {data.text && <p className="cs-about-intro">{data.text}</p>}
        </header>

        <OtherCards items={data.items} />

        {/* second group (7 days page): teacher training, three cards */}
        {data.second && (
          <>
            <header className="cs-about-header rt-ot__group">
              <h3 className="rt-ot__sub">{data.second.h3}</h3>
              {data.second.text && (
                <p className="cs-about-intro">{data.second.text}</p>
              )}
            </header>
            <OtherCards items={data.second.items} three />
          </>
        )}
      </div>
    </section>
  );
}

/* A row of retreat / course cards: photo, badge (n + unit), name (h4),
   Read More and Book Now. "three" is the layout for a group of three. */
function OtherCards({ items, three = false }) {
  return (
    <div
      className={`rt-ot-grid${three ? " rt-ot-grid--three" : ""} rt-ot-grid--n${items.length} rt-reveal`}
    >
      {items.map((it) => (
        <article className="rt-ot-card" key={it.h4}>
          <div className="rt-ot-card__media">
            <figure className="rt-ot-card__photo">
              <Image
                src={it.image}
                alt={it.alt}
                fill
                sizes="(max-width: 575px) 100vw, (max-width: 1199px) 50vw, 280px"
                style={{ objectFit: "cover", objectPosition: "center 30%" }}
              />
              <span className="rt-gl-shine" aria-hidden="true" />
            </figure>
            <span className="rt-ot-card__badge" aria-hidden="true">
              <strong>{it.n}</strong>
              <small>{it.unit || "Days"}</small>
            </span>
          </div>

          <div className="rt-ot-card__body">
            <h4>{it.h4}</h4>
            <div className="rt-ot-card__actions">
              <a href={it.href} className="btn-vt btn-vt--outline">
                Read More
              </a>
              <a href={`${it.href}#ce-enquiry-form`} className="btn-vt">
                Book Now
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

/* ==========================================================
   7. WHAT YOU PRACTICE   (5 days page, white background)
   h2 + text, then five outlined cards (h3 each), then the group heading
   (h3) with three cards (h4 each). Same card designs as "What We Offer".
   Props: data - the "practice" object in retreat5-content.js
========================================================== */

/* One experience card: coloured top with rings and dots, round icon badge,
   centred title and text. "Tag" is the heading level the content gives. */
function ExpCard({ icon, title, text, Tag = "h4" }) {
  return (
    <article className="rt-of-exp">
      <div className="rt-of-exp__band" aria-hidden="true">
        <span className="rt-of-exp__deco" />
      </div>
      <span className="rt-of-exp__medal" aria-hidden="true">
        <Icon name={icon} />
      </span>
      <div className="rt-of-exp__body">
        <Tag>{title}</Tag>
        <p>{text}</p>
      </div>
    </article>
  );
}

/* Props: data - { h2, text?, items, fundamentals? }
   tone - "white" (default) or "grad" (section background) */
export function RetreatPracticeSection({ data, tone = "white" }) {
  // the orange italic part of the h2 (after the colon), as on the course pages
  const parts = data.h2.match(/^(.*?:\s)(.*)$/);

  return (
    <section
      className={`rt-section rt-section--${tone} rt-of`}
      id="what-you-practice"
      aria-labelledby="what-you-practice-title"
    >
      <div className="container">
        <header className="cs-about-header">
          <h2 id="what-you-practice-title">
            {parts ? (
              <>
                {parts[1]}
                <span>{parts[2]}</span>
              </>
            ) : (
              data.h2
            )}
          </h2>
          {data.text && <p className="cs-about-intro">{data.text}</p>}
        </header>

        {/* five practices: three on the first row, two wider on the second */}
        <div className="rt-of-block rt-reveal">
          <div
            className={`rt-of-practices ${
              data.items.length === 6
                ? "rt-of-practices--six"
                : "rt-of-practices--five"
            }`}
          >
            {data.items.map((it) => (
              <article className="rt-of-practice" key={it.h3}>
                <div className="rt-of-practice__in">
                  <span className="cs-panel__icon" aria-hidden="true">
                    <Icon name={it.icon} />
                  </span>
                  <h3>{it.h3}</h3>
                  <p>{it.text}</p>
                  <span className="rt-of-practice__mark" aria-hidden="true">
                    <Icon name={it.icon} />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* yoga fundamentals and wellness guidance: three cards
            (only on pages whose content has them) */}
        {data.fundamentals && (
          <div className="rt-of-block rt-reveal">
            <GlHead title={data.fundamentals.h3} />
            <div className="rt-of-exps rt-of-exps--three">
              {data.fundamentals.items.map((it) => (
                <ExpCard
                  key={it.h4}
                  icon={it.icon}
                  title={it.h4}
                  text={it.text}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ==========================================================
   8. BEYOND THE MAT: RISHIKESH EXPERIENCES   (5 days page, gradient)
   h2, then "Included Experiences" (h3 + text + eight cards), then
   "Why Rishikesh Is Right for Five Days of Practice" (h3 + three cards).
   Each experience card uses the heading level the content gives (h3 or h4).
   Props: data - the "beyond" object in retreat5-content.js
========================================================== */
export function RetreatBeyondSection({ data }) {
  const parts = data.h2.match(/^(.*?:\s)(.*)$/);

  return (
    <section
      className="rt-section rt-section--grad rt-of"
      id="beyond-the-mat"
      aria-labelledby="beyond-the-mat-title"
    >
      <div className="container">
        <header className="cs-about-header">
          <h2 id="beyond-the-mat-title">
            {parts ? (
              <>
                {parts[1]}
                <span>{parts[2]}</span>
              </>
            ) : (
              data.h2
            )}
          </h2>
          {data.text && <p className="cs-about-intro">{data.text}</p>}
        </header>

        <div className="rt-of-block rt-reveal">
          <GlHead title={data.included.h3} />
          {data.included.text && <p className="rt-of-lead">{data.included.text}</p>}
          <div className="rt-bx-grid">
            {data.included.items.map((it, i) => {
              const Tag = it.tag === 3 ? "h3" : "h4";
              return (
                <article className="rt-bx" key={it.h}>
                  <div className="rt-bx__side" aria-hidden="true">
                    <span className="rt-bx__icon">
                      <Icon name={it.icon} />
                    </span>
                    <span className="rt-bx__no">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="rt-bx__body">
                    <Tag>{it.h}</Tag>
                    <p>{it.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {data.why && (
          <div className="rt-of-block rt-reveal">
            <GlHead title={data.why.h3} />
            <div className="rt-why rt-why--three">
              {data.why.items.map((it) => (
                <article className="rt-why-card" key={it.h4}>
                  <span className="rt-why-card__medal" aria-hidden="true">
                    <Icon name={it.icon} />
                  </span>
                  <h4>{it.h4}</h4>
                  <p>{it.text}</p>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ==========================================================
   9. YOUR WEEK AT A GLANCE   (7 days page, white background)
   h2, then "What a Full Week Gives You" (text panel with two paragraphs | photo),
   "What You Will Experience" (five cards: three, then two wider) and
   "Retreat or Teacher Training" (one wide panel).
   Props: data - the "week" object in retreat7-content.js
          photo - photo number for the text panel
========================================================== */
export function RetreatWeekSection({ data, photo: photoN = 3, inColumn = false }) {
  // the orange italic part of the h2 (after the colon), as on the course pages
  const parts = data.h2.match(/^(.*?:\s)(.*)$/);

  return (
    <section
      id="week-at-a-glance"
      className={`cs-section cs-about-section rt-gl${inColumn ? " rt-gl--col" : ""}`}
      aria-labelledby="week-at-a-glance-title"
    >
      <div className={inColumn ? undefined : "container"}>
        <header className="cs-about-header">
          <h2 id="week-at-a-glance-title">
            {parts ? (
              <>
                {parts[1]}
                <span>{parts[2]}</span>
              </>
            ) : (
              data.h2
            )}
          </h2>
        </header>

        {/* What a full week gives you: text panel | photo */}
        <div className="rt-gl-row rt-gl-row--what cs-reveal">
          <article className="rt-gl-panel">
            <GlHead title={data.what.h3} />
            {data.what.texts.map((t) => (
              <p key={t.slice(0, 24)}>{t}</p>
            ))}
          </article>
          <figure className="rt-gl-photo">
            <Photo
              n={photoN}
              alt="Yoga practice by the Ganga during the 7 days yoga retreat in Rishikesh"
              sizes="(max-width: 991px) 100vw, 540px"
            />
            <span className="rt-gl-shine" aria-hidden="true" />
          </figure>
        </div>

        {/* What you will experience: five cards */}
        <div className="rt-gl-block cs-reveal">
          <GlHead title={data.learn.h3} />
          <div className="rt-gl-cards rt-gl-cards--5">
            {data.learn.items.map((it) => (
              <article className="rt-gl-card" key={it.h4}>
                <span className="cs-panel__icon cs-panel__icon--sm" aria-hidden="true">
                  <Icon name={it.icon} />
                </span>
                <h4>{it.h4}</h4>
                <p>{it.text}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Retreat or teacher training: one wide panel */}
        <div className="rt-gl-block cs-reveal">
          <article className="rt-gl-panel rt-gl-panel--wide">
            <GlHead title={data.choice.h3} />
            <p>{data.choice.text}</p>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================
   10. IS THIS WEEK RIGHT FOR YOU?   (7 days page, gradient background)
   h2 + text, then "Beginners Are Welcome" (photo | four cards) and
   "Who Benefits Most from Seven Days" (three cards).
   Props: data - the "beginners" object in retreat7-content.js
          photo - photo number beside the four cards
========================================================== */
export function RetreatBeginnersSection({ data, photo: photoN = 8 }) {
  const parts = data.h2.match(/^(.*?:\s)(.*)$/);

  return (
    <section
      id="beginners-welcome"
      className="cs-section cs-about-section rt-gl rt-gl--grad"
      aria-labelledby="beginners-welcome-title"
    >
      <div className="container">
        <header className="cs-about-header">
          <h2 id="beginners-welcome-title">
            {parts ? (
              <>
                {parts[1]}
                <span>{parts[2]}</span>
              </>
            ) : (
              data.h2
            )}
          </h2>
          <p className="cs-about-intro">{data.text}</p>
        </header>

        {/* Beginners are welcome: photo | four cards */}
        <div className="rt-gl-block rt-gl-block--first cs-reveal">
          <GlHead title={data.welcome.h3} />
          <div className="rt-gl-row rt-gl-row--who">
            <figure className="rt-gl-photo rt-gl-photo--alt">
              <Photo
                n={photoN}
                alt="Namaste pose during the yoga retreat for beginners in Rishikesh"
                sizes="(max-width: 991px) 100vw, 380px"
              />
              <span className="rt-gl-shine" aria-hidden="true" />
            </figure>
            <div className="rt-gl-cards rt-gl-cards--2">
              {data.welcome.items.map((it) => (
                <article className="rt-gl-card rt-gl-card--who" key={it.h4}>
                  <div className="rt-gl-card__top">
                    <span className="rt-gl-round" aria-hidden="true">
                      <Icon name={it.icon} />
                    </span>
                    <h4>{it.h4}</h4>
                  </div>
                  <p>{it.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Who benefits most: three cards */}
        <div className="rt-gl-block cs-reveal">
          <GlHead title={data.benefits.h3} />
          <div className="rt-gl-cards rt-gl-cards--3">
            {data.benefits.items.map((it) => (
              <article className="rt-gl-card" key={it.h4}>
                <span className="cs-panel__icon cs-panel__icon--sm" aria-hidden="true">
                  <Icon name={it.icon} />
                </span>
                <h4>{it.h4}</h4>
                <p>{it.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================
   11. WHY CHOOSE US FOR YOUR WEEK   (7 days page, white background)
   h2, then five cards with a round badge (three, then card | photo | card),
   then "What the Research Says" (h3) with three cards.
   Props: data - the "why7" object in retreat7-content.js
          photo - photo number in the middle of the second row
========================================================== */
export function RetreatWeekWhySection({ data, photo: photoN = 7, tone = "white" }) {
  // the orange italic end of the h2 ("accent"), when the h2 ends with it
  const accent = data.accent && data.h2.endsWith(data.accent) ? data.accent : null;

  return (
    <section
      className={`rt-section rt-section--${tone} rt-wy rt-gl`}
      id="why-choose-us"
      aria-labelledby="why-choose-us-title"
    >
      <div className="container">
        <header className="cs-about-header">
          <h2 id="why-choose-us-title">
            {accent ? (
              <>
                {data.h2.slice(0, data.h2.length - accent.length)}
                <span>{accent}</span>
              </>
            ) : (
              data.h2
            )}
          </h2>
          {data.text && <p className="cs-about-intro">{data.text}</p>}
        </header>

        <div className="rt-why rt-why--week rt-reveal">
          {data.items.slice(0, 3).map((it, i) => (
            <WhyCard it={it} cool={i === 1} key={it.h3} />
          ))}

          <WhyCard it={data.items[3]} cool />

          <div className="rt-why__visual">
            <span className="rt-why__dots" aria-hidden="true" />
            <span className="rt-why__outline" aria-hidden="true" />
            <figure className="rt-gl-photo rt-why__photo">
              <Photo
                n={photoN}
                alt="Group yoga practice by the river in Rishikesh"
                sizes="(max-width: 991px) 100vw, 440px"
              />
              <span className="rt-gl-shine" aria-hidden="true" />
            </figure>
          </div>

          <WhyCard it={data.items[4]} cool />
        </div>

        {/* what the research says: three cards (only on pages whose content has it) */}
        {data.research && (
          <div className="rt-gl-block rt-reveal">
            <GlHead title={data.research.h3} />
            <div className="rt-gl-cards rt-gl-cards--3">
              {data.research.items.map((it) => (
                <article className="rt-gl-card" key={it.h4}>
                  <span className="cs-panel__icon cs-panel__icon--sm" aria-hidden="true">
                    <Icon name={it.icon} />
                  </span>
                  <h4>{it.h4}</h4>
                  <p>{it.text}</p>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
