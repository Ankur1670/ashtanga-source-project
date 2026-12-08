
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./Preloader.module.scss";

const MIN_DISPLAY_MS = 0;
const EXIT_DURATION_MS = 200;
const MAX_DISPLAY_MS = 120;

const PARTICLES = Array.from({ length: 12 }, (_, index) => ({
  id: index,
  left: `${7 + ((index * 23) % 86)}%`,
  top: `${10 + ((index * 17) % 80)}%`,
  delay: `${index * -0.31}s`,
}));

export default function Preloader() {
  const [hiding, setHiding] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    let finishTimer;
    let removeTimer;
    let cancelled = false;
    let finished = false;

    const start = Date.now();

    const finish = () => {
      if (cancelled || finished) return;

      finished = true;

      const wait = Math.max(
        0,
        MIN_DISPLAY_MS - (Date.now() - start)
      );

      finishTimer = window.setTimeout(() => {
        if (cancelled) return;

        setHiding(true);

        removeTimer = window.setTimeout(() => {
          if (!cancelled) {
            setRemoved(true);
          }
        }, EXIT_DURATION_MS);
      }, wait);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }

    // Safety net: never block the page, even if "load" is slow or never fires
    // (slow images/video, dev server, embedded preview frames).
    const fallbackTimer = window.setTimeout(finish, MAX_DISPLAY_MS);

    return () => {
      cancelled = true;

      window.removeEventListener("load", finish);
      window.clearTimeout(fallbackTimer);
      window.clearTimeout(finishTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (removed) return null;

  return (
    <div
      className={`${styles.preloader} ${
        hiding ? styles.hide : ""
      }`}
      role="status"
      aria-live="polite"
      aria-label="Loading Ashtanga Yoga in Rishikesh"
      aria-hidden={hiding}
    >
      <div className={styles.backgroundGlow} aria-hidden="true" />

      <div className={styles.particles} aria-hidden="true">
        {PARTICLES.map((particle) => (
          <span
            key={particle.id}
            className={styles.particle}
            style={{
              "--particle-left": particle.left,
              "--particle-top": particle.top,
              "--particle-delay": particle.delay,
            }}
          />
        ))}
      </div>

      <div className={styles.content}>
        <div className={styles.logoStage}>
          <div className={styles.outerRing} />
          <div className={styles.middleRing} />
          <div className={styles.innerRing} />

          <span className={styles.orbitDot} aria-hidden="true" />
          <span
            className={styles.orbitDotSecondary}
            aria-hidden="true"
          />

          <div className={styles.logoFrame}>
            <Image
              src="/preloader.png"
              alt="Ashtanga Yoga in Rishikesh"
              width={220}
              height={220}
              sizes="(max-width: 480px) 135px, (max-width: 768px) 154px, 174px"
              className={styles.logoImage}
            />
          </div>

          <span
            className={`${styles.corner} ${styles.cornerTopLeft}`}
          />
          <span
            className={`${styles.corner} ${styles.cornerTopRight}`}
          />
          <span
            className={`${styles.corner} ${styles.cornerBottomLeft}`}
          />
          <span
            className={`${styles.corner} ${styles.cornerBottomRight}`}
          />
        </div>

        <div className={styles.brandBlock}>
          <p className={styles.eyebrow}>
            YOUR JOURNEY WITHIN
          </p>

          <p className={styles.brand}>
            Ashtanga Yoga
          </p>

          <p className={styles.location}>
            <span />
            IN RISHIKESH
            <span />
          </p>
        </div>

        <div className={styles.loadingBlock}>
          <div className={styles.loadingText}>
            <span>Preparing your experience</span>

            <span
              className={styles.loadingDots}
              aria-hidden="true"
            >
              <i />
              <i />
              <i />
            </span>
          </div>

          <div className={styles.progressTrack}>
            <span className={styles.progressFill} />
          </div>

          <p className={styles.mantra}>
            Breathe in. Be present. Begin.
          </p>
        </div>
      </div>

      <div className={styles.bottomAccent} aria-hidden="true" />
    </div>
  );
}
