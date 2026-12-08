"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import Link from "next/link";
import { Navigation, Pagination, A11y } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./YogaTeachers.scss";

const teachers = [
  {
    id: 1,
    name: "Neeraj Rayal Ji",
    subject: "Ashtanga Yoga Asana",
    experience: "16+ Years Experience",
    specialty: "Ashtanga Yoga",
    image: "/images/yoga-teacher-1.webp",
    alt: "Ashtanga Yoga Teacher Neerah Rayal ji",
  },
  {
    id: 2,
    name: "Amit Ji",
    subject: "Hatha Yoga",
    experience: "16+ Years Experience",
    specialty: "Hatha Yoga",
    image: "/images/yoga-teacher-2.webp",
    alt: "Hatha Yoga Teacher Amit Ji",
  },
  {
    id: 3,
    name: "Rakesh Ji",
    subject: "Anatomy & Ayurveda",
    experience: "16+ Years Experience",
    specialty: "Anatomy & Ayurveda",
    image: "/images/yoga-teacher-3.webp",
    alt: "Anatomy & Ayurveda Teacher Rakesh Ji",
  },
  {
    id: 4,
    name: "Yogi Upendra Ji",
    subject: "Hatha yoga, Pranayama",
    experience: "20+ Years Experience",
    specialty: "Pranayama",
    image: "/images/yoga-teacher-4.webp",
    alt: "Yoga teacher Upendra ji",
  },
  {
    id: 5,
    name: "Jagjeet Singh “Jaggi” Ji",
    subject: "Meditation & Mantra Chanting",
    experience: "16+ Years Experience",
    specialty: "Meditation",
    image: "/images/yoga-teacher-5.webp",
    alt: "Meditation & Mantra Chanting teacher Jagjeet Singh ji",
  },
  {
    id: 6,
    name: "Kalpendra Ji",
    subject: "Yoga Philosophy & Shatkarma",
    experience: "10+ Years Experience",
    specialty: "Yoga Philosophy",
    image: "/images/yoga-teacher-6.webp",
    alt: "Yoga Philosophy & Shatkarma Teacher Kalpendra Ji",
  },
  {
    id: 7,
    name: "Khushbu Ji",
    subject: "Meditation & Sound Therapy",
    experience: "10+ Years Experience",
    specialty: "Sound Therapy",
    image: "/images/yoga-teacher-7.webp",
    alt: "Sound Therapy & Meditation teacher Khushbu Ji",
  },
];

function TeacherCard({ teacher }) {
  return (
    <article className="yt-teacher-card">
      <div className="yt-teacher-image">
        <img
          src={teacher.image}
          alt={teacher.alt}
          title={teacher.alt}
          loading="lazy"
          decoding="async"
          width="600"
          height="520"
        />

        <span className="yt-teacher-specialty">
          <span className="yt-specialty-dot" aria-hidden="true" />
          {teacher.specialty}
        </span>
      </div>

      <div className="yt-teacher-content">
        <span className="yt-teacher-label">YOUR YOGA GUIDE</span>

        <h3 className="yt-teacher-name">{teacher.name}</h3>

        <p className="yt-teacher-subject">{teacher.subject}</p>

        <div className="yt-teacher-divider">
          <span />
        </div>

        <div className="yt-teacher-experience">
          <span className="yt-experience-icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              width="21"
              height="21"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
          </span>

          <span>{teacher.experience}</span>
        </div>
      </div>
    </article>
  );
}

export default function YogaTeachers() {
  return (
    <section className="yt-section" aria-labelledby="yt-section-heading">
      <div className="container">
        <header className="yt-header">
          <span className="yt-eyebrow">
            <span className="yt-eyebrow-line" />
            YOGA GURUS
            <span className="yt-eyebrow-line" />
          </span>

          <h2 id="yt-section-heading" className="yt-heading">
            Meet Our <span>Experienced Yoga Teachers</span>
          </h2>

          <p className="yt-description">
            Learn from dedicated teachers who share traditional yogic
            knowledge, practical experience, and a deeper understanding
            of the yogic way of life.
          </p>
        </header>

        <div className="yt-slider-shell">
          <button
            type="button"
            className="yt-nav-button yt-prev"
            aria-label="Previous yoga teachers"
          >
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <Swiper
            className="yt-swiper"
            modules={[Navigation, Pagination, A11y]}
            navigation={{
              prevEl: ".yt-prev",
              nextEl: ".yt-next",
            }}
            pagination={{
              el: ".yt-pagination",
              clickable: true,
            }}
            slidesPerView={3}
            slidesPerGroup={1}
            spaceBetween={24}
            loop
            speed={650}
            watchOverflow
            breakpoints={{
              0: {
                slidesPerView: 1,
                spaceBetween: 16,
              },
              576: {
                slidesPerView: 2,
                spaceBetween: 18,
              },
              992: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
            }}
            a11y={{
              prevSlideMessage: "Previous teacher",
              nextSlideMessage: "Next teacher",
            }}
          >
            {teachers.map((teacher) => (
              <SwiperSlide key={teacher.id}>
                <TeacherCard teacher={teacher} />
              </SwiperSlide>
            ))}
          </Swiper>

          <button
            type="button"
            className="yt-nav-button yt-next"
            aria-label="Next yoga teachers"
          >
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>

        <div className="yt-slider-footer">
          <div
            className="yt-pagination"
            aria-label="Choose teacher slide"
          />

          <Link href="/yoga-teachers" className="yt-view-all">
            <span>View Teachers Details</span>
            <svg
              viewBox="0 0 24 24"
              width="19"
              height="19"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </Link>

          <span className="yt-footer-note">
            Traditional wisdom. Personal guidance.
          </span>
        </div>
      </div>
    </section>
  );
}