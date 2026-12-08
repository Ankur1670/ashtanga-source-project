
import "./WhyChooseUs.scss";

const featuresLeft = [
  {
    id: "traditional",
    icon: "lotus",
    title: "Traditional Indian",
    accent: "Gurukul Learning",
    description:
      "Learn authentic yoga practices from experienced teachers in a traditional yogic environment.",
  },
  {
    id: "philosophy",
    icon: "practice",
    title: "Yogic Philosophy &",
    accent: "Practical Teaching",
    description:
      "Build mental clarity, discipline, confidence, and deeper understanding of yoga.",
  },
  {
    id: "ashram",
    icon: "meditation",
    title: "Clean Ashram Stay",
    accent: "with Sattvic Food",
    description:
      "Experience healthy living with peaceful accommodation and nourishing meals.",
  },
];

const featuresRight = [
  {
    id: "personal",
    icon: "personal",
    title: "Small Batches for",
    accent: "Personal Attention",
    description:
      "Interactive classes designed to support every student personally and carefully.",
  },
  {
    id: "recognition",
    icon: "award",
    title: "International Recognition",
    accent: "(Yoga Alliance USA)",
    description:
      "Globally certified yoga training programs suitable for all experience levels.",
  },
  {
    id: "retreat",
    icon: "meditation",
    title: "Flexible Scheduling",
    accent: "& Retreat Options",
    description: (
      <>
        Choose classes, <strong>3 Days Yoga Retreat in Rishikesh</strong>,
        and longer retreat programmes that perfectly fit your lifestyle
        and personal wellness goals.
      </>
    ),
  },
];

function FeatureIcon({ name }) {
  const common = {
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (name) {
    case "lotus":
      return (
        <svg {...common}>
          <path d="M24 36c-9 0-15-5-17-13 7 0 12 3 17 13Z" />
          <path d="M24 36c9 0 15-5 17-13-7 0-12 3-17 13Z" />
          <path d="M24 36c-7-8-7-17 0-25 7 8 7 17 0 25Z" />
          <path d="M12 38h24" />
          <path d="M16 42h16" />
        </svg>
      );

    case "practice":
      return (
        <svg {...common}>
          <circle cx="29" cy="8" r="3.5" />
          <path d="M26 14 20 21l-9 3" />
          <path d="m26 14 8 5 6-4" />
          <path d="m20 21 7 6-3 8" />
          <path d="m27 27 8 5 5 0" />
          <path d="m24 35-9 5" />
          <path d="M8 42h32" />
          <path d="m35 11 4-4 3 3-4 4" />
        </svg>
      );

    case "personal":
      return (
        <svg {...common}>
          <circle cx="24" cy="11" r="5" />
          <path d="M14 39v-5c0-6 4-10 10-10s10 4 10 10v5" />
          <path d="M9 20c-3 3-4 7-4 11" />
          <path d="M39 20c3 3 4 7 4 11" />
          <path d="M5 35v5h7" />
          <path d="M43 35v5h-7" />
          <path d="M18 40h12" />
        </svg>
      );

    case "award":
      return (
        <svg {...common}>
          <path d="M24 5 29 8l6-1 2 6 5 4-3 6 1 6-6 3-3 6-7-2-7 2-3-6-6-3 1-6-3-6 5-4 2-6 6 1Z" />
          <path d="m17 23 5 5 10-11" />
          <path d="m18 35-2 8 8-4 8 4-2-8" />
        </svg>
      );

    case "meditation":
      return (
        <svg {...common}>
          <circle cx="24" cy="10" r="4" />
          <path d="M20 16c-2 3-4 5-4 9l-5 5" />
          <path d="M28 16c2 3 4 5 4 9l5 5" />
          <path d="m17 22 7 5 7-5" />
          <path d="m19 29-8 7c-2 2 0 5 3 5h20c3 0 5-3 3-5l-8-7" />
          <path d="M17 34h14" />
          <path d="M8 44h32" />
        </svg>
      );

    default:
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="16" />
          <path d="m16 24 5 5 11-11" />
        </svg>
      );
  }
}

function FeatureCard({ feature, side, index }) {
  return (
    <article
      className={`why-feature-card why-feature-card--${side}`}
      style={{ "--feature-index": index }}
    >
      <div className="why-feature-icon">
        <FeatureIcon name={feature.icon} />
      </div>

      <div className="why-feature-copy">
        <h3>
          {feature.title}
          <span>{feature.accent}</span>
        </h3>

        <p>{feature.description}</p>
      </div>

      <span className="why-feature-index" aria-hidden="true">
        0{index + 1}
      </span>
    </article>
  );
}

export default function WhyChooseUs() {
  return (
    <section
      className="why-choose-section section-gradient"
      aria-labelledby="why-choose-heading"
    >
      <div className="container">
        <header className="why-choose-header">
          <span className="why-choose-eyebrow">Why Choose Us</span>

          <h2 id="why-choose-heading" className="why-choose-heading">
            What Makes <span>Ashtanga Yoga School</span> the Best Choice
            for Your Spiritual Journey?
          </h2>

          <p className="why-choose-intro">
            We are not just another yoga school. We are your spiritual
            family, supporting your growth mentally, physically, and
            spiritually.
          </p>
        </header>

        <div className="why-choose-layout">
          <div className="why-feature-column">
            {featuresLeft.map((feature, index) => (
              <FeatureCard
                key={feature.id}
                feature={feature}
                side="left"
                index={index}
              />
            ))}
          </div>

          <div className="why-choose-visual">
            <div className="why-visual-ring why-visual-ring--outer" />
            <div className="why-visual-ring why-visual-ring--inner" />

            <div className="why-visual-glow" />

            <div className="why-visual-image">
              <img
                src="/images/why-choose-us.webp"
                alt="Yoga practitioner demonstrating a traditional yoga posture"
                width="600"
                height="760"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="why-visual-caption">
              <span className="why-caption-mark">✳</span>
              <span>
                <strong>Practice with Purpose</strong>
                <small>Grow in body, mind &amp; spirit</small>
              </span>
            </div>
          </div>

          <div className="why-feature-column">
            {featuresRight.map((feature, index) => (
              <FeatureCard
                key={feature.id}
                feature={feature}
                side="right"
                index={index + 3}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
