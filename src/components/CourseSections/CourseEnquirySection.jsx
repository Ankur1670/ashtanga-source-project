"use client";

import { useState } from "react";
import {
  Award,
  CalendarDays,
  Clock3,
  MapPin,
  Users,
  BedDouble,
  Sparkles,
  Send,
  UserRound,
  Mail,
  Phone,
  MessageSquare,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Leaf,
  Heart,
  Waves,
  Check,
  ShieldCheck,
  Flame,
  Mountain,
  Sun,
  Wifi,
  PersonStanding,
  Bone,
  Library,
  Presentation,
  Flower2,
  BookOpenText,
  NotebookPen,
} from "lucide-react";

import "./CourseEnquirySection.scss";

const courseOptions = [
  "100 Hour Yoga TTC",
  "200 Hour Yoga TTC",
  "300 Hour Yoga TTC",
  "Sound Healing",
  "Ayurveda",
  "3 Days Yoga Retreat",
  "5 Days Yoga Retreat",
  "7 Days Yoga Retreat",
  "10 Days Yoga Retreat",
  "14 Days Yoga Retreat",
];

const countryCodes = [
  { code: "+91", country: "India" },
  { code: "+1", country: "USA / Canada" },
  { code: "+44", country: "UK" },
  { code: "+61", country: "Australia" },
  { code: "+49", country: "Germany" },
  { code: "+33", country: "France" },
  { code: "+34", country: "Spain" },
  { code: "+39", country: "Italy" },
  { code: "+971", country: "UAE" },
  { code: "+81", country: "Japan" },
];

const defaultHighlights = [
  { title: "Free Wi-Fi", icon: Wifi },
  { title: "15 Days Accommodation", icon: BedDouble },
  { title: "Ayurveda Class", icon: Leaf },
  { title: "Ashtanga Yoga Class", icon: UserRound },
  { title: "Hatha Yoga Class", icon: Heart },
  { title: "Singing Bowl Meditation", icon: Waves },
  { title: "Ayurveda Cooking Class", icon: BookOpen },
  { title: "Kundalini Yoga", icon: Sparkles },
  { title: "Jal Neti", icon: Waves },
  { title: "Pranayama", icon: Heart },
  { title: "Herbal + Organic Tea", icon: Leaf },
  { title: "3 Times Meals", icon: CheckCircle2 },
];

// Facts about the location (from the course FAQ)
const rishikeshFacts = [
  {
    title: "Banks of the Ganga",
    text: "Start your mornings beside the holy river",
    icon: Waves,
  },
  {
    title: "Himalayan Foothills",
    text: "Fresh mountain air and green hills",
    icon: Mountain,
  },
  {
    title: "Ganga Aarti",
    text: "Evening ceremony at the ghats",
    icon: Flame,
  },
  {
    title: "Best Seasons",
    text: "Feb to Apr and Sep to Nov",
    icon: Sun,
  },
];

