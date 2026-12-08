"use client";

import { Children } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, A11y } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

/* Slider for the retreat cards. The cards are made on the server and come
   in as children, so the card design stays the same everywhere. */
export default function CoursesSlider({ children, label }) {
  const slides = Children.toArray(children);

  return (
    <div className="courses-slider" role="region" aria-label={label}>
      <Swiper
        modules={[Navigation, Pagination, Autoplay, A11y]}
        spaceBetween={24}
        slidesPerView={1}
        grabCursor
        rewind
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        navigation={{
          prevEl: ".courses-slider__prev",
          nextEl: ".courses-slider__next",
        }}
        pagination={{ el: ".courses-slider__dots", clickable: true }}
        breakpoints={{
          700: { slidesPerView: 2 },
          1100: { slidesPerView: 3 },
        }}
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={slide.key ?? i}>{slide}</SwiperSlide>
        ))}
      </Swiper>

      <div className="courses-slider__bar">
        <button
          type="button"
          className="courses-slider__prev"
          aria-label="Previous retreat"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path
              d="M15 5l-7 7 7 7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <div className="courses-slider__dots" />

        <button
          type="button"
          className="courses-slider__next"
          aria-label="Next retreat"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path
              d="M9 5l7 7-7 7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
