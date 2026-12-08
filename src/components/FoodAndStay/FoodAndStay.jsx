"use client";

import "./FoodAndStay.scss";

const foodImages = [
  { src: "/images/food-and-stay-1.webp", alt: "Fresh vegetables prepared at Ashtanga Yoga", label: "Fresh & Organic" },
  { src: "/images/food-and-stay-2.webp", alt: "Wholesome vegetarian meal", label: "Wholesome Meals" },
  { src: "/images/food-and-stay-3.webp", alt: "Freshly cooked vegetarian food", label: "Organic Flavours" },
  { src: "/images/food-and-stay-4.webp", alt: "Fresh salad with natural ingredients", label: "Seasonal Goodness" },
  { src: "/images/food-and-stay-5.webp", alt: "Traditional Indian food", label: "Traditional Recipes" },
  { src: "/images/food-3.webp", alt: "Balanced vegetarian meal", label: "Balanced Nutrition" },
];

const accommodationImages = [
  { src: "/images/food-and-stay-6.webp", alt: "Reception at Ashtanga Yoga School", label: "A Warm Welcome" },
  { src: "/images/food-and-stay-7.webp", alt: "Yoga school building surrounded by greenery", label: "Peaceful Surroundings" },
  { src: "/images/food-and-stay-8.webp", alt: "Comfortable room for yoga students", label: "Comfortable Rooms" },
  { src: "/images/food-and-stay-9.webp", alt: "Peaceful bedroom", label: "Rest & Relax" },
  { src: "/images/accommodation-2.webp", alt: "Twin bedroom at the yoga school", label: "Thoughtful Comfort" },
  { src: "/images/accommodation-3.webp", alt: "Quiet room for yoga students", label: "Your Yogic Stay" },
];

const foodFeatures = [
  {
    iconType: "sattva",
    title: "Sattva",
    description:
      "Encourages purity, positivity, clarity, calmness, and peaceful living.",
  },
  {
    iconType: "rajas",
    title: "Rajas",
    description:
      "Represents movement, activity, stimulation, passion, and restlessness.",
  },
  {
    iconType: "tamas",
    title: "Tamas",
    description:
      "Creates heaviness, laziness, dullness, confusion, and low energy.",
  },
];

const accommodationFeatures = [
  {
    iconType: "room",
    title: "Comfortable Rooms",
    description:
      "Spacious and peaceful rooms for complete relaxation and rest.",
  },
  {
    iconType: "cleaning",
    title: "Daily Cleaning",
    description:
      "Hygienic and well-maintained rooms cleaned daily for freshness.",
  },
  {
    iconType: "nature",
    title: "Nature Views",
    description:
      "Beautiful Himalayan surroundings and peaceful yogic atmosphere.",
  },
];

/* Duotone icons: a soft filled "tone" layer + crisp stroke layer */
function FeatureIcon({ type }) {
  const icons = {
    sattva: (
      <>
        <circle className="tone" cx="12" cy="12" r="4.5" />
        <circle cx="12" cy="12" r="4.5" />
        <path d="M12 2.5v2.3M12 19.2v2.3M2.5 12h2.3M19.2 12h2.3M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
      </>
    ),
    rajas: (
      <>
        <path
          className="tone"
          d="M12 21a6.5 6.5 0 0 0 6.5-6.5c0-3.2-2-5.2-3.6-7.2-.5 1.6-1.4 2.6-2.6 3.2.3-3-1-6-3.3-8C9.5 7.5 5.5 10.5 5.5 14.5A6.5 6.5 0 0 0 12 21Z"
        />
        <path d="M12 21a6.5 6.5 0 0 0 6.5-6.5c0-3.2-2-5.2-3.6-7.2-.5 1.6-1.4 2.6-2.6 3.2.3-3-1-6-3.3-8C9.5 7.5 5.5 10.5 5.5 14.5A6.5 6.5 0 0 0 12 21Z" />
        <path d="M12 21c-1.7 0-3-1.3-3-3 0-1.6 1.2-2.4 3-4.5 1.8 2.1 3 2.9 3 4.5 0 1.7-1.3 3-3 3Z" />
      </>
    ),
    tamas: (
      <>
        <path
          className="tone"
          d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z"
        />
        <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" />
        <path d="M16 4.5v3M14.5 6h3M19 9.5v2M18 10.5h2" />
      </>
    ),
    room: (
      <>
        <path className="tone" d="M3.5 11 12 3.5l8.5 7.5V20.5h-17Z" />
        <path d="M3.5 11 12 3.5l8.5 7.5V20.5h-17Z" />
        <path d="M9.5 20.5v-6h5v6" />
        <path d="M9 10.5h.01M15 10.5h.01" />
      </>
    ),
    cleaning: (
      <>
        <path className="tone" d="m12 3 1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9Z" />
        <path d="m12 3 1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9Z" />
        <path d="m18.5 15 .8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8ZM5.5 15.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6Z" />
      </>
    ),
    nature: (
      <>
        <path className="tone" d="m2.5 20 6.5-10.5 4 6.2 2.8-3.7L21.5 20Z" />
        <path d="m2.5 20 6.5-10.5 4 6.2 2.8-3.7L21.5 20Z" />
        <path d="m7.2 12.4 1.8 1.3 1.8-1.3" />
        <circle cx="17.5" cy="5.5" r="2" />
      </>
    ),
  };

  return (
    <svg
      className="fas-feature__svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[type] || icons.sattva}
    </svg>
  );
}

