"use client";

import { useState } from "react";
import {
    Swiper,
    SwiperSlide,
} from "swiper/react";
import {
    Autoplay,
    Navigation,
    Pagination,
    A11y,
} from "swiper/modules";
import {
    ArrowLeft,
    ArrowRight,
    ExternalLink,
    Quote,
    Star,
} from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./Testimonials.scss";

const reviews = [
    {
        name: "Lovely",
        image: "/images/review-1.webp",
        title: "A Teacher Who Inspires and Guides",
        text: "The classes with Neeraj are the perfect balance of precision, mindfulness, and calm. Whether you are just starting out with Ashtanga yoga or have been practicing for years, Neeraj manages to meet everyone where they are. What makes Neeraj unique is the ability to support both beginners and advanced practitioners alike. He creates a space that is not only focused on physical alignment but also fosters inner mindfulness. Through clear instructions and gentle adjustments, you learn to deepen your practice, respect your body, and calm your mind. His teaching is a truly enriching experience that extends far beyond the mat. If you’re looking for a teacher who guides and motivates you with respect and care, Neeraj is the perfect choice.",
    },
    {
        name: "Eleanor",
        image: "/images/review-2.webp",
        title: "A Knowledgeable and Kind Teacher",
        text: "Neeraj is a fantastic teacher, very knowledgeable and kind. His explanations of asanas and sequences as well as his hands-on adjustments and demonstrations deepened my knowledge of Ashtanga yoga during my 200-hour training. He is very dedicated to the yogic lifestyle and teaches in a precise and fun way.",
    },
    {
        name: "Anna",
        image: "/images/review-3.webp",
        title: "A Transformative Yoga Journey",
        text: "I had the privilege of learning from Neeraj Ji during my 200-hour yoga teacher training course last summer in Rishikesh. He is a highly professional and deeply knowledgeable teacher who truly embodies the essence of yoga. From the very beginning, he made me feel welcomed and supported, creating a positive and nurturing environment for all his students. His passion and unwavering commitment to yoga inspired me every single day. He has an extraordinary ability to explain even the most challenging postures in a way that is accessible and encouraging. I have learned so much, not just in refining my practice but also in understanding the deeper philosophy and discipline of Ashtanga yoga. Thank you again, Ji. Namaste!",
    },
    {
        name: "P. Emilie",
        image: "/images/review-4.webp",
        title: "An Experience That Stays With You",
        text: "Learning under Neeraj’s guidance in Rishikesh was a truly transformative experience. His patience and dedication to teaching Ashtanga yoga go beyond the physical practice. He inspires you to push your limits while nurturing self-care and self-awareness. From the moment I arrived at the school, he welcomed me with open arms, making me feel like part of a family. He patiently addressed all my concerns and questions, creating an environment of trust, support, and comfort. Through his teaching, I deepened my understanding of yoga and discovered invaluable lessons for personal growth. His wisdom, kindness, and passion are truly inspiring.",
    },
    {
        name: "Gemma Balleste",
        image: "/images/review-5.webp",
        title: "Precise, Personal and Inspiring",
        text: "Being close to Neeraj and learning from his deep wisdom in Ashtanga has been an incredible experience for me. His teachings and adjustments are truly impressive, and he has a unique ability to recognize exactly what each body needs. He is an exceptional teacher who shares his knowledge with precision and dedication. I’m very grateful for this opportunity to learn! Namaste, Gemma.",
    },
    {
        name: "Laura Calomarde",
        image: "/images/review-6.webp",
        title: "A Magnificent Ashtanga Teacher",
        text: "Neeraji is a magnificent Ashtanga teacher. Thanks to his rigorous yet compassionate approach, I’ve been able to truly understand the roots of the practice. His adjustments are amazing, his guidance is incredible, and I feel very grateful to have the opportunity to be in his classes. He shares his deep knowledge with joy and humor, making every session both profound and enjoyable.",
    },
    {
        name: "Alex",
        image: "/images/review-7.webp",
        title: "Beyond Physical Postures",
        text: "I cannot express enough gratitude for the teachings and energy that Neeraj brings to each class. Their approach to yoga goes beyond physical postures—it’s a journey of self-awareness, balance, and inner peace. With their guidance, I’ve deepened my practice, developed a greater connection with myself, and found a sense of calm that extends into my daily life. Thank you for sharing your wisdom with such generosity and authenticity!",
    },
    {
        name: "Silvana Daglio Lopez",
        image: "/images/review-8.webp",
        title: "An Excellent Teacher",
        text: "An excellent teacher and an even better person! I've learned a lot from him. The best Ashtanga teacher I've ever had!",
    },
    {
        name: "Artemis",
        image: "/images/review-9.webp",
        title: "A Wonderful 200-Hour Training",
        text: "I had Neeraj Ji as a teacher on my 200-hour TTC. He loves teaching and sharing his knowledge. He pays attention to the details and to every student separately—you will feel it from the first class! He made me love Ashtanga and he is great at adjustments too! I highly recommend participating in one of his classes while you are in Rishikesh!",
    },
    {
        name: "Esmee S",
        image: "/images/review-10.webp",
        title: "Supportive Throughout the Course",
        text: "Neeraj is a very competent teacher! He helped us through the entire course and was always there to help with questions. He knows where and when to correct you and explains why he does so. Apart from being a great teacher, he is also very kind and funny! Thank you for all your wisdom, Neeraj Ji.",
    },
    {
        name: "Mónica Alcaraz",
        image: "/images/review-11.webp",
        title: "A Unique and Enriching Experience",
        text: "Unique and enriching experience. The professional team is exceptional, providing expert guidance and support throughout every session. Highly recommend!",
    },
    {
        name: "Brenda Lagger",
        image: "/images/review-12.webp",
        title: "Warm, Professional and Unforgettable",
        text: "From day one, Neeraj Ji makes you feel special. An unforgettable experience. Their classes are different, warm and professional. I will return whenever I can. Thank you for all the learning shared. Recommended 100% Ashtanga Yoga in Rishikesh.",
    },
];

