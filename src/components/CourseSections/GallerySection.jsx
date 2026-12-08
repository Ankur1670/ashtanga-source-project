"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import "./GallerySection.scss";

/*
  GALLERY SECTION  (100 hour page)
  --------------------------------
  - Big photo on the left changes by itself (a slideshow) and goes through
    ALL photos in the list. The small photos at the bottom are the same
    photos, in the same order.
  - 4 photos on the right (the 2nd, 3rd, 4th and 5th in the list below).
  - Small photos in a row at the bottom. Click any photo to show it big.

  TO CHANGE PHOTOS: edit the list below. Put each file name between quotes,
  separated by commas. The files live in the folder  public/images/
  The first photo is shown first. Use at least 5 photos.
*/
const PHOTOS = [
  "gallary-100-hour-1.webp",
  "gallary-100-hour-2.webp",
  "gallary-100-hour-3.webp",
  "gallary-100-hour-4.webp",
  "gallary-100-hour-5.webp",
  "gallary-100-hour-6.webp",
  "gallary-100-hour-7.webp",
  "gallary-100-hour-8.webp",
  "gallary-100-hour-9.webp",
  "gallary-yoga-retreat-1.webp",
  "gallary-yoga-retreat-2.webp",
  "gallary-yoga-retreat-3.webp",
  "gallary-yoga-retreat-4.webp",
  "gallary-yoga-retreat-5.webp",
  "gallary-yoga-retreat-6.webp",
  "gallary-yoga-retreat-7.webp",
  "gallary-yoga-retreat-8.webp",
  "gallary-yoga-retreat-9.webp",
];

// the 4 fixed photos on the right = list positions 1, 2, 3, 4
const TILE_POSITIONS = [1, 2, 3, 4];

const SLIDE_MS = 4000; // how long each big photo stays (milliseconds)
const srcOf = (file) => `/images/${file}`;
const altOf = (index) =>
  `Ashtanga Yoga School in Rishikesh, photo ${index + 1}`;

export default function GallerySection({ photos = PHOTOS }) {
  const total = photos.length;
  // active = the photo that was chosen (highlighted in the small row)
  // shown  = the photo in the big box. It changes only after the new photo
  //          has finished loading, so the big box is never empty.
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);
  const [round, setRound] = useState(0); // bumps on a click: restarts the clock
  const stripRef = useRef(null);

  // a click shows that photo and
  // restarts the 4 second clock, so the photo you chose stays a full time.
  const choose = (getIndex) => {
    setActive((current) => (getIndex(current) + total) % total);
    setRound((r) => r + 1);
  };
  const show = (index) => choose(() => index);

  // SLIDESHOW: every SLIDE_MS the photo moves to the next one, goes through
  // ALL photos, then starts again from the first. It never pauses.
  useEffect(() => {
    const clock = window.setInterval(() => {
      setActive((current) => (current + 1) % total);
    }, SLIDE_MS);

    return () => window.clearInterval(clock);
  }, [round]);

  // load the chosen photo first, then show it in the big box
  useEffect(() => {
    let cancelled = false;
    const photo = new window.Image();

    const done = () => {
      if (!cancelled) setShown(active);
    };

    photo.onload = done;
    photo.onerror = done;
    photo.src = srcOf(photos[active]);

    // if a photo is very slow, show it anyway after 3 seconds
    const slow = window.setTimeout(done, 3000);

    return () => {
      cancelled = true;
      window.clearTimeout(slow);
    };
  }, [active]);

  // warm up the photo that comes next, so the change is instant
  useEffect(() => {
    const upcoming = new window.Image();
    upcoming.src = srcOf(photos[(active + 1) % total]);
  }, [active]);

  // keep the small photo row following the big photo.
  // (scrolls only the row itself, never the page)
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = strip?.children[active];

    if (!strip || !thumb) return;

    strip.scrollTo({
      left: thumb.offsetLeft - (strip.clientWidth - thumb.clientWidth) / 2,
      behavior: "smooth",
    });
  }, [active]);

  return (
    <section className="gal-section" aria-label="Photo gallery">
      <div className="container gal-wrap">
        <div className="gal-grid">
          {/* ---------- BIG PHOTO (slideshow) ---------- */}
          <div className="gal-stage">
            <div className="gal-frame" key={shown}>
              {/* plain img on purpose: it is the file the code preloads */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={srcOf(photos[shown])}
                alt={altOf(shown)}
                className="gal-main-img"
                decoding="async"
              />
            </div>

            <span className="gal-shade" aria-hidden="true" />

            {/* time bar: fills while the photo is shown. it only decorates,
                the timer above is what changes the photo. */}
            <div className="gal-progress" aria-hidden="true">
              <span key={`${active}-${round}`} />
            </div>
          </div>

          {/* ---------- 4 PHOTOS ON THE RIGHT ---------- */}
          {TILE_POSITIONS.map((position) => (
            <button
              type="button"
              key={position}
              className="gal-tile"
              data-current={active === position}
              onClick={() => show(position)}
              aria-label={`Show photo ${position + 1} large`}
            >
              <Image
                src={srcOf(photos[position])}
                alt={altOf(position)}
                fill
                sizes="(min-width: 992px) 25vw, 50vw"
              />
              <span className="gal-tile-ring" aria-hidden="true" />
            </button>
          ))}
        </div>

        {/* ---------- SMALL PHOTOS ROW ---------- */}
        <div className="gal-strip" ref={stripRef}>
          {photos.map((file, index) => (
            <button
              type="button"
              key={file}
              className="gal-thumb"
              data-current={active === index}
              onClick={() => show(index)}
              aria-label={`Show photo ${index + 1}`}
              aria-current={active === index}
            >
              <Image
                src={srcOf(file)}
                alt=""
                fill
                sizes="140px"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
