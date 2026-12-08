import Link from "next/link";
import "./CoursesSection.scss";
import CoursesSlider from "./CoursesSlider";
import { courseGroups } from "../HomeSections/home-content";

/* Three groups of the same cards: teacher trainings, short courses, retreats.
   The text is in ../HomeSections/home-content.js (courseGroups). */

function CourseIcon({ name, size = 22 }) {
  const commonProps = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    focusable: false,
  };

  const paths = {
    level: (
      <>
        <path d="M4 19V13" />
        <path d="M9 19V9" />
        <path d="M14 19V5" />
        <path d="M19 19V2.5" />
      </>
    ),
    duration: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.5 2" />
      </>
    ),
    price: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M14.5 8.5c-.7-.8-1.5-1.1-2.6-1.1-1.4 0-2.4.8-2.4 1.9 0 3 5.1 1.2 5.1 4.3 0 1.3-1.1 2.2-2.7 2.2-1.2 0-2.2-.4-3-1.3" />
        <path d="M12 5.8v12.4" />
      </>
    ),
    check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
    arrow: (
      <>
        <path d="M7 17 17 7" />
        <path d="M7 7h10v10" />
      </>
    ),
  };

  return <svg {...commonProps}>{paths[name]}</svg>;
}

function CourseCard({ course }) {
  const isTraining = course.type === "training";
  const hasLevel = Boolean(course.level);

  return (
    <article className={`course-card course-card--${course.type}`}>
      <div className="course-card-image">
        <img
          src={course.image}
          alt={course.alt}
          loading="lazy"
          decoding="async"
          width="600"
          height="420"
        />

        <span className="course-card-image-overlay" aria-hidden="true" />

        <h4 className="course-card-title">{course.title}</h4>

        {isTraining && (
          <span className="course-card-badge">YOGA TTC</span>
        )}
      </div>

      <div className="course-card-body">
        <div className="course-card-meta">
          {hasLevel && (
            <div className="course-card-meta-item">
              <span className="course-card-meta-icon">
                <CourseIcon name="level" size={20} />
              </span>

              <div>
                <span className="course-card-meta-label">LEVEL</span>
                <strong>{course.level}</strong>
              </div>
            </div>
          )}

          <div className="course-card-meta-item">
            <span className="course-card-meta-icon">
              <CourseIcon name="duration" size={20} />
            </span>

            <div>
              <span className="course-card-meta-label">DURATION</span>
              <strong>{course.duration}</strong>
            </div>
          </div>
        </div>

        <ul className="course-card-points">
          {course.points.map((point) => (
            <li key={point}>
              <span className="course-card-point-icon" aria-hidden="true">
                <CourseIcon name="check" size={13} />
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="course-card-price">
          <span className="course-card-price-icon">
            <CourseIcon name="price" size={19} />
          </span>

          <span className="course-card-price-text">
            {course.prices.map((price, i) => {
              const [amount, ...rest] = price.split(" ");
              const last = i === course.prices.length - 1;
              return (
                <span className="course-card-price-line" key={price}>
                  {i === 0 && "Price from: "}
                  <strong>{amount}</strong>
                  {rest.length > 0 && ` ${rest.join(" ")}`}
                  {!last && ","}
                </span>
              );
            })}
          </span>
        </div>

        <Link
          className="course-card-cta"
          href={course.href}
          aria-label={`Explore ${course.short}`}
        >
          <span>Explore {course.short}</span>
          <span className="course-card-cta-icon">
            <CourseIcon name="arrow" size={19} />
          </span>
        </Link>
      </div>
    </article>
  );
}

function CoursesGroup({ group }) {
  const titleId = `courses-heading-${group.id}`;
  const tail = group.h2.endsWith(group.h2Em) ? group.h2Em : null;
  const head = tail ? group.h2.slice(0, group.h2.length - tail.length) : group.h2;

  return (
    <section
      id={`courses-${group.id}`}
      className={`courses-section courses-section--${group.tone}`}
      aria-labelledby={titleId}
    >
      <div className="container">
        <header className="courses-section-header">
          <h2 id={titleId} className="courses-section-title">
            {head}
            {tail && <span>{tail}</span>}
          </h2>

          <p className="courses-section-text">{group.text}</p>
        </header>

        <div className="courses-sub">
          <h3 className="courses-sub-title">{group.h3}</h3>
          <p>{group.h3Text}</p>
        </div>

        {group.id === "retreats" ? (
          <CoursesSlider label={group.h3}>
            {group.cards.map((course) => (
              <CourseCard course={course} key={course.id} />
            ))}
          </CoursesSlider>
        ) : (
          <div
            className={`row g-3 g-lg-4 courses-row courses-row--${group.cards.length}`}
          >
            {group.cards.map((course) => (
              <div
                className={
                  group.id === "short-courses"
                    ? "col-12 col-xl-6"
                    : "col-12 col-md-6 col-lg-4"
                }
                key={course.id}
              >
                <CourseCard course={course} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default function CoursesSection() {
  return (
    <>
      {courseGroups.map((group) => (
        <CoursesGroup group={group} key={group.id} />
      ))}
    </>
  );
}