function ReviewCard({ review, index }) {
  return (
    <article className="google-review-card">
      <div className="google-review-card-accent" />

      <div className="google-review-top">
        <div className="google-review-user">
          <img
            src={review.image}
            alt={`${review.name} testimonial`}
            loading="lazy"
            width="52"
            height="52"
          />

          <div className="google-review-identity">
            <h3>{review.name}</h3>
            <span>Yoga Student</span>
          </div>
        </div>

        <span className="google-review-number">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="google-review-rating-row">
        <div className="google-review-stars" aria-label="5 out of 5 stars">
          {"★★★★★"}
        </div>
        <span className="google-review-rating-text">5.0 / 5.0</span>
      </div>

      <div className="google-review-divider" />

      <h4 className="google-review-title">{review.title}</h4>

      <div
        className="google-review-scroll"
        tabIndex={0}
        role="region"
        aria-label={`Full review by ${review.name}`}
      >
        <p>{review.text}</p>
      </div>

      <div className="google-review-footer">
        <span className="google-review-footer-mark">“</span>
        <span>Student experience</span>
        <span className="google-review-scroll-hint">
          Scroll to read
          <span aria-hidden="true"> ↓</span>
        </span>
      </div>
    </article>
  );
}

export default function Testimonials() {
  return (
    <section
      className="google-reviews-section"
      aria-labelledby="google-reviews-heading"
    >
      <div className="container google-reviews-container">
        <header className="google-reviews-heading">
          <span className="google-reviews-eyebrow">
            STORIES FROM OUR COMMUNITY
          </span>

          <h2 id="google-reviews-heading">
            Real People. <span>Real Experiences.</span>
          </h2>

          <p className="google-reviews-subtitle">
            Discover what our students have to say about their yoga journey
            in Rishikesh.
          </p>

          <div className="google-reviews-rating">
            <span className="google-reviews-rating-stars">★★★★★</span>
            <span className="google-reviews-rating-label">
              STUDENT TESTIMONIALS
            </span>
          </div>
        </header>

        <div className="google-reviews-slider-wrap">
          <Swiper
            modules={[Navigation, Pagination, Autoplay, A11y]}
            slidesPerView={3}
            spaceBetween={22}
            speed={650}
            loop
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            navigation={{
              prevEl: ".google-reviews-prev",
              nextEl: ".google-reviews-next",
            }}
            pagination={{
              el: ".google-reviews-pagination",
              clickable: true,
            }}
            breakpoints={{
              0: { slidesPerView: 1, spaceBetween: 16 },
              600: { slidesPerView: 2, spaceBetween: 18 },
              992: { slidesPerView: 3, spaceBetween: 22 },
            }}
            className="google-reviews-swiper"
          >
            {reviews.map((review, index) => (
              <SwiperSlide key={`${review.name}-${index}`}>
                <ReviewCard review={review} index={index} />
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="google-reviews-controls">
            <button
              type="button"
              className="google-reviews-arrow google-reviews-prev"
              aria-label="Previous reviews"
            >
              <ArrowLeft size={19} />
            </button>

            <div className="google-reviews-pagination" />

            <button
              type="button"
              className="google-reviews-arrow google-reviews-next"
              aria-label="Next reviews"
            >
              <ArrowRight size={19} />
            </button>
          </div>
        </div>

        <div className="google-reviews-bottom-line">
          <span />
          <p>
            Every journey is different. Every experience matters.
          </p>
          <span />
        </div>

        <div className="google-reviews-cta">
          <div>
            <span className="google-reviews-cta-eyebrow">
              YOUR YOGA JOURNEY STARTS HERE
            </span>
            <h3>Ready to create your own story?</h3>
          </div>

          <a
            href="https://share.google/GzQIqEgOiQgHHHq6Z"
            target="_blank"
            rel="noopener noreferrer"
            className="google-reviews-cta-button"
          >
            Explore Student Reviews
            <ExternalLink size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}