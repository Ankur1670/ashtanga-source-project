import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import "./TransformationCTA.scss";

export default function TransformationCTA() {
  return (
    <section className="transformation-cta">
      <div
        className="transformation-cta__background"
        aria-hidden="true"
      />

      <div className="transformation-cta__orb transformation-cta__orb--one" />
      <div className="transformation-cta__orb transformation-cta__orb--two" />

      <div className="container transformation-cta__container">
        <div className="transformation-cta__card">
          <div
            className="transformation-cta__decoration"
            aria-hidden="true"
          >
            <span className="transformation-cta__decoration-ring" />
            <span className="transformation-cta__decoration-dot" />
          </div>

          <div className="transformation-cta__content">
            <div className="transformation-cta__eyebrow">
              <Sparkles size={15} aria-hidden="true" />
              <span>Begin Your Transformation</span>
            </div>

            <h2 className="transformation-cta__title">
              Start Your Journey in{" "}
              <span>Rishikesh</span> Today!
            </h2>

            <p className="transformation-cta__description">
              Join our 100 Hour, 200 Hour, or 300 Hour Yoga Teacher
              Training in Rishikesh and build a real foundation in
              traditional yoga — asana, pranayama, meditation, and
              the philosophy behind them. Guided by experienced
              teachers on the banks of the Ganga, you'll deepen your
              own practice while gaining the skills and certification
              to teach with confidence anywhere in the world.
            </p>

            <div className="transformation-cta__actions">
              <Link
                href="/contact-us"
                className="transformation-cta__button transformation-cta__button--primary"
              >
                <span className="transformation-cta__button-icon">
                  <ArrowRight size={20} />
                </span>

                <span>Register Now</span>
              </Link>

              <Link
                href="/100-hour-yoga-teacher-training-in-rishikesh"
                className="transformation-cta__button transformation-cta__button--secondary"
              >
                <span>Explore Courses</span>
                <ArrowRight
                  className="transformation-cta__secondary-arrow"
                  size={17}
                />
              </Link>
            </div>
          </div>

          <div
            className="transformation-cta__bottom-label"
            aria-hidden="true"
          >
            <span>TRADITION</span>
            <span className="transformation-cta__bottom-divider" />
            <span>TRANSFORMATION</span>
          </div>
        </div>
      </div>
    </section>
  );
}
