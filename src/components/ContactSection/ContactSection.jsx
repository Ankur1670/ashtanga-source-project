
"use client";

import "./ContactSection.scss";

const contactDetails = [
  {
    title: "Address",
    icon: "location",
    description: (
      <>
        Yoga Village - Jonk, Ram Jhula, Swargashram, Rishikesh,
        Uttarakhand, India - 249304
      </>
    ),
    href: "https://maps.google.com/?q=Yoga+Village+Jonk+Ram+Jhula+Rishikesh",
  },
  {
    title: "Mail",
    icon: "mail",
    description: "ashtangayogainrishikesh@gmail.com",
    href: "mailto:ashtangayogainrishikesh@gmail.com",
  },
  {
    title: "Phone Number",
    icon: "phone",
    description: "+91 8273667980",
    href: "tel:+918273667980",
  },
  {
    title: "Courses",
    icon: "book",
    description:
      "100 Hour YTTC, 200 Hour YTTC, 300 Hour YTTC, Yoga Retreat",
    href: "/100-hour-yoga-teacher-training-in-rishikesh",
  },
];

function ContactIcon({ name }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (name) {
    case "location":
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M12 2.5a7 7 0 0 0-7 7c0 5.1 7 12 7 12s7-6.9 7-12a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
        </svg>
      );

    case "mail":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      );

    case "phone":
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M6.6 2.8 9.3 2a1.6 1.6 0 0 1 1.9 1l1.2 3.1a1.6 1.6 0 0 1-.4 1.8L10.3 9.6a14.2 14.2 0 0 0 4.1 4.1l1.7-1.7a1.6 1.6 0 0 1 1.8-.4l3.1 1.2a1.6 1.6 0 0 1 1 1.9l-.8 2.7a2.4 2.4 0 0 1-2.4 1.7A16.8 16.8 0 0 1 2.9 5.2a2.4 2.4 0 0 1 1.7-2.4Z" />
        </svg>
      );

    case "book":
      return (
        <svg {...common}>
          <path d="M12 7v14" />
          <path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H12v16H5.5A2.5 2.5 0 0 0 3 21.5Z" />
          <path d="M21 5.5A2.5 2.5 0 0 0 18.5 3H12v16h6.5a2.5 2.5 0 0 1 2.5 2.5Z" />
        </svg>
      );

    case "lotus":
      return (
        <svg {...common}>
          <path d="M12 20c-4.8 0-8.5-2.7-9.5-7.1C6.5 12.7 9.5 14.9 12 20Z" />
          <path d="M12 20c4.8 0 8.5-2.7 9.5-7.1C17.5 12.7 14.5 14.9 12 20Z" />
          <path d="M12 20c-3.4-4-3.7-8.8 0-13.5 3.7 4.7 3.4 9.5 0 13.5Z" />
          <path d="M3 12.9C2.5 9.2 5 6.8 8.3 7.4" />
          <path d="M21 12.9c.5-3.7-2-6.1-5.3-5.5" />
        </svg>
      );

    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3 20 6v5c0 5-3.4 8.2-8 10-4.6-1.8-8-5-8-10V6Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );

    case "support":
      return (
        <svg {...common}>
          <path d="M4 13v-2a8 8 0 0 1 16 0v2" />
          <path d="M4 13h3v6H6a2 2 0 0 1-2-2Z" />
          <path d="M20 13h-3v6h1a2 2 0 0 0 2-2Z" />
          <path d="M17 19a5 5 0 0 1-5 2" />
        </svg>
      );

    case "arrow":
      return (
        <svg {...common}>
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      );

    case "send":
      return (
        <svg {...common}>
          <path d="m22 2-7 20-4-9-9-4Z" />
          <path d="M22 2 11 13" />
        </svg>
      );

    default:
      return null;
  }
}

function ContactCard({ item, index }) {
  return (
    <a
      className="contact-info-card"
      href={item.href}
      target={item.icon === "location" ? "_blank" : undefined}
      rel={item.icon === "location" ? "noreferrer" : undefined}
    >
      <span className="contact-info-card__icon">
        <ContactIcon name={item.icon} />
      </span>

      <span className="contact-info-card__body">
        <span className="contact-info-card__title">
          {item.title}
        </span>
        <span className="contact-info-card__description">
          {item.description}
        </span>
      </span>

      <span className="contact-info-card__arrow">
        <ContactIcon name="arrow" />
      </span>

      <span className="contact-info-card__index">
        0{index + 1}
      </span>
    </a>
  );
}

