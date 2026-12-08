import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronRight,
  faEnvelope,
  faLocationDot,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebookF,
  faInstagram,
  faWhatsapp,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { SOCIAL_URLS } from "@/lib/social-links";
import styles from "./Footer.module.scss";

const usefulLinks = [
  { label: "About School", href: "/about-school" },
  { label: "Yoga Teachers", href: "/yoga-teachers" },
  { label: "Food & Accommodation", href: "/food-and-stay" },
  { label: "Blogs", href: "/blogs" },
  { label: "Our Gallery", href: "/gallery" },
  { label: "Payment", href: "/payment" },
  { label: "Contact Us", href: "/contact-us" },
];

const courseLinks = [
  { label: "100 Hour Yoga TTC", href: "/100-hour-yoga-teacher-training-in-rishikesh" },
  { label: "200 Hour Yoga TTC", href: "/200-hour-yoga-teacher-training-in-rishikesh" },
  { label: "300 Hour Yoga TTC", href: "/300-hour-yoga-teacher-training-in-rishikesh" },
  { label: "3 Days Yoga Retreat", href: "/3-days-yoga-retreat-in-rishikesh" },
  { label: "5 Days Yoga Retreat", href: "/5-days-yoga-retreat-in-rishikesh" },
  { label: "7 Days Yoga Retreat", href: "/7-days-yoga-retreat-in-rishikesh" },
  { label: "10 Days Yoga Retreat", href: "/10-days-yoga-retreat-in-rishikesh" },
  { label: "14 Days Yoga Retreat", href: "/14-days-yoga-retreat-in-rishikesh" },
  { label: "Sound Healing Course", href: "/sound-healing-course-in-rishikesh" },
  { label: "Ayurveda Courses", href: "/ayurveda-course-in-rishikesh" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Refund Policy", href: "/refund-policy" },
];

const socialLinks = [
  { label: "Facebook", icon: faFacebookF, href: SOCIAL_URLS.facebook },
  { label: "Instagram", icon: faInstagram, href: SOCIAL_URLS.instagram },
  { label: "YouTube", icon: faYoutube, href: SOCIAL_URLS.youtube },
  { label: "WhatsApp", icon: faWhatsapp, href: SOCIAL_URLS.whatsapp },
];

const contactItems = [
  {
    label: "Address",
    icon: faLocationDot,
    href: "https://maps.google.com/?q=Yoga+Village+Jonk+Ram+Jhula+Rishikesh+249304",
    external: true,
    text: "Yoga Village - Jonk, Ram Jhula, Swargashram, Rishikesh, Uttarakhand, India - 249304",
  },
  {
    label: "Phone",
    icon: faPhone,
    href: "tel:+918273667980",
    text: "+91 8273667980",
  },
  {
    label: "Email",
    icon: faEnvelope,
    href: "mailto:ashtangayogainrishikesh@gmail.com",
    text: "ashtangayogainrishikesh@gmail.com",
  },
];

function LinkColumn({ title, links }) {
  return (
    <div className={styles.column}>
      <h3 className={styles.sectionTitle}>{title}</h3>
      <ul className={styles.linkList}>
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href}>
              <FontAwesomeIcon
                icon={faChevronRight}
                className={styles.linkIcon}
                aria-hidden="true"
              />
              <span>{link.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.mainGrid}>
          {/* Brand */}
          <div className={`${styles.column} ${styles.brandColumn}`}>
            <Link
              href="/"
              className={styles.logoLink}
              aria-label="Ashtanga Yoga in Rishikesh home"
            >
              <img
                src="/logo.webp"
                alt="Ashtanga Yoga in Rishikesh"
                className={styles.logo}
                loading="lazy"
              />
            </Link>

            <p className={styles.description}>
              Welcome to our Ashtanga Yoga School in Rishikesh. Our journey is
              dedicated to helping you connect with your inner self through
              authentic yoga, mindfulness, and spiritual awakening.
            </p>

            <ul className={styles.socials}>
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    className={styles.socialLink}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FontAwesomeIcon icon={social.icon} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <LinkColumn title="Useful Links" links={usefulLinks} />
          <LinkColumn title="Our Courses" links={courseLinks} />

          {/* Contact */}
          <div className={styles.column}>
            <h3 className={styles.sectionTitle}>Get In Touch</h3>

            <ul className={styles.contactList}>
              {contactItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={styles.contactItem}
                    {...(item.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    <span className={styles.contactIcon} aria-hidden="true">
                      <FontAwesomeIcon icon={item.icon} />
                    </span>
                    <span className={styles.contactText}>{item.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className={styles.bottomBar}>
        <div className={`${styles.container} ${styles.bottomInner}`}>
          <p>
            &copy; {new Date().getFullYear()} Ashtanga Yoga in Rishikesh. All
            Rights Reserved.
          </p>

          <nav className={styles.legal} aria-label="Legal">
            {legalLinks.map((link) => (
              <Link key={link.label} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
