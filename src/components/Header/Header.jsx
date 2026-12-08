
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationDot,
  faPhoneVolume,
  faEnvelope,
  faChevronDown,
  faXmark,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebookF,
  faInstagram,
  faYoutube,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";

import { SOCIAL_URLS } from "@/lib/social-links";
import styles from "./Header.module.scss";

const NAV_ITEMS = [
  { label: "Home", href: "/", type: "link" },
  {
    label: "About",
    href: "/about-school",
    type: "dropdown",
    columns: [
      [
        {
          label: "About School",
          href: "/about-school",
        },
        {
          label: "Yoga Teachers",
          href: "/yoga-teachers",
        },
        {
          label: "Food & Accommodation",
          href: "/food-and-stay",
        },
      ],
      [
        {
          label: "Our Gallery",
          href: "/gallery",
        },
        {
          label: "Payment",
          href: "/payment",
        },
        {
          label: "Contact Us",
          href: "/contact-us",
        },
      ],
    ],
  },
  {
    label: "Yoga Courses",
    href: "#courses",
    type: "dropdown",
    columns: [
      [
        {
          label: "100 Hour Yoga TTC",
          href: "/100-hour-yoga-teacher-training-in-rishikesh",
        },
        {
          label: "200 Hour Yoga TTC",
          href: "/200-hour-yoga-teacher-training-in-rishikesh",
        },
        {
          label: "300 Hour Yoga TTC",
          href: "/300-hour-yoga-teacher-training-in-rishikesh",
        },
      ],
      [
        {
          label: "Sound Healing Course",
          href: "/sound-healing-course-in-rishikesh",
        },
        {
          label: "Ayurveda Course",
          href: "/ayurveda-course-in-rishikesh",
        },
      ],
    ],
  },
  {
    label: "Yoga Retreat",
    href: "#retreats",
    type: "dropdown",
    columns: [
      [
        {
          label: "3 Days Yoga Retreat",
          href: "/3-days-yoga-retreat-in-rishikesh",
        },
        {
          label: "5 Days Yoga Retreat",
          href: "/5-days-yoga-retreat-in-rishikesh",
        },
        {
          label: "7 Days Yoga Retreat",
          href: "/7-days-yoga-retreat-in-rishikesh",
        },
      ],
      [
        {
          label: "10 Days Yoga Retreat",
          href: "/10-days-yoga-retreat-in-rishikesh",
        },
        {
          label: "14 Days Yoga Retreat",
          href: "/14-days-yoga-retreat-in-rishikesh",
        },
      ],
    ],
  },
  {
    label: "Sound Healing",
    href: "/sound-healing-course-in-rishikesh",
    type: "link",
  },
  { label: "Blogs", href: "/blogs", type: "link" },
  { label: "Dates & Rates", href: "/payment", type: "link" },
];

const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: SOCIAL_URLS.facebook,
    icon: faFacebookF,
  },
  {
    label: "Instagram",
    href: SOCIAL_URLS.instagram,
    icon: faInstagram,
  },
  {
    label: "YouTube",
    href: SOCIAL_URLS.youtube,
    icon: faYoutube,
  },
  {
    label: "WhatsApp",
    href: SOCIAL_URLS.whatsapp,
    icon: faWhatsapp,
  },
];

