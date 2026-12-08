
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import "./HomeAbout.module.scss";
import { introHome } from "../HomeSections/home-content";

const aboutImages = [
  {
    src: "/logo.webp",
    alt: "Ashtanga Yoga in Rishikesh logo",
    className: "home-about-logo-card",
  },
  {
    src: "/images/index-page-about-1.webp",
    alt: "Yoga teacher training students in Rishikesh",
    className: "home-about-group-card",
  },
  {
    src: "/images/index-page-about-2.webp",
    alt: "Students practising traditional yoga asanas",
    className: "home-about-practice-card",
  },
  {
    src: "/images/index-page-about-3.webp",
    alt: "Yoga students learning together in class",
    className: "home-about-class-card",
  },
];

const aboutStats = [
  {
    value: 2017,
    suffix: "",
    label: "Established Since",
    detail: "Our yoga journey",
    icon: "✦",
  },
  {
    value: 5000,
    suffix: "+",
    label: "Students Certified",
    detail: "From around the world",
    icon: "◎",
  },
  {
    value: 80,
    suffix: "+",
    label: "Countries",
    detail: "A global yoga community",
    icon: "◈",
  },
  {
    value: 3,
    suffix: "",
    label: "Yoga TTC Programs",
    detail: "100, 200 & 300 hour",
    icon: "✧",
  },
];

function useCountUp(target, active, duration = 1800) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      setCount(target);
      return;
    }

    let frameId;
    let startTime = null;

    setCount(0);

    const animate = (timestamp) => {
      if (startTime === null) startTime = timestamp;

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(Math.round(target * easedProgress));

      if (progress < 1) {
        frameId = window.requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    frameId = window.requestAnimationFrame(animate);

    return () => window.cancelAnimationFrame(frameId);
  }, [target, active, duration]);

  return count;
}

function AboutStat({ stat, active, index }) {
  const count = useCountUp(stat.value, active);

  return (
    <div className="col-6 col-lg-3">
      <article className="home-about-stat">
        <div className="home-about-stat-top">
          <span className="home-about-stat-index">
            0{index + 1}
          </span>
          <span className="home-about-stat-icon" aria-hidden="true">
            {stat.icon}
          </span>
        </div>

        <div
          className="home-about-stat-number"
          aria-label={`${stat.value.toLocaleString("en-IN")}${stat.suffix}`}
        >
          <span>{count.toLocaleString("en-IN")}</span>
          {stat.suffix && <span>{stat.suffix}</span>}
        </div>

        <p className="home-about-stat-label">{stat.label}</p>
        <p className="home-about-stat-detail">{stat.detail}</p>

        <span
          className="home-about-stat-bottom-line"
          aria-hidden="true"
        />
      </article>
    </div>
  );
}

function AboutStats() {
  const statsRef = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const element = statsRef.current;
    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      setActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={statsRef}
      className="home-about-stats"
      aria-label="Our yoga school in numbers"
    >
      <div className="home-about-stats-heading">
        <span className="home-about-stats-eyebrow">
          OUR JOURNEY IN NUMBERS
        </span>
        <span className="home-about-stats-rule" aria-hidden="true" />
      </div>

      <div className="row g-3">
        {aboutStats.map((stat, index) => (
          <AboutStat
            key={stat.label}
            stat={stat}
            index={index}
            active={active}
          />
        ))}
      </div>
    </div>
  );
}



export default function HomeAbout() {
  return (
    <section
      className="home-about-section"
      aria-labelledby="home-about-heading"
    >
      <div className="container">
        <div className="row align-items-center g-4 g-lg-5">
          <div className="col-12 col-lg-6">
            <div className="home-about-content">
              <span className="home-about-eyebrow">
                OUR STORY
                <span className="home-about-eyebrow-line" />
              </span>

              <h1
                id="home-about-heading"
                className="home-about-heading"
              >
                {introHome.h1}{" "}
                <span className="home-about-heading-accent">
                  {introHome.h1Em}
                </span>
              </h1>

              <div className="home-about-description">
                {introHome.paragraphs.map((text) => (
                  <p key={text.slice(0, 30)}>{text}</p>
                ))}
              </div>

              <div className="home-about-actions">
                <Link href="/enroll-now" className="btn-vt">
                  Apply Now
                </Link>

                <a
                  href="https://wa.me/918273667980"
                  className="btn-vt btn-vt--outline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="home-about-visual">
              <div className="home-about-image-grid">
                {aboutImages.map((image) => (
                  <div
                    key={image.className}
                    className={`home-about-image-card ${image.className}`}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                    />
                    <span
                      className="home-about-image-shine"
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>

              <div className="home-about-image-badge">
                <span className="home-about-badge-icon" aria-hidden="true">
                  ✦
                </span>
                <span className="home-about-badge-text">
                  <strong>Practice. Transform. Grow.</strong>
                  <small>Your yoga journey starts here</small>
                </span>
              </div>
            </div>
          </div>
        </div>

        <AboutStats />
      </div>
    </section>
  );
}