function Eyebrow({ children }) {
  return (
    <div className="fas-eyebrow">
      <span className="fas-eyebrow__mark" aria-hidden="true">
        ✳
      </span>
      <span>{children}</span>
      <span className="fas-eyebrow__line" />
    </div>
  );
}

function FeatureCards({ items, variant = "food" }) {
  return (
    <div className={`fas-features fas-features--${variant}`}>
      {items.map((item, index) => (
        <article className="fas-feature" key={item.title}>
          <div className="fas-feature__top">
            <span className="fas-feature__icon">
              <FeatureIcon type={item.iconType} />
            </span>

            <span className="fas-feature__number">0{index + 1}</span>
          </div>

          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </article>
      ))}
    </div>
  );
}

function PhotoGallery({ images, variant }) {
  return (
    <div
      className={`fas-gallery fas-gallery--${variant}`}
      aria-label={
        variant === "food" ? "Food and meals gallery" : "Accommodation gallery"
      }
    >
      {images.map((image, index) => (
        <figure
          className={`fas-gallery__item fas-gallery__item--${index + 1}`}
          key={image.src}
        >
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            decoding="async"
          />

          <div className="fas-gallery__overlay" />

          <figcaption className="fas-gallery__caption">
            <span className="fas-gallery__leaf" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M20 4C10 4 5 8 5 14c0 3 2 5 5 5 6 0 10-7 10-15Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M3 21 15 9"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </span>

            <span className="fas-gallery__label">{image.label}</span>

            <span className="fas-gallery__arrow" aria-hidden="true">
              ↗
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function GalleryFooter({ children }) {
  return (
    <div className="fas-gallery-footer">
      <span className="fas-gallery-footer__line" />
      <span>{children}</span>
      <span className="fas-gallery-footer__line" />
    </div>
  );
}

function FoodSection() {
  return (
    <section className="fas-section fas-section--food">
      <div className="fas-food-heading">
        <div className="fas-food-heading__main">
          <Eyebrow>Pure Yogic Lifestyle</Eyebrow>

          <h2 className="fas-display-title">
            Eat Pure <span>·</span> Live Mindfully <span>·</span>{" "}
            <em>Practice Deeply</em>
          </h2>
        </div>

        <div className="fas-food-heading__intro">
          <p className="fas-intro-text">
            At Ashtanga Yoga, food is considered sacred energy that nourishes
            the body, calms the mind, and supports spiritual growth. Our
            sattvic meals are prepared with fresh organic ingredients to
            create balance, vitality, and inner harmony.
          </p>
        </div>

        <div className="fas-stamp" aria-hidden="true">
          <div>
            <span className="fas-stamp__spark">✳</span>
            Good Food
            <br />
            Good Vibes
          </div>
        </div>
      </div>

      <FeatureCards items={foodFeatures} />

      <PhotoGallery images={foodImages} variant="food" />

      <GalleryFooter>View Our Food Philosophy</GalleryFooter>
    </section>
  );
}

function AccommodationSection() {
  return (
    <section className="fas-section fas-section--stay">
      <div className="fas-food-heading">
        <div className="fas-food-heading__main">
          <Eyebrow>Your Peaceful Yogic Stay</Eyebrow>

          <h2 className="fas-display-title">
            Find Your Space. <em>Feel at Home.</em>
          </h2>

          <p className="fas-subtitle">
            Explore Our <span>Accommodation</span> at Ashtanga Yoga School
          </p>
        </div>

        <div className="fas-food-heading__intro">
          <p className="fas-intro-text">
            At Ashtanga Yoga, we offer a peaceful and comfortable stay designed
            especially for yoga students. Our spacious and airy rooms are
            equipped with essential facilities to ensure a relaxing and
            stress-free living experience. Surrounded by the serene beauty of
            Rishikesh and lush greenery, our accommodation is the perfect
            environment for yoga practice, meditation, healing, and inner
            transformation.
          </p>
        </div>

        <div className="fas-stamp" aria-hidden="true">
          <div>
            <span className="fas-stamp__spark">✳</span>
            Rest &amp; Relax
            <br />
            Feel Home
          </div>
        </div>
      </div>

      <FeatureCards items={accommodationFeatures} variant="stay" />

      <PhotoGallery images={accommodationImages} variant="stay" />

      <GalleryFooter>Rest · Relax · Reconnect</GalleryFooter>
    </section>
  );
}

export default function FoodAndStay() {
  return (
    <div className="food-and-stay">
      <div className="fas-container">
        <FoodSection />
        <AccommodationSection />
      </div>
    </div>
  );
}