function MegaMenu({ item, onNavigate }) {
  return (
    <div className={styles.megaMenu}>
      <div className={styles.megaColumns}>
        {item.columns.map((column, columnIndex) => (
          <ul
            className={styles.megaColumn}
            key={`${item.label}-${columnIndex}`}
          >
            {column.map((subItem, itemIndex) => (
              <li key={subItem.label}>
                <Link
                  href={subItem.href}
                  className={styles.megaLink}
                  onClick={(event) => onNavigate(item.label, event)}
                >
                  <span className={styles.megaLinkNumber}>
                    {String(columnIndex * 3 + itemIndex + 1).padStart(2, "0")}
                  </span>

                  <span className={styles.megaLinkText}>
                    {subItem.label}
                  </span>

                  <FontAwesomeIcon
                    icon={faArrowRight}
                    className={styles.megaArrow}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  // desktop: the dropdown that was just used for a click. It stays hidden
  // until the pointer leaves it, even though the pointer is still over it.
  const [closedDropdown, setClosedDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateScrolled = () => {
      rafId = 0;
      const y = window.scrollY;
      // Hysteresis prevents sticky-header height change (44px) from oscillating near threshold.
      setScrolled((prev) => (prev ? y > 16 : y > 80));
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrolled);
      }
    };

    updateScrolled();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setActiveDropdown(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    setActiveDropdown(null);
  };

  // A desktop dropdown link or heading was clicked: take the focus off it
  // (the menu also opens on focus) and keep the dropdown hidden while the
  // pointer is still over it.
  const handleNavigate = (label, event) => {
    event?.currentTarget?.blur();
    setClosedDropdown(label);
    closeMenu();
  };

  const toggleDropdown = (label) => {
    setActiveDropdown((current) =>
      current === label ? null : label
    );
  };

  return (
    <header
      className={`${styles.header} ${scrolled ? styles.scrolled : ""
        }`}
    >
      {/* Top contact bar */}
      <div className={styles.topBar}>
        <div className={`container ${styles.topBarInner}`}>
          <div className={styles.contactDetails}>
            <a
              href="https://maps.google.com/?q=Yoga+Village+Jonk+Ram+Jhula+Rishikesh"
              target="_blank"
              rel="noreferrer"
              className={`${styles.contactItem} ${styles.locationItem}`}
            >
              <FontAwesomeIcon icon={faLocationDot} aria-hidden="true" />
              <span>
                Yoga Village - Jonk, Ram Jhula, Swargashram,
                Rishikesh, Uttarakhand
              </span>
            </a>

            <a
              href="tel:+918273667980"
              className={styles.contactItem}
            >
              <FontAwesomeIcon icon={faPhoneVolume} aria-hidden="true" />
              <span>+91 8273667980</span>
            </a>

            <a
              href="mailto:ashtangayogainrishikesh@gmail.com"
              className={`${styles.contactItem} ${styles.emailItem}`}
            >
              <FontAwesomeIcon icon={faEnvelope} aria-hidden="true" />
              <span>ashtangayogainrishikesh@gmail.com</span>
            </a>
          </div>

          <div className={styles.socialLinks} aria-label="Social media">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className={styles.socialLink}
              >
                <FontAwesomeIcon icon={social.icon} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <div className={styles.navBar}>
        <div className={`container ${styles.navInner}`}>
          <Link
            href="/"
            className={styles.logo}
            aria-label="Ashtanga Yoga in Rishikesh home"
            onClick={closeMenu}
          >
            <Image
              src="/logo.webp"
              alt="Ashtanga Yoga in Rishikesh"
              width={270}
              height={90}
              priority
              sizes="270px"
              className={styles.logoImage}
            />
          </Link>

          {/* Desktop navigation */}
          <nav
            className={styles.desktopNavigation}
            aria-label="Main navigation"
          >
            <ul className={styles.navList}>
              {NAV_ITEMS.map((item) => (
                <li
                  key={item.label}
                  className={`${styles.navItem} ${item.type === "dropdown" ? styles.hasDropdown : ""
                    } ${closedDropdown === item.label ? styles.dropdownClosed : ""}`}
                  onMouseLeave={() =>
                    setClosedDropdown((current) =>
                      current === item.label ? null : current
                    )
                  }
                >
                  <div className={styles.navHeading}>
                    <Link
                      href={item.href}
                      className={styles.navLink}
                      onClick={
                        item.type === "dropdown"
                          ? (event) => handleNavigate(item.label, event)
                          : undefined
                      }
                    >
                      {item.label}
                    </Link>

                    {item.type === "dropdown" && (
                      <button
                        type="button"
                        className={styles.dropdownToggle}
                        aria-label={`Toggle ${item.label} menu`}
                        aria-expanded={activeDropdown === item.label}
                        onClick={() => toggleDropdown(item.label)}
                      >
                        <FontAwesomeIcon
                          icon={faChevronDown}
                          aria-hidden="true"
                        />
                      </button>
                    )}
                  </div>

                  {item.type === "dropdown" && (
                    <MegaMenu
                      item={item}
                      onNavigate={handleNavigate}
                    />
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <Link
            href="/enroll-now"
            className={`btn-vt ${styles.desktopEnroll}`}
          >
            Enroll Now
          </Link>

          {/* Mobile hamburger */}
          <button
            type="button"
            className={`${styles.mobileToggle} ${menuOpen ? styles.mobileToggleActive : ""
              }`}
            onClick={() => setMenuOpen((current) => !current)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <span className={styles.toggleLine} />
            <span className={styles.toggleLine} />
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      <button
        type="button"
        className={`${styles.mobileOverlay} ${menuOpen ? styles.mobileOverlayVisible : ""
          }`}
        aria-label="Close navigation menu"
        tabIndex={menuOpen ? 0 : -1}
        onClick={closeMenu}
      />

      {/* Mobile drawer */}
      <nav
        id="mobile-navigation"
        className={`${styles.mobileNavigation} ${menuOpen ? styles.mobileNavigationOpen : ""
          }`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className={styles.mobilePanelHeader}>
          <Link
            href="/"
            onClick={closeMenu}
            className={styles.mobileLogo}
          >
            <Image
              src="/logo.webp"
              alt="Ashtanga Yoga in Rishikesh"
              width={230}
              height={77}
              sizes="230px"
            />
          </Link>

          <button
            type="button"
            className={styles.mobileClose}
            onClick={closeMenu}
            aria-label="Close navigation"
          >
            <FontAwesomeIcon icon={faXmark} aria-hidden="true" />
          </button>
        </div>

        <div className={styles.mobileMenuContent}>
          <ul className={styles.mobileNavList}>
            {NAV_ITEMS.map((item) => {
              const expanded = activeDropdown === item.label;

              return (
                <li
                  key={item.label}
                  className={styles.mobileNavItem}
                >
                  {item.type === "link" ? (
                    <Link
                      href={item.href}
                      className={styles.mobileNavLink}
                      onClick={closeMenu}
                    >
                      {item.label}
                      <FontAwesomeIcon
                        icon={faArrowRight}
                        aria-hidden="true"
                        className={styles.mobileItemArrow}
                      />
                    </Link>
                  ) : (
                    <>
                      <div className={styles.mobileDropdownHeading}>
                        <Link
                          href={item.href}
                          className={styles.mobileNavLink}
                          onClick={closeMenu}
                        >
                          {item.label}
                        </Link>

                        <button
                          type="button"
                          className={`${styles.mobileDropdownToggle} ${expanded
                              ? styles.mobileDropdownToggleActive
                              : ""
                            }`}
                          aria-label={`Toggle ${item.label} submenu`}
                          aria-expanded={expanded}
                          onClick={() => toggleDropdown(item.label)}
                        >
                          <FontAwesomeIcon
                            icon={faChevronDown}
                            aria-hidden="true"
                          />
                        </button>
                      </div>

                      <div
                        className={`${styles.mobileSubmenu} ${expanded ? styles.mobileSubmenuOpen : ""
                          }`}
                        aria-hidden={!expanded}
                        inert={!expanded}
                      >
                        <div className={styles.mobileSubmenuInner}>
                          {item.columns.flat().map((subItem, index) => (
                            <Link
                              href={subItem.href}
                              key={subItem.label}
                              className={styles.mobileSubmenuLink}
                              onClick={closeMenu}
                              style={{ "--item-index": index }}
                            >
                              <span className={styles.mobileSubmenuText}>
                                {subItem.label}
                              </span>

                              <FontAwesomeIcon
                                icon={faArrowRight}
                                aria-hidden="true"
                                className={styles.mobileItemArrow}
                              />
                            </Link>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </li>
              );
            })}
          </ul>

          <Link
            href="/enroll-now"
            className={`btn-vt ${styles.mobileEnroll}`}
            onClick={closeMenu}
          >
            Enroll Now
          </Link>

          <div className={styles.mobileContact}>
            <a href="tel:+918273667980">
              <FontAwesomeIcon
                icon={faPhoneVolume}
                aria-hidden="true"
              />
              +91 8273667980
            </a>

            <a href="mailto:ashtangayogainrishikesh@gmail.com">
              <FontAwesomeIcon
                icon={faEnvelope}
                aria-hidden="true"
              />
              Email Our Team
            </a>
          </div>

          <div className={styles.mobileSocialLinks}>
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
              >
                <FontAwesomeIcon
                  icon={social.icon}
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
