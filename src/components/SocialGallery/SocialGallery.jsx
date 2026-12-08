import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import "./SocialGallery.scss";

function InstagramIcon({ size = 20, className = "" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle
        cx="17.5"
        cy="6.5"
        r="1"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

const galleryItems = [
  {
    image: "/images/reel-thumb-1.webp",
    alt: "Opening Ceremony Hawan",
    href: "https://www.instagram.com/reel/DayEsNqzX6l/?igsh=czJmdjV1enlzcGQ1",
    tall: true,
  },
  {
    image: "/images/insta-post-1.webp",
    alt: "Group During Opening Ceremony",
    href: "https://www.instagram.com/p/DWCNwtOCUTR/?igsh=M3M3d2d3cXBmd2lz",
  },
  {
    image: "/images/insta-post-2.webp",
    alt: "Pranayama Session",
    href: "https://www.instagram.com/p/DWEnUWdkfKQ/?igsh=MXA5bXYwMDVnN2M2MQ==",
  },
  {
    image: "/images/insta-post-3.webp",
    alt: "Kunjapuri Temple Visit",
    href: "https://www.instagram.com/p/DWJ5BUGCVxX/?igsh=bzdqNWp5cHB1ODQw",
  },
  {
    image: "/images/reel-thumb-2.webp",
    alt: "Student Testimonial",
    href: "https://www.instagram.com/reel/DbEJc25zs-x/?igsh=MTkza2dwMWVqdDV1dw==",
    tall: true,
  },
  {
    image: "/images/insta-post-4.webp",
    alt: "Ashtanga Yoga Practice By A Group",
    href: "https://www.instagram.com/p/DWPEVJFiXuG/?igsh=MXA4ZDlvYWt2Zjlqbg==",
  },
  {
    image: "/images/insta-post-5.webp",
    alt: "Ganga Aarti Experience",
    href: "https://www.instagram.com/p/DWRoibciRLA/?igsh=enIzbGVuY3R0YTAy",
  },
  {
    image: "/images/insta-post-6.webp",
    alt: "Adjustment & Alignment Guidance",
    href: "https://www.instagram.com/p/DWUKN9HEzd7/?igsh=ZXI4dGd3c2gxOG81",
  },
  {
    image: "/images/insta-post-7.webp",
    alt: "Hatha Yoga Practice",
    href: "https://www.instagram.com/p/DWHTaC-CQjQ/?igsh=MWU5Nms5bTRkcXFreA==",
  },
  {
    image: "/images/insta-post-8.webp",
    alt: "Group During Closing Ceremony",
    href: "https://www.instagram.com/p/DX2D5YcCYqU/?igsh=MTVudno0NG12dGZsaQ==",
  },
];

function GalleryItem({ item, index }) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`social-gallery__item${
        item.tall ? " social-gallery__item--tall" : ""
      }`}
      aria-label={`View ${item.alt} on Instagram`}
    >
      <Image
        src={item.image}
        alt={item.alt}
        fill
        sizes="(max-width: 575px) 33vw, (max-width: 991px) 33vw, 18vw"
        className="social-gallery__image"
      />

      <span className="social-gallery__overlay" aria-hidden="true">
        <span className="social-gallery__overlay-icon">
          <InstagramIcon size={23} />
        </span>

        <span className="social-gallery__overlay-text">
          View on Instagram
        </span>
      </span>
    </a>
  );
}

export default function SocialGallery() {
  return (
    <section
      className="social-gallery"
      aria-labelledby="social-gallery-title"
    >
      <span className="social-gallery__ambient" aria-hidden="true">
        <span className="social-gallery__ambient-circle social-gallery__ambient-circle--one" />
        <span className="social-gallery__ambient-circle social-gallery__ambient-circle--two" />
      </span>

      <div className="container social-gallery__container">
        <div className="row align-items-center social-gallery__row">
          {/* Left content */}
          <div className="col-lg-5 col-md-12">
            <div className="social-gallery__content">
              <span className="social-gallery__eyebrow">
                <span className="social-gallery__eyebrow-dot" />
                Follow Our Journey
              </span>

              <h2
                className="social-gallery__title"
                id="social-gallery-title"
              >
                Instagram &amp; <span>Social Community</span>
              </h2>

              <p>
                Stay connected with{" "}
                <strong>Ashtanga Yoga In Rishikesh</strong> through
                our official Instagram community. Explore authentic
                moments from our Yoga Teacher Training courses,
                Ashtanga practice sessions, meditation classes,
                workshops, Himalayan excursions, Ganga Aarti, and the
                vibrant yogic lifestyle in the spiritual capital of
                yoga, Rishikesh.
              </p>

              <p>
                We regularly share student experiences, inspiring
                transformations, behind-the-scenes moments, wellness
                tips, yoga philosophy, Ayurveda insights, and
                highlights from our 100, 200, 300, and 500 Hour Yoga
                Teacher Training programs. Follow our journey and
                discover what makes learning yoga in Rishikesh a
                truly life-changing experience.
              </p>

              <p className="social-gallery__closing">
                Join our growing global yoga community and experience
                the authentic spirit of Ashtanga Yoga—one post, one
                practice, and one transformation at a time.
              </p>

              <div className="social-gallery__actions">
                <a
                  href="https://www.instagram.com/ashtangayogainrishikesh?igsh=MXM3cnppYWI4bzIwag=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-gallery__button"
                >
                  <span className="social-gallery__button-icon">
                    <InstagramIcon size={19} />
                  </span>

                  <span>Instagram</span>

                  <ArrowUpRight
                    className="social-gallery__button-arrow"
                    size={16}
                  />
                </a>

                <span className="social-gallery__community-note">
                  <span className="social-gallery__community-dot" />
                  Join our growing yoga community
                </span>
              </div>
            </div>
          </div>

          {/* Right image gallery */}
          <div className="col-lg-7 col-md-12">
            <div className="social-gallery__gallery-wrap">
              <div className="social-gallery__grid">
                {galleryItems.map((item, index) => (
                  <GalleryItem
                    item={item}
                    index={index}
                    key={item.alt}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}