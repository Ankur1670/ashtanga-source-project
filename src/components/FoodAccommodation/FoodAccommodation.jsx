
import "./FoodAccommodation.scss";

const foodFeatures = [
  {
    title: "No Onion, No Garlic Satvik Diet",
    description:
      "Traditional sattvic meals prepared without onion and garlic to promote mental clarity, emotional balance, peacefulness, and deeper meditation practices during yoga training.",
  },
  {
    title: "Organic & Seasonal Ingredients",
    description:
      "Fresh vegetables, herbs, fruits, grains, and natural ingredients are carefully selected daily to provide healthy nutrition and support a holistic yogic lifestyle in Rishikesh.",
  },
  {
    title: "Balanced Ayurvedic Recipes",
    description:
      "Our meals follow Ayurvedic principles that help improve digestion, immunity, energy levels, and overall well-being while supporting the physical and spiritual practices of yoga students.",
  },
  {
    title: "Cooked with Spiritual Intention",
    description:
      "Every meal is prepared mindfully with love, gratitude, and positive energy to create a peaceful dining experience that complements your yoga, meditation, and self-healing journey.",
  },
];

const accommodationFeatures = [
  {
    title: "Clean & Hygienic Private Rooms",
    description:
      "Well-maintained rooms with comfortable bedding, attached bathrooms, proper ventilation, and peaceful surroundings for complete relaxation after yoga and meditation sessions.",
  },
  {
    title: "Peaceful Yogic Environment",
    description:
      "Experience a serene and spiritually uplifting atmosphere that supports mindfulness, discipline, inner peace, and a deeper connection with your yoga journey in Rishikesh.",
  },
  {
    title: "WiFi, Hot Water & Essential Facilities",
    description:
      "Accommodation includes modern facilities like WiFi access, hot water, filtered drinking water, and essential comforts to ensure a smooth and convenient stay for international students.",
  },
  {
    title: "Close to Nature & Sacred Places",
    description:
      "Stay surrounded by Himalayan beauty, fresh mountain air, nearby temples, and the spiritual energy of the Ganga River, creating the perfect setting for healing and self-discovery. Whether you are attending a teacher training course or a 5 Days Yoga Retreat in Rishikesh, our peaceful accommodation offers a comfortable stay that supports relaxation, learning, and self-growth.",
  },
];

const foodImages = [
  {
    src: "/images/food-1.webp",
    alt: "Pure Satvik meals prepared for yoga students",
    title: "Pure Satvik Meals",
  },
  {
    src: "/images/food-2.webp",
    alt: "Traditional Ayurvedic recipes with rice and lentils",
    title: "Ayurvedic Recipes",
  },
  {
    src: "/images/food-3.webp",
    alt: "Fresh organic ingredients prepared for yoga students",
    title: "Organic Ingredients",
  },
  {
    src: "/images/food-4.webp",
    alt: "Nutritious vegetarian food prepared mindfully",
    title: "Mindful Cooking",
  },
];

const accommodationImages = [
  {
    src: "/images/accommodation-1.webp",
    alt: "Comfortable ashram accommodation",
    title: "Comfortable Ashram Stay",
  },
  {
    src: "/images/accommodation-2.webp",
    alt: "Modern ashram room and facilities",
    title: "Modern Ashram Facilities",
  },
  {
    src: "/images/accommodation-3.webp",
    alt: "Peaceful rooms for yoga students",
    title: "Peaceful Yogic Rooms",
  },
  {
    src: "/images/accommodation-4.webp",
    alt: "Relaxing spiritual accommodation in Rishikesh",
    title: "Spiritual Stay Experience",
  },
];

function SectionHeading({ eyebrow, title, accent }) {
  return (
    <header className="fa-heading">
      <span className="fa-eyebrow">{eyebrow}</span>
      <h2>
        {title} <span>{accent}</span>
      </h2>
    </header>
  );
}

