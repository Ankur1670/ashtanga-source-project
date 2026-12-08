
import "./CertificationSection.scss";
import { certifiedHome } from "../HomeSections/home-content";

export default function CertificationSection() {
  return (
    <section
      className="certification-section section-gradient"
      aria-labelledby="certification-heading"
    >
      <div className="container">
        <div className="certification-content">
          <span className="certification-eyebrow">
            Yoga Alliance USA Registered
          </span>

          <h2
            id="certification-heading"
            className="certification-heading"
          >
            <span>{certifiedHome.h2Em}</span>
            {certifiedHome.h2.slice(certifiedHome.h2Em.length)}
          </h2>

          <p className="certification-description">
            {certifiedHome.text}
          </p>

          <div className="certification-logos">
            <img
              src="/images/certification.webp"
              alt="Yoga Alliance, RYS 100, RYS 200, RYS 300, Uttarakhand and ISO 9001 certification logos"
              width="1400"
              height="220"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