export default function ContactSection() {
  function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    const firstName = data.get("firstName")?.toString().trim() || "";
    const lastName = data.get("lastName")?.toString().trim() || "";
    const email = data.get("email")?.toString().trim() || "";
    const phone = data.get("phone")?.toString().trim() || "";
    const message = data.get("message")?.toString().trim() || "";

    const subject = encodeURIComponent(
      `Contact enquiry from ${firstName} ${lastName}`.trim()
    );

    const body = encodeURIComponent(
      `Name: ${firstName} ${lastName}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:ashtangayogainrishikesh@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <section className="contact-section">
      <div className="contact-section__container">
        <header className="contact-section__header">
          <span className="contact-section__eyebrow">
            <span className="contact-section__eyebrow-icon">
              <ContactIcon name="mail" />
            </span>
            CONTACT US
          </span>

          <h2>
            Connect With <em>Our Yoga School Team</em>
          </h2>

          <p>
            Have a question about your yoga journey? We are here to
            help you find the right path.
          </p>
        </header>

        <div className="contact-section__details">
          {contactDetails.map((item, index) => (
            <ContactCard
              key={item.title}
              item={item}
              index={index}
            />
          ))}
        </div>

        <div className="contact-panel">
          <aside className="contact-panel__aside">
            <div className="contact-panel__decor contact-panel__decor--one" />
            <div className="contact-panel__decor contact-panel__decor--two" />

            <span className="contact-panel__lotus">
              <ContactIcon name="lotus" />
            </span>

            <span className="contact-panel__eyebrow">
              WE WOULD LOVE TO HEAR FROM YOU
            </span>

            <h3>
              Get in touch
              <br />
              with us
            </h3>

            <p className="contact-panel__intro">
              We’re here to assist you on your yoga journey. Fill out
              the form and our team will get back to you soon.
            </p>

            <div className="contact-panel__benefits">
              <div className="contact-panel__benefit">
                <span>
                  <ContactIcon name="support" />
                </span>
                <p>Quick Response</p>
              </div>

              <div className="contact-panel__benefit">
                <span>
                  <ContactIcon name="support" />
                </span>
                <p>Friendly Support</p>
              </div>

              <div className="contact-panel__benefit">
                <span>
                  <ContactIcon name="shield" />
                </span>
                <p>Your Data Is Safe</p>
              </div>
            </div>

            <div className="contact-panel__bottom">
              <span>ASHTANGA YOGA</span>
              <span>RISHIKESH, INDIA</span>
            </div>
          </aside>

          <div className="contact-panel__form-wrap">
            <div className="contact-panel__form-heading">
              <span>LET’S BEGIN A CONVERSATION</span>
              <h3>Send us a message</h3>
              <p>Fields marked with * are required.</p>
            </div>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >
              <div className="contact-form__row">
                <div className="contact-form__field">
                  <label htmlFor="contact-first-name">
                    First Name <span>*</span>
                  </label>
                  <input
                    id="contact-first-name"
                    name="firstName"
                    type="text"
                    placeholder="Enter first name"
                    autoComplete="given-name"
                    required
                  />
                </div>

                <div className="contact-form__field">
                  <label htmlFor="contact-last-name">
                    Last Name
                  </label>
                  <input
                    id="contact-last-name"
                    name="lastName"
                    type="text"
                    placeholder="Enter last name"
                    autoComplete="family-name"
                  />
                </div>
              </div>

              <div className="contact-form__row contact-form__row--email-phone">
                <div className="contact-form__field">
                  <label htmlFor="contact-email">
                    Email <span>*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="example@example.com"
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="contact-form__field">
                  <label htmlFor="contact-phone">
                    Phone Number <span>*</span>
                  </label>

                  <div className="contact-form__phone">
                    <span className="contact-form__country">
                      +91
                    </span>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      placeholder="Enter phone number"
                      autoComplete="tel-national"
                      inputMode="tel"
                      pattern="[0-9+\-\s()]{7,15}"
                      title="Enter a valid phone number"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="contact-form__field">
                <label htmlFor="contact-message">
                  Type a question
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Write your message here..."
                  rows={4}
                  required
                />
              </div>

              <div className="contact-form__submit-wrap">
                <button
                  className="contact-form__submit"
                  type="submit"
                >
                  <ContactIcon name="send" />
                  <span>Submit</span>
                  <ContactIcon name="arrow" />
                </button>
              </div>

              <p className="contact-form__privacy">
                <ContactIcon name="shield" />
                Your enquiry is treated with care and privacy.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