// Icons for the hour breakdown. A page passes the key as a string.
const hourIcons = {
  asana: PersonStanding,
  anatomy: Bone,
  humanities: Library,
  teaching: Presentation,
  classes: Flower2,
  study: BookOpenText,
  assignment: NotebookPen,
};
export default function CourseEnquirySection({
  course = {},
  onSubmit,
}) {
  const {
    description = [
      "Our 100 hour yoga teacher training course in Rishikesh is a 15 day residential course for people who want to learn yoga in the right way. Our yoga teacher training course in Rishikesh, India takes place at our school, near the Ganga River in peaceful surroundings. You live at our school, practice every day and study Ashtanga Vinyasa, Hatha yoga, pranayama, meditation, philosophy and anatomy. We teach yoga since 2017 and all our teachers are RYT certified from yoga alliance.",
      "You can join as a beginner. You can also join if you already practice and want to learn teaching methodology. The fee is $549 per person in a double sharing room and $649 in a private room.",
    ],
    duration = "15 Days",
    dates = "3rd & 15th of Every Month",
    level = "Beginners",
    certification = "School Certificate",
    privatePrice = "649",
    sharedPrice = "549",
    currency = "$",
    location = "Rishikesh, India",
    address = "Jonk, Ram Jhula, Swargashram",
    highlights = defaultHighlights,
    defaultCourse = "100 Hour Yoga TTC",
    hourBreakdown = null,
    showHighlights = true,
    showRishikesh = true,
    showPricing = true,
    // a page can show course packages instead of the two room prices:
    // [{ name, caption, price, badge }]
    packages = null,
    packagesTitle = "Choose Your Course",
    packagesNote = "Fees are per student.",
    // buttons shown right under the paragraph (for example Apply Now and WhatsApp Us)
    heroActions = null,
    stats: statsOverride = null,
    pricingOnly = false,
    leftTop = null,
    leftBottom = null,
  } = course;

  // The accommodation choice is two hidden radio buttons (see the top of the
  // section). The price cards and the form buttons are labels for them, so
  // both places always stay in sync, even before JavaScript has loaded.

  // idle | sending | success | error
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const handleSubmit = async (event) => {
    if (onSubmit) {
      onSubmit(event);
      return;
    }

    // Default: send the enquiry to /send-enquiry.php (PHPMailer on the server).
    event.preventDefault();
    const form = event.currentTarget;
    setStatus({ state: "sending", message: "" });

    try {
      const response = await fetch("/send-enquiry.php", {
        method: "POST",
        body: new FormData(form),
      });
      const result = await response.json();

      if (result.ok) {
        form.reset();
        setStatus({ state: "success", message: result.message });
      } else {
        setStatus({ state: "error", message: result.message });
      }
    } catch {
      setStatus({
        state: "error",
        message:
          "Sorry, your message could not be sent. Please try again or WhatsApp us.",
      });
    }
  };

  // description can be one string (blank line = new paragraph) or an array
  const paragraphs = Array.isArray(description)
    ? description
    : String(description).split(/\n\s*\n/);

  // a page can pass its own four facts: [{ label, value, icon }], where icon is
  // one of: duration, start, level, certificate, practice
  const statIcons = {
    duration: Clock3,
    start: CalendarDays,
    level: Users,
    certificate: Award,
    practice: Flower2,
  };

  const stats = statsOverride
    ? statsOverride.map((item) => ({
        ...item,
        icon: statIcons[item.icon] || Clock3,
      }))
    : [
        { label: "Duration", value: duration, icon: Clock3 },
        { label: "Starts", value: dates, icon: CalendarDays },
        { label: "Level", value: level, icon: Users },
        { label: "Certificate", value: certification, icon: Award },
      ];

  const rooms = [
    {
      id: "shared",
      name: "Shared Room",
      caption: "Double sharing",
      price: sharedPrice,
      icon: Users,
      badge: "BEST PRICE",
    },
    {
      id: "private",
      name: "Private Room",
      caption: "Just for you",
      price: privatePrice,
      icon: BedDouble,
    },
  ];

  return (
    <section className="course-enquiry-section">
      {/* The real accommodation choice. Cards and form buttons point here. */}
      {rooms.map(({ id, name }) => (
        <input
          key={id}
          className="ce-room-radio"
          type="radio"
          name="accommodation"
          id={`ce-room-${id}`}
          value={name}
          form="ce-enquiry-form"
          defaultChecked={id === "shared"}
        />
      ))}

      <div className="container">
        {/* align-items-stretch keeps the right column sticky */}
        <div className="row g-4 align-items-stretch">
          {/* LEFT: COURSE CONTENT */}
          <div className="col-lg-7">
            <div className="ce-content">
              {/* a page can put its own design above and below the price block */}
              {pricingOnly && leftTop}

              {!pricingOnly && (
              <>
              {/* HERO */}
              <header className="ce-hero ce-reveal">
                <svg
                  className="ce-lotus"
                  viewBox="0 0 200 200"
                  aria-hidden="true"
                >
                  <g transform="translate(100 100)">
                    <circle r="94" />
                    <circle r="72" />
                    {[0, 45, 90, 135].map((deg) => (
                      <ellipse
                        key={deg}
                        rx="16"
                        ry="66"
                        transform={`rotate(${deg})`}
                      />
                    ))}
                    <circle r="9" className="ce-lotus-core" />
                  </g>
                </svg>

                <span className="ce-eyebrow">
                  <span className="ce-eyebrow-line" />
                  EXPLORE THE PROGRAM
                </span>

                <div className="ce-hero-text">
                  {paragraphs.map((text, i) => (
                    <p className="ce-description" key={i}>
                      {text}
                    </p>
                  ))}
                  {heroActions && (
                    <div className="ce-hero-actions">{heroActions}</div>
                  )}
                </div>
              </header>

              {/* STATS (floating over the hero) */}
              <div className="ce-stats ce-reveal">
                {stats.map(({ label, value, icon: Icon }) => (
                  <div className="ce-stat" key={label}>
                    <span className="ce-stat-icon">
                      <Icon size={19} />
                    </span>
                    <div>
                      <small>{label}</small>
                      <strong>{value}</strong>
                    </div>
                  </div>
                ))}
              </div>

              </>
              )}

              {/* PRICING (click a card to pre-fill the form; a page can turn this off with showPricing: false) */}
              {showPricing && (
              <div className="ce-pricing ce-reveal">
                <div className="ce-block-head">
                  <div>
                    <span className="ce-block-eyebrow">
                      COURSE INVESTMENT
                    </span>
                    <h3>{packages ? packagesTitle : "Choose Your Stay"}</h3>
                  </div>

                  <span className="ce-location-pill">
                    <MapPin size={13} />
                    {location}
                  </span>
                </div>

                {packages ? (
                  <div
                    className={`ce-price-grid ce-price-grid--packages ce-price-grid--p${packages.length}`}
                  >
                    {packages.map(({ name, caption, price, note, badge }) => (
                      <div
                        key={name}
                        className="ce-price-card ce-price-card--static"
                      >
                        {badge && (
                          <span className="ce-price-badge">{badge}</span>
                        )}

                        <span className="ce-price-top">
                          <span className="ce-price-icon">
                            <Clock3 size={20} />
                          </span>

                          <span className="ce-price-info">
                            <span className="ce-price-name">{name}</span>
                            <span className="ce-price-caption">
                              {caption}
                            </span>
                          </span>
                        </span>

                        <span className="ce-price-row">
                          <span className="ce-price-amount">
                            {currency}
                            {price}
                          </span>
                          <span className="ce-price-per">/ student</span>
                        </span>

                        {note && (
                          <span className="ce-price-line">{note}</span>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                <div className="ce-price-grid">
                  {rooms.map(
                    ({ id, name, caption, price, icon: Icon, badge }) => (
                      <label
                        key={id}
                        htmlFor={`ce-room-${id}`}
                        data-room={id}
                        className="ce-price-card"
                      >
                        {badge && (
                          <span className="ce-price-badge">{badge}</span>
                        )}

                        <span className="ce-price-top">
                          <span className="ce-price-icon">
                            <Icon size={20} />
                          </span>

                          <span className="ce-price-info">
                            <span className="ce-price-name">{name}</span>
                            <span className="ce-price-caption">
                              {caption}
                            </span>
                          </span>

                          <span className="ce-price-check">
                            <Check size={13} strokeWidth={3} />
                          </span>
                        </span>

                        <span className="ce-price-row">
                          <span className="ce-price-amount">
                            {currency}
                            {price}
                          </span>
                          <span className="ce-price-per">/ person</span>
                        </span>
                      </label>
                    )
                  )}
                </div>
                )}

                <p className="ce-price-note">
                  <ShieldCheck size={15} />
                  {packages
                    ? packagesNote
                    : "Your selection fills the enquiry form automatically."}
                </p>
              </div>
              )}

              {pricingOnly && leftBottom}

              {!pricingOnly && (
              <>
              {/* HIGHLIGHTS (a page can turn this off with showHighlights: false) */}
              {showHighlights && (
              <div className="ce-highlights ce-reveal">
                <div className="ce-block-head ce-block-head--simple">
                  <span className="ce-highlights-icon">
                    <GraduationCap size={22} />
                  </span>
                  <div>
                    <span className="ce-block-eyebrow">
                      YOUR LEARNING EXPERIENCE
                    </span>
                    <h3>Course Highlights</h3>
                  </div>
                </div>

                <div className="ce-chip-grid">
                  {highlights.map((item, index) => {
                    const HighlightIcon = item.icon || CheckCircle2;

                    return (
                      <div
                        className="ce-chip"
                        key={`${item.title}-${index}`}
                      >
                        <span className="ce-chip-icon">
                          <HighlightIcon size={16} />
                        </span>
                        <span>{item.title}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              )}

              {/* HOUR BREAKDOWN (only when the page passes hourBreakdown) */}
              {hourBreakdown?.items?.length > 0 && (
                <div className="ce-hours ce-reveal">
                  <div className="ce-block-head">
                    <div>
                      <span className="ce-block-eyebrow">
                        YOUR COURSE STRUCTURE
                      </span>
                      <h3>Hour Breakdown</h3>
                    </div>

                    <span className="ce-location-pill">
                      <Clock3 size={13} />
                      {hourBreakdown.total} Hours Total
                    </span>
                  </div>

                  <div
                    className="ce-hours-split"
                    role="img"
                    aria-label={`${hourBreakdown.total} hours split into ${hourBreakdown.items.length} parts`}
                  >
                    {hourBreakdown.items.map((item) => (
                      <span
                        key={item.title}
                        style={{ flexGrow: Number(item.hours) }}
                      />
                    ))}
                  </div>

                  <div
                    className={`ce-hours-grid${
                      hourBreakdown.items.length % 2 === 1
                        ? " ce-hours-grid--odd"
                        : ""
                    }`}
                  >
                    {hourBreakdown.items.map((item) => {
                      const HourIcon = hourIcons[item.icon] || Clock3;
                      const share = Math.round(
                        (Number(item.hours) / Number(hourBreakdown.total)) *
                          100
                      );

                      return (
                        <div className="ce-hours-card" key={item.title}>
                          <div className="ce-hours-top">
                            <span className="ce-hours-icon">
                              <HourIcon size={26} strokeWidth={1.6} />
                            </span>
                            <div className="ce-hours-num">
                              <strong>{item.hours}</strong>
                              <small>HOURS</small>
                            </div>
                          </div>

                          <h4>{item.title}</h4>
                          {item.note && (
                            <p className="ce-hours-note">{item.note}</p>
                          )}

                          {item.tags?.length > 0 && (
                            <div className="ce-hours-tags">
                              {item.tags.map((tag) => (
                                <span key={tag}>{tag}</span>
                              ))}
                            </div>
                          )}

                          <span
                            className="ce-hours-bar"
                            title={`${share}% of the course`}
                          >
                            <i style={{ width: `${share}%` }} />
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
              {/* RISHIKESH (no images, pure design; a page can turn this off with showRishikesh: false) */}
              {showRishikesh && (
              <div className="ce-rishikesh ce-reveal">
                <span className="ce-rk-glow" aria-hidden="true" />

                <div className="ce-rk-head">
                  <span className="ce-rk-pin">
                    <MapPin size={24} />
                  </span>

                  <div>
                    <span className="ce-block-eyebrow">
                      YOUR YOGA JOURNEY BEGINS HERE
                    </span>
                    <h3>{location}</h3>
                  </div>
                </div>

                <p className="ce-rk-text">
                  Learn, practise and experience traditional yoga in
                  the foothills of the Himalayas.
                </p>

                <span className="ce-rk-address">
                  <MapPin size={13} />
                  {address}
                </span>

                <div className="ce-rk-facts">
                  {rishikeshFacts.map(
                    ({ title: t, text, icon: Icon }, i) => (
                      <div className="ce-rk-fact" key={t}>
                        <span className="ce-rk-num" aria-hidden="true">
                          0{i + 1}
                        </span>
                        <span className="ce-rk-fact-icon">
                          <Icon size={19} />
                        </span>
                        <div>
                          <h4>{t}</h4>
                          <p>{text}</p>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
              )}

              </>
              )}
            </div>
          </div>

          {/* RIGHT: ALWAYS-STICKY QUICK ENQUIRY */}
          <div className="col-lg-5 ce-form-column">
            <div className="ce-form-sticky">
              <div className="ce-form-card">
                <div className="ce-form-head">
                  <div className="ce-form-title">
                    <span className="ce-form-icon">
                      <MessageSquare size={18} />
                    </span>
                    <div>
                      <h3>
                        Quick <em>Enquiry</em>
                      </h3>
                      <p>We reply within 24 hours.</p>
                    </div>
                  </div>

                  <span className="ce-status">
                    <span />
                    ADMISSIONS OPEN
                  </span>
                </div>

                <form id="ce-enquiry-form" className="ce-form" onSubmit={handleSubmit}>
                  <div className="row g-2">
                    {/* FIRST NAME */}
                    <div className="col-6">
                      <label htmlFor="firstName">First Name *</label>
                      <div className="ce-field">
                        <UserRound size={15} />
                        <input
                          id="firstName"
                          name="firstName"
                          type="text"
                          placeholder="First name"
                          autoComplete="given-name"
                          required
                        />
                      </div>
                    </div>

                    {/* LAST NAME */}
                    <div className="col-6">
                      <label htmlFor="lastName">Last Name *</label>
                      <div className="ce-field">
                        <UserRound size={15} />
                        <input
                          id="lastName"
                          name="lastName"
                          type="text"
                          placeholder="Last name"
                          autoComplete="family-name"
                          required
                        />
                      </div>
                    </div>

                    {/* EMAIL */}
                    <div className="col-12">
                      <label htmlFor="email">Email Address *</label>
                      <div className="ce-field">
                        <Mail size={15} />
                        <input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="you@example.com"
                          autoComplete="email"
                          required
                        />
                      </div>
                    </div>

                    {/* MOBILE */}
                    <div className="col-12">
                      <label htmlFor="mobile">Mobile Number *</label>
                      <div className="ce-phone">
                        <select
                          name="countryCode"
                          aria-label="Country calling code"
                          defaultValue="+91"
                        >
                          {countryCodes.map((item) => (
                            <option key={item.code} value={item.code}>
                              {item.code} {item.country}
                            </option>
                          ))}
                        </select>

                        <div className="ce-field">
                          <Phone size={15} />
                          <input
                            id="mobile"
                            name="mobile"
                            type="tel"
                            placeholder="Mobile number"
                            autoComplete="tel-national"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    {/* GENDER */}
                    <div className="col-6">
                      <label htmlFor="gender">Gender *</label>
                      <select
                        className="ce-select"
                        id="gender"
                        name="gender"
                        defaultValue=""
                        required
                      >
                        <option value="" disabled>
                          Select
                        </option>
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                        <option value="Other">Other</option>
                        <option value="Prefer not to say">
                          Prefer not to say
                        </option>
                      </select>
                    </div>

                    {/* COURSE */}
                    <div className="col-6">
                      <label htmlFor="course">Course *</label>
                      <select
                        className="ce-select"
                        id="course"
                        name="course"
                        defaultValue={defaultCourse}
                        required
                      >
                        {courseOptions.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* ACCOMMODATION (segmented control) */}
                    <div className="col-12">
                      <label id="room-label">Accommodation *</label>

                      <div
                        className="ce-segment"
                        role="group"
                        aria-labelledby="room-label"
                      >
                        {rooms.map(({ id, name }) => (
                          <label
                            key={id}
                            htmlFor={`ce-room-${id}`}
                            data-room={id}
                            className="ce-seg-opt"
                          >
                            {id === "shared" ? (
                              <Users size={14} />
                            ) : (
                              <BedDouble size={14} />
                            )}
                            {name}
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* MESSAGE */}
                    <div className="col-12">
                      <label htmlFor="message">Your Message</label>
                      <div className="ce-field ce-textarea">
                        <MessageSquare size={15} />
                        <textarea
                          id="message"
                          name="message"
                          rows="2"
                          placeholder="Write your message here..."
                        />
                      </div>
                    </div>

                    {/* SUBMIT */}
                    <div className="col-12">
                      {/* Spam trap: hidden from visitors, bots fill it in */}
                      <input
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        style={{ position: "absolute", left: "-9999px" }}
                      />

                      <button
                        className="ce-submit"
                        type="submit"
                        disabled={status.state === "sending"}
                      >
                        <span>
                          {status.state === "sending"
                            ? "Sending..."
                            : "Submit Enquiry"}
                        </span>
                        <Send size={16} />
                      </button>

                      {status.message && (
                        <p
                          role="status"
                          className="ce-form-note"
                          style={{
                            color:
                              status.state === "success"
                                ? "#2f7d4f"
                                : "#b3261e",
                            fontWeight: 600,
                          }}
                        >
                          {status.message}
                        </p>
                      )}

                      <p className="ce-form-note">
                        <ShieldCheck size={13} />
                        Your details are safe with us. Our team is
                        happy to help.
                      </p>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}