
"use client";

import { useMemo, useState } from "react";
import "./Gallery.scss";

const categories = [
  { label: "All Moments", value: "all" },
  { label: "100 Hour Yoga", value: "100-hour" },
  { label: "200 Hour Yoga", value: "200-hour" },
  { label: "300 Hour Yoga", value: "300-hour" },
  { label: "Yoga Retreat", value: "retreat" },
  { label: "Food & Stay", value: "food-stay" },
];

const galleryContent = {
  "100-hour": {
    badge: "100 HOUR TTC",
    titles: [
      "The Beginning",
      "Rituals & Traditions",
      "Learning Together",
      "A Deeper Practice",
      "Finding Your Balance",
      "Practice in Harmony",
      "Moments of Stillness",
      "Yoga Beyond the Mat",
      "A Journey Remembered",
    ],
    prefix: "gallary-100-hour",
  },

  "200-hour": {
    badge: "200 HOUR TTC",
    titles: [
      "The Teacher Within",
      "Daily Practice",
      "The Art of Asana",
      "Traditional Teachings",
      "Learning to Guide",
      "Beyond the Mat",
      "Flow & Focus",
      "A Yogic Community",
      "A Proud Milestone",
    ],
    prefix: "gallary-200-hour",
  },

  "300-hour": {
    badge: "300 HOUR TTC",
    titles: [
      "Deeper Into Yoga",
      "Advanced Practice",
      "The Next Chapter",
      "Breath & Awareness",
      "Refining Details",
      "Wisdom Through Practice",
      "Strength & Stillness",
      "Growing as a Teacher",
      "A New Perspective",
    ],
    prefix: "gallary-300-hour",
  },

  retreat: {
    badge: "YOGA RETREAT",
    titles: [
      "A Pause for Yourself",
      "Inner Calm",
      "Retreat Into Nature",
      "Days of Discovery",
      "The Quiet Within",
      "Yoga by the Ganga",
      "Restore & Reconnect",
      "Shared Moments",
      "Take the Peace With You",
    ],
    prefix: "gallary-yoga-retreat",
  },

  "food-stay": {
    badge: "FOOD & STAY",
    titles: [
      "Nourishment with Intention",
      "A Comfortable Stay",
      "Fresh Vegetarian Meals",
      "Shared Dining",
      "Restful Spaces",
      "Everyday Wellness",
      "A Peaceful Environment",
      "Wholesome Beginnings",
      "Your Home in Rishikesh",
    ],
    prefix: "food-and-stay",
  },
};

// Images should be inside public/images/
// Example: public/images/gallary-100-hour-1.webp

const galleryItems = Object.entries(galleryContent).flatMap(
  ([category, content]) =>
    Array.from({ length: 9 }, (_, index) => ({
      id: `${category}-${index + 1}`,
      category,
      badge: content.badge,
      title: content.titles[index],
      image: `/images/${content.prefix}-${index + 1}.webp`,
      number: String(index + 1).padStart(2, "0"),
    }))
);

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="gallery-card__arrow-icon"
    >
      <path
        d="M7 17 17 7M7 7h10v10"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GalleryCard({ item, index }) {
  return (
    <article
      className={`gallery-card ${
        index % 9 === 0 ? "gallery-card--featured" : ""
      }`}
    >
      <img
        className="gallery-card__image"
        src={item.image}
        alt={`${item.title} at Ashtanga Yoga School, Rishikesh`}
        loading={index < 3 ? "eager" : "lazy"}
        decoding="async"
      />

      <div className="gallery-card__shade" />

      <span className="gallery-card__badge">
        <span className="gallery-card__badge-dot" />
        {item.badge}
      </span>

      <div className="gallery-card__content">
        <h3>{item.title}</h3>
        <span className="gallery-card__number">{item.number}</span>
      </div>

      <span className="gallery-card__action" aria-hidden="true">
        <ArrowIcon />
      </span>
    </article>
  );
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return galleryItems;

    return galleryItems.filter(
      (item) => item.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <section className="yoga-gallery">
      <div className="yoga-gallery__container">
        <header className="yoga-gallery__header">
          <div className="yoga-gallery__heading">
            <span className="yoga-gallery__eyebrow">
              <span className="yoga-gallery__eyebrow-line" />
              LIFE AT ASHTANGA YOGA
            </span>

            <h2>
              Every Moment.{" "}
              <em>A Meaningful Journey.</em>
            </h2>

            <p>
              Explore the moments, people and experiences that make
              our yoga community special.
            </p>
          </div>

          <div className="yoga-gallery__count" aria-live="polite">
            <span className="yoga-gallery__count-number">
              {String(filteredItems.length).padStart(2, "0")}
            </span>
            <span className="yoga-gallery__count-label">
              MOMENTS CAPTURED
            </span>
          </div>
        </header>

        <div className="yoga-gallery__toolbar">
          <div
            className="yoga-gallery__filters"
            role="group"
            aria-label="Filter gallery by category"
          >
            {categories.map((category) => (
              <button
                key={category.value}
                type="button"
                className={`yoga-gallery__filter ${
                  activeCategory === category.value ? "is-active" : ""
                }`}
                onClick={() => setActiveCategory(category.value)}
                aria-pressed={activeCategory === category.value}
              >
                {category.label}
              </button>
            ))}
          </div>

          <span className="yoga-gallery__toolbar-note">
            A VISUAL JOURNEY THROUGH RISHIKESH
          </span>
        </div>

        <div
          className="yoga-gallery__grid"
          key={activeCategory}
          aria-live="polite"
        >
          {filteredItems.map((item, index) => (
            <GalleryCard
              key={item.id}
              item={item}
              index={index}
            />
          ))}
        </div>

        <footer className="yoga-gallery__footer">
          <span className="yoga-gallery__footer-line" />
          <p>THE PRACTICE. THE PEOPLE. THE MEMORIES.</p>
          <span className="yoga-gallery__footer-line" />
        </footer>
      </div>
    </section>
  );
}
