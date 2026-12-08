import Image from "next/image";
import {
  PiFlowerLotusDuotone,
  PiWavesDuotone,
  PiWindDuotone,
  PiFlameDuotone,
  PiCompassDuotone,
  PiInfoDuotone,
} from "react-icons/pi";
import "../AyurvedaSections/Ayurveda.scss";
import "./HomeSections.scss";
import { Section, Head } from "../AyurvedaSections/AyurvedaSections";
import FoodAccommodation from "../FoodAccommodation/FoodAccommodation";
import {
  whyHome,
  stylesHome,
  instructorHome,
  lifeHome,
} from "./home-content";

/* The lotus badge + h3 used on the course pages */
function H3({ children, id }) {
  return (
    <div className="hm-h3">
      <span className="hm-h3__icon" aria-hidden="true">
        <PiFlowerLotusDuotone />
      </span>
      <h3 id={id}>{children}</h3>
    </div>
  );
}

/* ==========================================================
   1. WHY CHOOSE OUR YOGA SCHOOL IN RISHIKESH (gradient)
   Two rows. Row 1: leaf shaped photo on the left, a white card that
   overlaps the photo on the right. Row 2: a teal panel with the text on the
   left and a leaf shaped photo on the right.
========================================================== */
export function HomeWhySection() {
  const { story, styles } = whyHome;

  return (
    <Section id="why-choose-our-yoga-school" tone="grad" titleId="hm-why-title">
      <Head id="hm-why-title" h2={whyHome.h2} em={whyHome.h2Em} />
      <p className="ay-lead hm-lead">{whyHome.text}</p>

      <div className="hm-why">
        <article className="hm-story">
          <figure className="hm-story__photo">
            <Image
              src={story.image}
              alt={story.alt}
              fill
              sizes="(max-width: 991px) 100vw, 680px"
            />
          </figure>

          <div className="hm-story__card">
            <H3>{story.h3}</H3>
            {story.texts.map((text) => (
              <p key={text.slice(0, 24)}>{text}</p>
            ))}
          </div>
        </article>

        <article className="hm-every">
          <div className="hm-every__text">
            <H3>{styles.h3}</H3>
            {styles.texts.map((text) => (
              <p key={text.slice(0, 24)}>{text}</p>
            ))}
          </div>

          <figure className="hm-every__photo">
            <Image
              src={styles.image}
              alt={styles.alt}
              fill
              sizes="(max-width: 991px) 100vw, 560px"
            />
          </figure>
        </article>
      </div>
    </Section>
  );
}

/* ==========================================================
   2. DIFFERENT YOGA STYLES (gradient)
   Three cards, one third of the width each. Photo on top with a curved
   bottom edge, an icon on the curve, then the h3 and the text.
========================================================== */
const STYLE_ICONS = [PiFlameDuotone, PiWavesDuotone, PiWindDuotone];

export function HomeStylesSection() {
  return (
    <Section id="yoga-styles" tone="grad" titleId="hm-styles-title">
      <Head id="hm-styles-title" h2={stylesHome.h2} em={stylesHome.h2Em} />
      <p className="ay-lead hm-lead">{stylesHome.text}</p>

      <div className="row g-4 hm-styles">
        {stylesHome.items.map((item, i) => {
          const IconCmp = STYLE_ICONS[i] || PiFlowerLotusDuotone;
          return (
            <div className="col-12 col-md-6 col-lg-4" key={item.h3}>
              <article className="hm-style" data-alt={i % 2 === 1}>
                <div className="hm-style__photo">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 991px) 50vw, 420px"
                  />
                  <span className="hm-style__no" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <span className="hm-style__icon" aria-hidden="true">
                  <IconCmp />
                </span>

                <div className="hm-style__body">
                  <h3>{item.h3}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

/* ==========================================================
   3. HOW TO BECOME A YOGA INSTRUCTOR (white)
   A dark teal panel for "Choosing...", then the four steps as a staircase
   that rises from left to right, then the note.
========================================================== */
export function HomeInstructorSection() {
  const { choose, path } = instructorHome;

  return (
    <Section id="become-a-yoga-instructor" tone="white" titleId="hm-inst-title">
      <Head
        id="hm-inst-title"
        h2={instructorHome.h2}
        em={instructorHome.h2Em}
      />
      <p className="ay-lead hm-lead">{instructorHome.text}</p>

      <div className="hm-inst">
        <div className="hm-inst__grid">
          <article className="hm-choose">
            <span className="hm-choose__mark" aria-hidden="true">
              <PiCompassDuotone />
            </span>
            <H3>{choose.h3}</H3>
            <p>{choose.text}</p>
          </article>

          <div className="hm-path-wrap">
            <H3>{path.h3}</H3>

            <ol className="hm-steps">
              {path.steps.map((step, i) => (
                <li className="hm-step" key={step.label}>
                  <span className="hm-step__no" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div className="hm-step__card">
                    <p className="hm-step__label">{step.label}</p>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <p className="hm-note">
          <PiInfoDuotone aria-hidden="true" />
          <span>{path.note}</span>
        </p>
      </div>
    </Section>
  );
}

/* ==========================================================
   4. LIFE AT OUR YOGA SCHOOL IN RISHIKESH (gradient)
   h2 and one line, then the Food and the Accommodation parts of the
   FoodAccommodation component. Their own h2 headings are not shown.
========================================================== */
export function HomeLifeSection() {
  return (
    <Section id="life-at-our-yoga-school" tone="grad" titleId="hm-life-title">
      <Head id="hm-life-title" h2={lifeHome.h2} em={lifeHome.h2Em} />
      <p className="ay-lead">{lifeHome.text}</p>

      <FoodAccommodation embedded />
    </Section>
  );
}
