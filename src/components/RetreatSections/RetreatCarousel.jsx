"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  PiCaretLeftBold,
  PiCaretRightBold,
  PiMapPinDuotone,
} from "react-icons/pi";
import "./Retreat.scss";

/* ---------- Photo carousel (left side of the enquiry section) ----------
   Props:
   slides   - [{ src, alt, position? }]  (photos in public/images)
   label    - text on the glass pill, e.g. "Rishikesh, India"
   interval - milliseconds each photo stays (default 4800)
   It moves by itself, pauses while the mouse is over it, and can be moved
   with the arrows, the small photos, or a swipe on a phone. When the visitor
   has "reduce motion" on, it does not move by itself.
---------------------------------------------------------------------- */
export default function RetreatCarousel({
  slides = [],
  label = "",
  interval = 4800,
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  const [touchX, setTouchX] = useState(null);
  const count = slides.length;

  const go = (i) => setIndex((i + count) % count);

  // visitors who asked for less motion get no automatic sliding
  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    setStill(q.matches);
    const on = (e) => setStill(e.matches);
    q.addEventListener("change", on);
    return () => q.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    if (paused || still || count < 2) return undefined;
    const t = setTimeout(() => setIndex((i) => (i + 1) % count), interval);
    return () => clearTimeout(t);
  }, [index, paused, still, count, interval]);

  if (!count) return null;

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <div
      className="rt-gallery"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="rt-gallery__stage"
        role="group"
        aria-roledescription="carousel"
        aria-label="Retreat photos"
        onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX === null) return;
          const dx = e.changedTouches[0].clientX - touchX;
          if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
          setTouchX(null);
        }}
      >
        {slides.map((s, i) => (
          <figure
            key={s.src}
            className={`rt-gallery__slide${i === index ? " is-active" : ""}`}
            aria-hidden={i !== index}
          >
            <Image
              src={s.src}
              alt={s.alt || ""}
              fill
              priority={i === 0}
              sizes="(max-width: 991px) 100vw, 640px"
              style={{ objectFit: "cover", objectPosition: s.position || "center" }}
            />
          </figure>
        ))}

        <div className="rt-gallery__shade" aria-hidden="true" />

        <button
          type="button"
          className="rt-gallery__arrow rt-gallery__arrow--prev"
          aria-label="Previous photo"
          onClick={() => go(index - 1)}
        >
          <PiCaretLeftBold />
        </button>
        <button
          type="button"
          className="rt-gallery__arrow rt-gallery__arrow--next"
          aria-label="Next photo"
          onClick={() => go(index + 1)}
        >
          <PiCaretRightBold />
        </button>

        <div className="rt-gallery__meta">
          <span className="rt-gallery__pill">
            <PiMapPinDuotone aria-hidden="true" />
            {label}
          </span>
          <span className="rt-gallery__count" aria-live="polite">
            <b>{pad(index + 1)}</b> / {pad(count)}
          </span>
        </div>

        {/* fills while the photo is on screen, then the next photo comes */}
        {!still && count > 1 && (
          <span className="rt-gallery__bar" aria-hidden="true">
            <i
              key={`${index}-${paused}`}
              style={{
                animationDuration: `${interval}ms`,
                animationPlayState: paused ? "paused" : "running",
              }}
            />
          </span>
        )}
      </div>

      <div className="rt-gallery__thumbs">
        {slides.map((s, i) => (
          <button
            type="button"
            key={s.src}
            className={i === index ? "is-active" : ""}
            aria-label={`Show photo ${i + 1} of ${count}`}
            aria-current={i === index}
            onClick={() => go(i)}
          >
            <Image
              src={s.src}
              alt=""
              fill
              sizes="110px"
              style={{ objectFit: "cover", objectPosition: s.position || "center" }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
