
import "./AccreditationSection.scss";

const certificates = [
  {
    id: "school",
    number: "01",
    title: "School Certificate",
    subtitle: "Ashtanga Yoga In Rishikesh",
    image: "/images/certificate1.webp",
    alt: "Ashtanga Yoga In Rishikesh school completion certificate",
    tag: "SCHOOL RECOGNITION",
  },
  {
    id: "rys200",
    number: "02",
    title: "200 Hour Certificate",
    subtitle: "Yoga Alliance RYS 200",
    image: "/images/certificate2.webp",
    alt: "Yoga Alliance 200 hour training registration certificate",
    tag: "RYS 200",
  },
  {
    id: "rys300",
    number: "03",
    title: "300 Hour Certificate",
    subtitle: "Yoga Alliance RYS 300",
    image: "/images/certificate3.webp",
    alt: "Yoga Alliance 300 hour training registration certificate",
    tag: "RYS 300",
  },
];

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function CertificateCard({ certificate }) {
  return (
    <article className="accreditation-card">
      <div className="accreditation-card-top">
        <span className="accreditation-card-number">
          {certificate.number}
        </span>

        <span className="accreditation-card-tag">
          <span className="accreditation-tag-dot" />
          {certificate.tag}
        </span>
      </div>

      <div className="accreditation-artwork">
        <div className="accreditation-artwork-inner">
          <img
            src={certificate.image}
            alt={certificate.alt}
            width="700"
            height="500"
            loading="lazy"
            decoding="async"
          />
        </div>

        <span className="accreditation-artwork-corner accreditation-artwork-corner--tl" />
        <span className="accreditation-artwork-corner accreditation-artwork-corner--br" />
      </div>

      <div className="accreditation-card-footer">
        <div className="accreditation-card-info">
          <h3>{certificate.title}</h3>
          <p>{certificate.subtitle}</p>
        </div>

        <span className="accreditation-card-arrow">
          <ArrowIcon />
        </span>
      </div>
    </article>
  );
}

export default function AccreditationSection() {
  return (
    <section
      className="accreditation-section"
      aria-labelledby="accreditation-heading"
    >
      <div className="container">
        <header className="accreditation-header">
          <span className="accreditation-eyebrow">
            <span className="accreditation-eyebrow-line" />
            Trusted &amp; Verified
            <span className="accreditation-eyebrow-line" />
          </span>

          <h2 id="accreditation-heading" className="accreditation-heading">
            Certifications &amp; <span>Accreditations</span>
          </h2>

          <p className="accreditation-description">
            Ashtanga Yoga In Rishikesh is a Yoga Alliance Registered Yoga
            School (RYS), offering internationally recognized Yoga Teacher
            Training certifications. Our courses combine traditional yogic
            wisdom with modern teaching methodologies, ensuring that every
            graduate gains the skills, confidence, and globally respected
            certification needed to teach yoga anywhere in the world.
          </p>

          <div className="accreditation-heading-ornament" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </header>

        <div className="accreditation-grid">
          {certificates.map((certificate) => (
            <CertificateCard
              key={certificate.id}
              certificate={certificate}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
