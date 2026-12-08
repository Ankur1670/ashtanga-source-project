import Image from "next/image";
import Link from "next/link";
import { PiFlowerLotusDuotone, PiPhoneCallDuotone } from "react-icons/pi";
import "./CtaSection.scss";

/* ---------- Call to action with a photo background ----------
   Props (every page gives its own text and photo):
   image    - photo in public/images, e.g. "/images/yoga-journey-bg.webp"
   position - where the photo is focused, e.g. "center 60%"
   eyebrow  - small label above the heading
   title    - heading text before the orange part
   accent   - orange italic part of the heading
   text     - one short paragraph
   bookHref - where "Book Now" goes (the enquiry form on the same page)
------------------------------------------------------------- */
export default function CtaSection({
  image = "/images/yoga-journey-bg.webp",
  position = "center",
  eyebrow,
  title,
  accent,
  text,
  bookHref = "#ce-enquiry-form",
}) {
  return (
    <section className="cs-cta">
      <Image
        src={image}
        alt=""
        fill
        sizes="100vw"
        className="cs-cta__photo"
        style={{ objectPosition: position }}
      />
      <div className="cs-cta__shade" aria-hidden="true" />
      <span className="cs-cta__ring cs-cta__ring--one" aria-hidden="true" />
      <span className="cs-cta__ring cs-cta__ring--two" aria-hidden="true" />

      <div className="container cs-cta__inner">
        <div className="cs-cta__content">
          <span className="cs-cta__eyebrow">
            <PiFlowerLotusDuotone aria-hidden="true" />
            {eyebrow}
          </span>

          <h2 className="cs-cta__title">
            {title} <em>{accent}</em>
          </h2>

          <p className="cs-cta__text">{text}</p>

          <div className="cs-cta__actions">
            <a href={bookHref} className="btn-vt">
              Book Now
            </a>
            <Link href="/contact-us" className="btn-vt btn-vt--light">
              <PiPhoneCallDuotone aria-hidden="true" />
              &nbsp;Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
