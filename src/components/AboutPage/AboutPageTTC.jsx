"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, A11y } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const courses = [
  {
    number: "01",
    title: "100 Hour Yoga TTC",
    duration: "100 HOURS",
    label: "BEGIN YOUR JOURNEY",
    description:
      "Start your yoga teaching journey with our 100 Hour Yoga TTC in Rishikesh.",
  },
  {
    number: "02",
    title: "200 Hour Yoga TTC",
    duration: "200 HOURS",
    label: "BUILD YOUR FOUNDATION",
    description:
      "Get Yoga Alliance certified with our 200 Hour Yoga Teacher Training in Rishikesh, India.",
  },
  {
    number: "03",
    title: "300 Hour Yoga TTC",
    duration: "300 HOURS",
    label: "ADVANCE YOUR PRACTICE",
    description:
      "Master advanced techniques with our 300 Hour Yoga TTC in Rishikesh.",
  },
  {
    number: "04",
    title: "5 Days Yoga Retreat",
    duration: "5 DAYS",
    label: "PAUSE & RECHARGE",
    description:
      "Unwind and recharge in just 5 days with our serene yoga retreat in the heart of Rishikesh.",
  },
  {
    number: "05",
    title: "7 Days Yoga Retreat",
    duration: "7 DAYS",
    label: "DISCOVER YOURSELF",
    description:
      "Immerse yourself in a full week of yoga, meditation, and self-discovery in Rishikesh.",
  },
  {
    number: "06",
    title: "10 Days Yoga Retreat",
    duration: "10 DAYS",
    label: "TRANSFORM & RENEW",
    description:
      "Transform your mind and body with our 10 Days Yoga Retreat in Rishikesh, India.",
  },
];

export default function AboutPageTTC() {
  return (
    <section
      className="about-page-ttc"
      aria-labelledby="apttc-heading"
    >
      <span
        className="apttc-background-glow apttc-background-glow-one"
        aria-hidden="true"
      />
      <span
        className="apttc-background-glow apttc-background-glow-two"
        aria-hidden="true"
      />

      <div className="container apttc-container">
        <header className="apttc-heading">
          <span className="apttc-eyebrow">
            <span className="apttc-eyebrow-line" />
            YOUR JOURNEY STARTS HERE
            <span className="apttc-eyebrow-line" />
          </span>

          <h2 className="apttc-title" id="apttc-heading">
            Explore Our Certified{" "}
            <span>Yoga Courses &amp; Retreats</span>
          </h2>

          <p className="apttc-subtitle">
            Find your path to mindful living through traditional yoga
            education, transformative retreats, and authentic yogic wisdom
            in Rishikesh.
          </p>
        </header>

        <div className="apttc-slider-wrap">
          <Swiper
            modules={[Pagination, Autoplay, A11y]}
            slidesPerView={1}
            spaceBetween={16}
            loop
            speed={650}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{ clickable: true }}
            breakpoints={{
              576: {
                slidesPerView: 2,
                spaceBetween: 16,
              },
              992: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
            }}
            className="about-page-ttc-swiper"
          >
            {courses.map((course) => (
              <SwiperSlide key={course.number}>
                <article className="apttc-card">
                  <div className="apttc-card-top">
                    <span className="apttc-card-number">
                      {course.number}
                    </span>

                    <span className="apttc-card-duration">
                      <span className="apttc-duration-dot" />
                      {course.duration}
                    </span>
                  </div>

                  <div className="apttc-card-icon">
                    <span
                      className="apttc-icon-orbit"
                      aria-hidden="true"
                    />

                    <img
                      src="/images/yoga-icon.webp"
                      alt=""
                      width="64"
                      height="64"
                      loading="lazy"
                    />
                  </div>

                  <div className="apttc-card-content">
                    <span className="apttc-card-label">
                      {course.label}
                    </span>

                    <h3>{course.title}</h3>

                    <p>{course.description}</p>
                  </div>

                  <span
                    className="apttc-card-bottom-accent"
                    aria-hidden="true"
                  />
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}