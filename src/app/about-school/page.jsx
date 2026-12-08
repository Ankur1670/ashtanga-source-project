import Image from "next/image";
import Link from "next/link";
import PageBreadcrumb from "@/components/PageBreadcrumb/PageBreadcrumb";
import AboutPageTTC from "@/components/AboutPage/AboutPageTTC";
import AboutPageFAQ from "@/components/AboutPage/AboutPageFAQ";
import {
  buildPageMetadata,
  buildBreadcrumbSchema,
  JsonLd,
} from "@/lib/seo-helpers";
import "./about-school.scss";

export const metadata = buildPageMetadata({
  title: "About Our Yoga School in Rishikesh",
  description:
    "Discover Ashtanga Yoga In Rishikesh — a Yoga Alliance certified school near Ram Jhula teaching traditional yoga, meditation & philosophy since 2017.",
  path: "/about-school/",
  image: "/images/about-banner.webp",
});

const schoolPhotos = [
  {
    src: "/images/about-us-page-1.webp",
    alt: "Students practicing yoga at Ashtanga Yoga School in Rishikesh",
    label: "TRADITIONAL PRACTICE",
  },
  {
    src: "/images/about-us-page-2.webp",
    alt: "Group yoga session in Rishikesh",
    label: "SACRED COMMUNITY",
  },
  {
    src: "/images/about-us-page-3.webp",
    alt: "Yoga Alliance certified training in Rishikesh",
    label: "CERTIFIED LINEAGE",
  },
];

const whyChooseCards = [
  {
    title: "Authentic Lineage",
    text: "Rooted in classical Ashtanga Vinyasa, Hatha Yoga, and Vedic wisdom taught by experienced Indian yoga gurus.",
  },
  {
    title: "Yoga Alliance Certified",
    text: "Our 100, 200, and 300 hour teacher training courses meet international Yoga Alliance standards.",
  },
  {
    title: "Small Personal Batches",
    text: "Focused group sizes ensure individual alignment feedback, posture adjustments, and personal mentorship.",
  },
  {
    title: "Peaceful Ganga Location",
    text: "Located in Jonk village near Ram Jhula, Swargashram — steps away from the sacred river Ganga and Himalayan hills.",
  },
  {
    title: "Sattvic Meals & Stay",
    text: "Clean rooms with Wi-Fi and freshly cooked vegetarian sattvic meals three times a day.",
  },
  {
    title: "Holistic Curriculum",
    text: "Along with asanas, study pranayama, meditation, anatomy, yogic philosophy, Ayurveda, and sound healing.",
  },
];