function ImageGallery({ images, variant }) {
  return (
    <div className={`fa-gallery fa-gallery-${variant}`}>
      {images.map((image, index) => (
        <figure className="fa-gallery-card" key={image.title}>
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            decoding="async"
            width="600"
            height="420"
          />

          <span className="fa-gallery-overlay" aria-hidden="true" />

          <figcaption>
            <span className="fa-gallery-index">
              {String(index + 1).padStart(2, "0")}
            </span>

            <span className="fa-gallery-title">{image.title}</span>

            <span className="fa-gallery-arrow" aria-hidden="true">
              ↗
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function FeatureList({ items, variant }) {
  return (
    <div className={`fa-features fa-features-${variant}`}>
      {items.map((item, index) => (
        <article className="fa-feature" key={item.title}>
          <span className="fa-feature-number" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="fa-feature-content">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

/* embedded = used inside another section (the Life section on the home
   page): no own section, no container and no h2 heading */
function FoodSection({ embedded = false }) {
  const Wrap = embedded ? "div" : "section";

  return (
    <Wrap
      className={`fa-section fa-food-section${embedded ? " fa-embedded" : ""}`}
      {...(embedded ? {} : { "aria-labelledby": "fa-food-heading" })}
    >
      <div className={embedded ? undefined : "container"}>
        {!embedded && (
          <SectionHeading eyebrow="Food" title="Our" accent="Satvik Food" />
        )}

        <div className="fa-layout">
          <div className="fa-visual">
            

            <ImageGallery images={foodImages} variant="food" />
          </div>

          <div className="fa-content">
            <span className="fa-content-kicker">MINDFUL NOURISHMENT</span>

            <h3 id="fa-food-heading" className="fa-content-heading">
              Pure, Nourishing &amp; Delicious Satvik Meals in Rishikesh
            </h3>

            <p className="fa-intro">
              Experience authentic{" "}
              <strong>Satvik meals in Rishikesh</strong> prepared with
              Ayurvedic wisdom, mindfulness, and spiritual intention.
              Every meal is carefully designed to nourish the body,
              calm the mind, and support your yoga journey naturally.
            </p>

            <FeatureList items={foodFeatures} variant="food" />
          </div>
        </div>
      </div>
    </Wrap>
  );
}

function AccommodationSection({ embedded = false }) {
  const Wrap = embedded ? "div" : "section";

  return (
    <Wrap
      className={`fa-section fa-accommodation-section${embedded ? " fa-embedded" : ""}`}
      {...(embedded ? {} : { "aria-labelledby": "fa-accommodation-heading" })}
    >
      <div className={embedded ? undefined : "container"}>
        {!embedded && (
          <SectionHeading
            eyebrow="Accommodation"
            title="Our"
            accent="Comfortable Accommodation"
          />
        )}

        <div className="fa-layout fa-layout-reverse">
          <div className="fa-content">
            <span className="fa-content-kicker">YOUR SPACE TO RECHARGE</span>

            <h3
              id="fa-accommodation-heading"
              className="fa-content-heading"
            >
              Peaceful, Comfortable &amp; Hygienic Accommodation in
              Rishikesh
            </h3>

            <p className="fa-intro">
              Enjoy a peaceful and comfortable{" "}
              <strong>accommodation</strong> experience in Rishikesh
              designed especially for yoga students and spiritual seekers.
              Our ashram stay provides a calm, clean, and supportive
              environment where students can fully focus on yoga practice,
              meditation, self-growth, and inner transformation while
              living close to nature and the sacred energy of the
              Himalayas and River Ganga.
            </p>

            <FeatureList items={accommodationFeatures} variant="stay" />
          </div>

          <div className="fa-visual">
           

            <ImageGallery images={accommodationImages} variant="stay" />
          </div>
        </div>
      </div>
    </Wrap>
  );
}

export default function FoodAccommodation({ embedded = false }) {
  return (
    <>
      <FoodSection embedded={embedded} />
      <AccommodationSection embedded={embedded} />
    </>
  );
}
