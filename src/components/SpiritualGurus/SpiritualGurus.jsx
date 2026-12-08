
import "./SpiritualGurus.scss";

const gurus = [
  {
    name: "Tirumalai Krishnamacharya",
    image: "/images/our-guru-1.webp",
    alt: "Tirumalai Krishnamacharya, yoga guru",
  },
  {
    name: "B.K.S Iyengar",
    image: "/images/our-guru-2.webp",
    alt: "B.K.S Iyengar, yoga teacher",
  },
  {
    name: "K. Pattabhi Jois",
    image: "/images/our-guru-3.webp",
    alt: "K. Pattabhi Jois, Ashtanga yoga guru",
  },
  {
    name: "Swami Sivananda",
    image: "/images/our-guru-4.webp",
    alt: "Swami Sivananda, spiritual teacher",
  },
  {
    name: "Swami Rama",
    image: "/images/our-guru-5.webp",
    alt: "Swami Rama, spiritual guru",
  },
  {
    name: "Maharishi Mahesh Yogi",
    image: "/images/our-guru-6.webp",
    alt: "Maharishi Mahesh Yogi, meditation teacher",
  },
];

export default function SpiritualGurus() {
  return (
    <section
      className="spiritual-gurus-section"
      aria-labelledby="spiritual-gurus-heading"
    >
      <div className="container">
        <header className="spiritual-gurus-header">
          <span className="spiritual-gurus-eyebrow">
            Our Yoga Heritage
          </span>

          <h2 id="spiritual-gurus-heading">
            Our <span>Spiritual Gurus</span>
          </h2>

          <span
            className="spiritual-gurus-divider"
            aria-hidden="true"
          />
        </header>

        <div className="spiritual-gurus-grid">
          {gurus.map((guru, index) => (
            <article className="spiritual-guru-card" key={guru.name}>
              <div className="spiritual-guru-image">
                <img
                  src={guru.image}
                  alt={guru.alt}
                  width="160"
                  height="160"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <span className="spiritual-guru-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3>{guru.name}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
