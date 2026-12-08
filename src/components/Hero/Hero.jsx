"use client";

import { useEffect, useState } from "react";
import styles from "./Hero.module.scss";

export default function Hero() {
  const [loadVideo, setLoadVideo] = useState(false);

  useEffect(() => {
    const start = () => setLoadVideo(true);
    if (document.readyState === "complete") {
      const id = window.setTimeout(start, 50);
      return () => window.clearTimeout(id);
    }
    window.addEventListener("load", start, { once: true });
    const fallback = window.setTimeout(start, 1200);
    return () => {
      window.removeEventListener("load", start);
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <section
      className={styles.hero}
      aria-label="Ashtanga Yoga video banner"
    >
      <video
        className={styles.video}
        poster="/images/about-banner.webp"
        autoPlay
        muted
        loop
        playsInline
        preload={loadVideo ? "metadata" : "none"}
        aria-hidden="true"
      >
        {loadVideo && <source src="/banner-video.mp4" type="video/mp4" />}
        Your browser does not support HTML video.
      </video>
    </section>
  );
}