export default function AboutSchoolPage() {
  return (
    <div className="about-school-page">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "About School", path: "/about-school/" },
        ])}
      />
      <PageBreadcrumb
        title="About School"
        image="/images/about-banner.webp"
        breadcrumbs={[{ label: "About School" }]}
      />

      <section className="about-school-section">
        <div className="container about-school-container">
          <header className="about-school-header">
            <span className="about-school-kicker">
              ABOUT ASHTANGA YOGA IN RISHIKESH
            </span>
            <h2>
              Our Spiritual Home{" "}
              <span className="about-school-title-highlight">
                by the Sacred Ganga
              </span>
            </h2>
            <div className="about-school-heading-bottom">
              <p>
                Teaching traditional yoga, mindfulness, and yogic living in
                Rishikesh since 2017.
              </p>
            </div>
          </header>

          <div className="about-school-introduction">
            <div className="about-school-intro-top">
              <span className="about-school-intro-index">
                ESTABLISHED 2017 · RISHIKESH, INDIA
              </span>
            </div>

            <div className="about-school-intro-grid">
              <div className="about-school-intro-primary">
                <span className="about-school-dropcap">W</span>
                <p>
                  elcome to Ashtanga Yoga In Rishikesh, a Yoga Alliance certified
                  school nestled in the peaceful foothills of the Himalayas at
                  Jonk, Ram Jhula, Swargashram. We welcome students from around
                  the world who wish to deepen their practice or become
                  confident, certified yoga teachers.
                </p>
              </div>

              <div className="about-school-intro-secondary">
                <p>
                  Our courses blend classical Ashtanga Vinyasa and Hatha yoga
                  with pranayama, meditation, yogic philosophy, anatomy,
                  Ayurveda, and sound healing — guided by teachers dedicated to
                  honest, personal instruction.
                </p>
              </div>
            </div>

            <div className="about-school-intro-footer">
              <span className="about-school-footer-rule" aria-hidden="true" />
              <p>
                <strong>Our Mission:</strong> Share traditional yoga in a calm,
                supportive space where every student grows with clarity.
              </p>
              <Link
                href="/contact-us"
                className="about-school-footer-symbol"
                aria-label="Contact our yoga school"
              >
                &#8599;
              </Link>
            </div>
          </div>

          <div className="about-school-gallery">
            {schoolPhotos.map((photo, idx) => (
              <figure className="about-school-gallery-card" key={photo.src}>
                <div className="about-school-gallery-image">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="about-school-gallery-img"
                  />
                  <span className="about-school-gallery-index">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <figcaption className="about-school-gallery-caption">
                  <span className="about-school-gallery-caption-label">
                    {photo.label}
                  </span>
                  <span className="about-school-gallery-caption-line" />
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="what-we-teach-section">
        <span
          className="teach-background-glow teach-background-glow-one"
          aria-hidden="true"
        />
        <span
          className="teach-background-glow teach-background-glow-two"
          aria-hidden="true"
        />

        <div className="container what-we-teach-container">
          <header className="what-we-teach-heading">
            <span className="what-we-teach-eyebrow">
              <span className="teach-heading-line" />
              TRADITIONAL CURRICULUM
              <span className="teach-heading-line" />
            </span>
            <h2>
              What We <span>Teach</span>
            </h2>
          </header>

          <div className="row align-items-center g-4 what-we-teach-row">
            <div className="col-lg-5 what-we-teach-visual">
              <div className="what-we-teach-image-frame">
                <Image
                  src="/images/about-new-1.webp"
                  alt="What we teach at Ashtanga Yoga in Rishikesh"
                  width={520}
                  height={620}
                  className="what-we-teach-image"
                />
                <span className="what-we-teach-image-shade" aria-hidden="true" />
                <span className="what-we-teach-image-index">01</span>
                <div className="what-we-teach-image-caption">
                  <span className="teach-caption-line" />
                  <span>ASHTANGA · HATHA · PRANAYAMA</span>
                </div>
              </div>
            </div>

            <div className="col-lg-7 what-we-teach-content">
              <div className="what-we-teach-experience">
                <span className="teach-experience-symbol">16+</span>
                <div>
                  <strong>Years of Yogic Teaching Experience</strong>
                  <p>Guided by traditional Rishikesh masters since 2010.</p>
                </div>
              </div>

              <p className="teach-paragraph teach-paragraph-intro">
                Even though Ashtanga is part of our name, our school teaches
                complete yogic science suited to both beginners and advanced
                practitioners.
              </p>

              <p className="teach-paragraph">
                Every teacher training and retreat weaves together physical
                alignment, breath awareness, stillness of mind, and yogic
                lifestyle practices.
              </p>

              <ul className="teach-practice-list">
                <li>Ashtanga Vinyasa &amp; Traditional Hatha Yoga</li>
                <li>Pranayama, Shatkarma &amp; Guided Meditation</li>
                <li>Yoga Philosophy, Anatomy &amp; Teaching Methodology</li>
                <li>Sound Healing &amp; Ayurveda Foundations</li>
              </ul>

              <div className="teach-closing">
                <span className="teach-closing-mark" aria-hidden="true" />
                <p className="teach-paragraph-final">
                  Step onto the mat in Rishikesh and carry authentic yogic
                  confidence back into your daily life and teaching.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="why-choose-section">
        <div className="container">
          <header className="why-choose-header">
            <span className="why-choose-eyebrow">WHY STUDY WITH US</span>
            <h2 className="why-choose-title">
              Why Choose Ashtanga Yoga In Rishikesh
            </h2>
            <p className="why-choose-description">
              A sincere, disciplined, and welcoming yoga ashram environment by
              the foothills of the Himalayas.
            </p>
          </header>

          <div className="row g-4">
            {whyChooseCards.map((card, i) => (
              <div className="col-12 col-md-6 col-lg-4" key={card.title}>
                <article className="why-choose-card">
                  <div className="why-choose-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M9 12l2 2 4-4" />
                    </svg>
                  </div>
                  <h3>
                    {String(i + 1).padStart(2, "0")}. {card.title}
                  </h3>
                  <p>{card.text}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AboutPageTTC />
      <AboutPageFAQ />
    </div>
  );
}
