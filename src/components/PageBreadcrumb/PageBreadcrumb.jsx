
import Image from "next/image";
import Link from "next/link";
import { Home, ChevronRight } from "lucide-react";
import styles from "./PageBreadcrumb.module.scss";

export default function PageBreadcrumb({
  title,
  image,
  breadcrumbs = [],
  fit = "cover",
  imagePosition = "center",
}) {
  return (
    <section
      className={styles.breadcrumb}
      aria-labelledby="page-breadcrumb-title"
    >
      <div className={styles.background}>
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className={`${styles.backgroundImage} ${
            fit === "contain" ? styles.imageContain : ""
          }`}
          style={{ objectPosition: imagePosition }}
        />
      </div>

      <div className={styles.overlay} />
      <div className={styles.ambientGlow} />

      <div className={`container ${styles.container}`}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            ASHTANGA YOGA IN RISHIKESH
          </span>

          <h1 id="page-breadcrumb-title">{title}</h1>

          <div className={styles.titleAccent}>
            <span />
          </div>

          <nav
            className={styles.navigation}
            aria-label="Breadcrumb"
          >
            <Link href="/" className={styles.homeLink}>
              <Home size={15} strokeWidth={2.2} />
              <span>Home</span>
            </Link>

            {breadcrumbs.map((item, index) => {
              const isCurrent =
                index === breadcrumbs.length - 1;

              return (
                <span
                  className={styles.crumb}
                  key={`${item.label}-${index}`}
                >
                  <ChevronRight
                    size={14}
                    className={styles.separator}
                  />

                  {item.href && !isCurrent ? (
                    <Link href={item.href}>{item.label}</Link>
                  ) : (
                    <span
                      aria-current={isCurrent ? "page" : undefined}
                    >
                      {item.label}
                    </span>
                  )}
                </span>
              );
            })}
          </nav>
        </div>
      </div>

      <span className={styles.decorativeRing} aria-hidden="true" />
      <span className={styles.decorativeLine} aria-hidden="true" />
      <div className={styles.bottomLine} />
    </section>
  );
}
