
import "./WelcomeSection.module.scss";
import Link from "next/link";

export default function WelcomeSection() {
  return (
    <section
      className="welcome-section section-gradient"
      aria-labelledby="welcome-heading"
    >
      <div className="container">
        <div className="welcome-content">
          <h2 id="welcome-heading" className="welcome-heading">
            Welcome to{" "}
            <span>Ashtanga Yoga School</span> Your Spiritual Home in
            Rishikesh
          </h2>

          <div className="welcome-description">
            <p>
              Welcome to{" "}
              <Link href="/about-school">Ashtanga Yoga School in Rishikesh</Link>,
              a school that embodies the meeting of old and new teaching
              methodology. Our yoga school is not just a training center
              but a spiritual sanctuary set against the tranquil Himalayan
              foothills. If you are a newbie enthusiast aiming at finding
              inner peace or an advanced practitioner aspiring to make
              your practice much better, we have the best atmosphere to
              grow in all dimensions.
            </p>

            <p>
              As a{" "}
              <strong>Yoga Alliance certified school</strong>, we provide
              a globally recognized curriculum taught by experienced
              gurus who have dedicated their lives to yogic sciences.
              Our serene ashram environment, sattvic cuisine, and carefully
              designed courses give your yoga experience an immersive and
              transformative feel.
            </p>

            <p>
              Along with yoga education, we also offer{" "}
              <a href="/sound-healing">
                Sound Healing Rishikesh
              </a>{" "}
              sessions that help students relax deeply, improve
              mindfulness, and experience complete physical and mental
              balance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
