
"use client";

import { useState } from "react";
import { Play, Pause, ArrowUpRight, Video } from "lucide-react";
import "./VideoTestimonials.scss";

const testimonials = [
  {
    id: "foqqB24q7y4",
    name: "Miwa Sasaki",
    image: "/images/testimonial-6.webp",
    alt: "Testimonial by Miwa Sasaki",
  },
  {
    id: "klnvDAIWJD4",
    name: "Anna",
    image: "/images/testimonial-2.webp",
    alt: "Testimonial by Anna",
  },
  {
    id: "AUFmPJGQaXw",
    name: "Joe",
    image: "/images/testimonial-5.webp",
    alt: "Testimonial by Joe",
  },
];

function TestimonialCard({ testimonial, index, active, onPlay }) {
  return (
    <article className={`vt-card${active ? " is-playing" : ""}`}>
      <div className="vt-card-media">
        {active ? (
          <iframe
            className="vt-inline-video"
            src={`https://www.youtube-nocookie.com/embed/${testimonial.id}?autoplay=1&rel=0`}
            title={`Video testimonial by ${testimonial.name}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="vt-card-button"
            onClick={() => onPlay(testimonial.id)}
            aria-label={`Play testimonial by ${testimonial.name}`}
          >
            <img
              src={testimonial.image}
              alt={testimonial.alt}
              title={testimonial.alt}
              loading="lazy"
              decoding="async"
              width="600"
              height="760"
            />

            <span className="vt-image-shade" aria-hidden="true" />

            <span className="vt-card-topline">
              <span className="vt-card-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="vt-card-type">STUDENT STORY</span>
            </span>

            <span className="vt-play-button" aria-hidden="true">
              <Play size={23} fill="currentColor" strokeWidth={1.5} />
            </span>

            <span className="vt-card-bottom">
              <span className="vt-name">{testimonial.name}</span>
              <span className="vt-watch-label">
                Watch story <ArrowUpRight size={17} />
              </span>
            </span>
          </button>
        )}
      </div>

      <div className="vt-card-info">
        <span className="vt-card-info-dot" aria-hidden="true" />

        <div className="vt-card-info-content">
          <h3>{testimonial.name}</h3>
          <p>Student Experience · Ashtanga Yoga in Rishikesh</p>
        </div>

        {active && (
          <button
            type="button"
            className="vt-stop-button"
            onClick={() => onPlay(null)}
            aria-label={`Close video by ${testimonial.name}`}
            title="Close video"
          >
            <Pause size={17} />
          </button>
        )}
      </div>
    </article>
  );
}

export default function VideoTestimonials() {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <section className="vt-section" aria-labelledby="vt-section-heading">
      <div
        className="vt-background-glow vt-background-glow-one"
        aria-hidden="true"
      />
      <div
        className="vt-background-glow vt-background-glow-two"
        aria-hidden="true"
      />

      <div className="container vt-container">
        <header className="vt-header">
          <span className="vt-eyebrow">TRUSTED &amp; VERIFIED</span>

          <h2 id="vt-section-heading" className="vt-heading">
            Video Testimonials <span>of Our Students</span>
          </h2>

          <span className="vt-heading-accent" aria-hidden="true" />
        </header>

        <div className="vt-grid">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              index={index}
              active={activeVideo === testimonial.id}
              onPlay={setActiveVideo}
            />
          ))}
        </div>

        <div className="vt-footer">
          <a
            href="https://www.youtube.com/@AshtangaYogainRishikesh"
            className="vt-youtube-button"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Video size={21} strokeWidth={1.8} />
            <span>View More Reviews on YouTube</span>
            <ArrowUpRight className="vt-button-arrow" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
