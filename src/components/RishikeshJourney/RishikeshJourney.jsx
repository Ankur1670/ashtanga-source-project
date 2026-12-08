
import "./RishikeshJourney.scss";

const journeyParagraphs = [
  "Rishikesh lies on the holy banks of the River Ganga and with the Himalayan peaks as the backdrop has been tagged as the spiritual yoga capital of the world. Saints, sages, and seekers of yoga — for thousands of years — have lived and practiced here, a tradition that infuses the very air of this place with a power to support inner growth and discovery that is profoundly nurturing.",
  "The vibe in Rishikesh makes you want to live a yogic lifestyle. The air, the vibe, the temples ancient and the Ganga Aartis every day pacify the mind, bringing order to the chaos of everyday life. As the modern city noise and distractions fade, practitioners are able to devote themselves fully to their practice and personal transformation.",
  "Rishikesh is known especially for authentic ashtanga yoga classes, in which yoga is taught by the traditional means with a strong focus on breath, discipline, and mindful motion. Studying in real ashtanga yoga shala Rishikesh provides yogis with an opportunity to practice everything on and off the mat, experiencing yoga as a holistic lifestyle as opposed to a physical exercise.",
  "All time in Rishikesh nurtures clarity, consciousness and calm of mind and thus, it stands among the most effective places in the world to start or advance your practice of yoga.",
];

export default function RishikeshJourney() {
  return (
    <section
      className="rishikesh-journey"
      aria-labelledby="rishikesh-journey-heading"
    >
      <div className="rishikesh-journey-background" aria-hidden="true">
        <img
          src="/images/why-rishikesh-bg.webp"
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="rishikesh-journey-overlay" aria-hidden="true" />

      <div className="container rishikesh-journey-container">
        <div className="rishikesh-journey-layout">
          <header className="rishikesh-journey-heading">
            <span className="rishikesh-journey-eyebrow">
              <span className="rishikesh-eyebrow-line" />
              Discover the Yoga Capital
            </span>

            <h2 id="rishikesh-journey-heading">
              Why Rishikesh Is the Best Place to Start Your Yoga Journey
            </h2>

            <span
              className="rishikesh-heading-accent"
              aria-hidden="true"
            />

            <p className="rishikesh-heading-note">
              A timeless home for yoga, self-discovery, and inner peace.
            </p>
          </header>

          <div className="rishikesh-journey-copy">
            {journeyParagraphs.map((paragraph, index) => (
              <p key={index} className="rishikesh-journey-paragraph">
                <span className="rishikesh-paragraph-marker" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="rishikesh-journey-bottom" aria-hidden="true">
          <span />
          <span className="rishikesh-bottom-symbol">✳</span>
          <span />
        </div>
      </div>
    </section>
  );
}
