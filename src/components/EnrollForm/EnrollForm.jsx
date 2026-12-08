"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BedDouble,
  CalendarCheck,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Globe,
  Home,
  Leaf,
  Mail,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  UserRound,
  Users,
  VenetianMask,
  Flower2,
  Megaphone,
  Layers,
} from "lucide-react";
import {
  COUNTRIES,
  EXPERIENCE,
  GENDERS,
  HEARD_FROM,
  PROGRAM_TYPES,
  formatStay,
  getBatches,
  getYears,
  toISO,
} from "./enroll-data";
import "./EnrollForm.scss";

const STEPS = [
  { label: "Contact Info", title: "Tell us about you", icon: UserRound },
  { label: "Course Details", title: "Choose your course", icon: CalendarCheck },
  { label: "Final Step", title: "Almost done", icon: Sparkles },
];

// These facts are taken from the site's own pages.
const PERKS = [
  {
    icon: Award,
    title: "RYT Certified Teachers",
    text: "Learn from teachers certified by Yoga Alliance.",
  },
  {
    icon: Leaf,
    title: "Fees Include",
    text: "Tuition, accommodation, three daily sattvic meals and course materials.",
  },
  {
    icon: Flower2,
    title: "Teaching Since 2017",
    text: "Our school is near the Ganga River in peaceful surroundings.",
  },
  {
    icon: Clock3,
    title: "We Reply Within 24 Hours",
    text: "Our team is happy to help with dates and rooms.",
  },
];

const INITIAL = {
  fullName: "",
  email: "",
  phone: "",
  country: "",
  gender: "",
  type: "",
  program: "",
  year: "",
  batch: "",
  checkIn: "",
  room: "",
  experience: "",
  heard: "",
  message: "",
  website: "", // spam trap, must stay empty
};

// what must be cleared when a choice above it changes
const RESETS = {
  type: ["program", "year", "batch", "checkIn", "room"],
  program: ["year", "batch", "checkIn"],
  year: ["batch"],
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* One labelled field: icon on the left, optional arrow for dropdowns */
function Field({ id, label, icon: Icon, error, full, select, children }) {
  return (
    <div className={`en-field${full ? " en-full" : ""}${error ? " has-error" : ""}`}>
      <label htmlFor={id}>{label}</label>
      <div className="en-control">
        {Icon && <Icon className="en-control__icon" size={17} aria-hidden="true" />}
        {children}
        {select && (
          <ChevronDown className="en-control__arrow" size={17} aria-hidden="true" />
        )}
      </div>
      {error && <span className="en-error">{error}</span>}
    </div>
  );
}

export default function EnrollForm() {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState({ state: "idle", message: "" });

  // Buttons on other pages link here as /enroll-now/?type=ttc&program=100
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const typeId = query.get("type");
    const found = PROGRAM_TYPES.find((item) => item.id === typeId);
    if (!found) return;

    const programId = query.get("program");
    const chosen = found.programs.find((item) => item.id === programId);
    setValues((old) => ({
      ...old,
      type: found.id,
      program: chosen ? chosen.id : "",
    }));
  }, []);

  const type = PROGRAM_TYPES.find((item) => item.id === values.type);
  const program = type?.programs.find((item) => item.id === values.program);
  const isBatches = type?.mode === "batches";
  const years = isBatches ? getYears(program) : [];
  const batches =
    isBatches && values.year ? getBatches(program, Number(values.year)) : [];
  const stay =
    !isBatches && program && values.checkIn
      ? formatStay(values.checkIn, program.days)
      : null;

  const change = (event) => {
    const { name, value } = event.target;
    setValues((old) => {
      const next = { ...old, [name]: value };
      (RESETS[name] || []).forEach((key) => {
        next[key] = "";
      });
      return next;
    });
    setErrors((old) => ({ ...old, [name]: "" }));
  };

  const validate = (index) => {
    const found = {};

    if (index === 0) {
      if (!values.fullName.trim()) found.fullName = "Full name is required.";
      if (!EMAIL.test(values.email.trim())) found.email = "Valid email is required.";
      if (values.phone.replace(/\D/g, "").length < 7) found.phone = "Phone number is required.";
      if (!values.country) found.country = "Country is required.";
      if (!values.gender) found.gender = "Gender is required.";
    }

    if (index === 1) {
      if (!values.type) found.type = "Please select a program type.";
      if (values.type && !values.program) found.program = "Please select a program.";
      if (program && isBatches) {
        if (!values.year) found.year = "Please select a year.";
        if (values.year && !values.batch) found.batch = "Please select batch dates.";
      }
      if (program && !isBatches) {
        if (!values.checkIn) found.checkIn = "Please select your check-in date.";
        else if (values.checkIn < toISO(new Date())) found.checkIn = "Check-in date cannot be in the past.";
      }
      if (program && !values.room) found.room = "Accommodation is required.";
    }

    if (index === 2) {
      if (!values.heard) found.heard = "Please select an option.";
    }

    setErrors(found);
    return Object.keys(found).length === 0;
  };

  const next = () => {
    if (validate(step)) setStep(step + 1);
  };

  const back = () => {
    setErrors({});
    setStep(step - 1);
  };

  const submit = async (event) => {
    event.preventDefault();
    if (step < 2) {
      next();
      return;
    }
    if (!validate(2)) return;

    const dates = isBatches
      ? values.batch
      : `Check-in: ${stay.checkIn} | Check-out: ${stay.checkOut}`;

    const body = new FormData();
    body.append("fullName", values.fullName);
    body.append("email", values.email);
    body.append("phone", values.phone);
    body.append("country", values.country);
    body.append("gender", values.gender);
    body.append("programType", type.label);
    body.append("program", program.label);
    body.append("dates", dates);
    body.append("accommodation", values.room);
    body.append("experience", values.experience);
    body.append("heard", values.heard);
    body.append("message", values.message);
    body.append("website", values.website);

    setStatus({ state: "sending", message: "" });

    try {
      const response = await fetch("/send-enrollment.php", {
        method: "POST",
        body,
      });
      const result = await response.json();

      if (result.ok) {
        setStatus({ state: "success", message: result.message });
        setValues(INITIAL);
        setStep(0);
      } else {
        setStatus({ state: "error", message: result.message });
      }
    } catch {
      setStatus({
        state: "error",
        message:
          "Sorry, your form could not be sent. Please try again or WhatsApp us.",
      });
    }
  };

  const sending = status.state === "sending";
  const current = STEPS[step];
  const roomIcon = (name) =>
    name === "Private Room" ? BedDouble : name === "Without Stay" ? Home : Users;

  return (
    <section className="en-section">
      <span className="en-blob en-blob--one" aria-hidden="true" />
      <span className="en-blob en-blob--two" aria-hidden="true" />

      <div className="container">
        <header className="en-head">
          <span className="en-eyebrow">
            <span className="en-eyebrow__dot" />
            Admissions Open
          </span>
          <h2>
            Reserve Your Seat – <em>Yoga TTC in Rishikesh</em>
          </h2>
          <p>Namaste! Fill this compact form to start your yoga journey.</p>
        </header>

        <div className="en-layout">
          {/* ---------- FORM ---------- */}
          <div className="en-card">
            {status.state === "success" ? (
              <div className="en-done" role="status">
                <span className="en-done__badge">
                  <CheckCircle2 size={44} />
                </span>
                <h3>Thank You!</h3>
                <p>{status.message}</p>
                <button
                  type="button"
                  className="en-btn en-btn--orange"
                  onClick={() => setStatus({ state: "idle", message: "" })}
                >
                  Send Another Form
                </button>
              </div>
            ) : (
              <>
                <ol
                  className="en-steps"
                  aria-label="Form steps"
                  style={{ "--progress": `${step * 50}%` }}
                >
                  {STEPS.map((item, index) => (
                    <li
                      key={item.label}
                      className={
                        index === step ? "is-active" : index < step ? "is-done" : ""
                      }
                      aria-current={index === step ? "step" : undefined}
                    >
                      <span className="en-steps__num">
                        {index < step ? <Check size={16} /> : index + 1}
                      </span>
                      <span className="en-steps__label">{item.label}</span>
                    </li>
                  ))}
                </ol>

                <form onSubmit={submit} noValidate>
                  <div className="en-pane" key={step}>
                    <div className="en-pane__head">
                      <h3>{current.title}</h3>
                      <span>
                        Step {step + 1} of {STEPS.length}
                      </span>
                    </div>

                    {Object.keys(errors).some((key) => errors[key]) && (
                      <p className="en-alert" role="alert">
                        Please fill in all required fields
                      </p>
                    )}

                    {/* STEP 1 */}
                    {step === 0 && (
                      <div className="en-grid">
                        <Field id="fullName" label="Full Name *" icon={UserRound} error={errors.fullName} full>
                          <input id="fullName" name="fullName" type="text" autoComplete="name" placeholder="Your full name" value={values.fullName} onChange={change} />
                        </Field>

                        <Field id="email" label="Email *" icon={Mail} error={errors.email}>
                          <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={change} />
                        </Field>

                        <Field id="phone" label="Phone / WhatsApp *" icon={Phone} error={errors.phone}>
                          <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+91 98765 43210" value={values.phone} onChange={change} />
                        </Field>

                        <Field id="country" label="Country *" icon={Globe} error={errors.country} select>
                          <select id="country" name="country" value={values.country} onChange={change}>
                            <option value="">Select Country</option>
                            {COUNTRIES.map((item) => (
                              <option key={item} value={item}>{item}</option>
                            ))}
                          </select>
                        </Field>

                        <Field id="gender" label="Gender *" icon={VenetianMask} error={errors.gender} select>
                          <select id="gender" name="gender" value={values.gender} onChange={change}>
                            <option value="">Select Gender</option>
                            {GENDERS.map((item) => (
                              <option key={item} value={item}>{item}</option>
                            ))}
                          </select>
                        </Field>
                      </div>
                    )}

                    {/* STEP 2 */}
                    {step === 1 && (
                      <div className="en-grid">
                        <Field id="type" label="Program Type *" icon={Layers} error={errors.type} select>
                          <select id="type" name="type" value={values.type} onChange={change}>
                            <option value="">Select program type</option>
                            {PROGRAM_TYPES.map((item) => (
                              <option key={item.id} value={item.id}>{item.label}</option>
                            ))}
                          </select>
                        </Field>

                        <Field id="program" label="Select Program *" icon={Flower2} error={errors.program} select>
                          <select id="program" name="program" value={values.program} onChange={change} disabled={!type}>
                            <option value="">{type ? "Select program" : "Select program type first"}</option>
                            {type?.programs.map((item) => (
                              <option key={item.id} value={item.id}>{item.label}</option>
                            ))}
                          </select>
                        </Field>

                        {isBatches && (
                          <>
                            <Field id="year" label="Select Year *" icon={CalendarDays} error={errors.year} select>
                              <select id="year" name="year" value={values.year} onChange={change} disabled={!program}>
                                <option value="">{program ? "Select year" : "Select program first"}</option>
                                {years.map((item) => (
                                  <option key={item} value={item}>{item}</option>
                                ))}
                              </select>
                            </Field>

                            <Field id="batch" label="Preferred Check-in & Check-out Dates *" icon={CalendarCheck} error={errors.batch} select>
                              <select id="batch" name="batch" value={values.batch} onChange={change} disabled={!values.year}>
                                <option value="">{values.year ? "Select batch dates" : "Select year first"}</option>
                                {batches.map((item) => (
                                  <option key={item} value={item}>{item}</option>
                                ))}
                              </select>
                            </Field>
                          </>
                        )}

                        {!isBatches && (
                          <>
                            <Field id="checkIn" label="Preferred Check-in Date *" icon={CalendarDays} error={errors.checkIn}>
                              <input
                                id="checkIn"
                                name="checkIn"
                                type="date"
                                min={toISO(new Date())}
                                value={values.checkIn}
                                onChange={change}
                                disabled={!program}
                              />
                            </Field>

                            <Field id="checkOut" label="Check-out Date" icon={CalendarCheck}>
                              <input
                                id="checkOut"
                                type="text"
                                readOnly
                                value={stay ? stay.checkOut : ""}
                                placeholder={program ? "Select check-in date" : "Select program first"}
                              />
                            </Field>
                          </>
                        )}

                        <div className={`en-field en-full${errors.room ? " has-error" : ""}`}>
                          <span className="en-legend" id="room-label">Accommodation *</span>
                          {program ? (
                            <div className="en-rooms" role="radiogroup" aria-labelledby="room-label">
                              {type.rooms.map((name) => {
                                const RoomIcon = roomIcon(name);
                                return (
                                  <label
                                    key={name}
                                    className={`en-room${values.room === name ? " is-on" : ""}`}
                                  >
                                    <input
                                      type="radio"
                                      name="room"
                                      value={name}
                                      checked={values.room === name}
                                      onChange={change}
                                    />
                                    <span className="en-room__icon">
                                      <RoomIcon size={20} />
                                    </span>
                                    <span className="en-room__name">{name}</span>
                                    <span className="en-room__tick">
                                      <Check size={14} />
                                    </span>
                                  </label>
                                );
                              })}
                            </div>
                          ) : (
                            <p className="en-hint">Select program first</p>
                          )}
                          {errors.room && <span className="en-error">{errors.room}</span>}
                        </div>
                      </div>
                    )}

                    {/* STEP 3 */}
                    {step === 2 && (
                      <div className="en-grid">
                        <div className="en-summary en-full">
                          <span className="en-summary__icon">
                            <Flower2 size={20} />
                          </span>
                          <div>
                            <strong>{program?.label}</strong>
                            <span>
                              {isBatches
                                ? values.batch
                                : `${stay?.checkIn} to ${stay?.checkOut}`}
                            </span>
                            <span>{values.room}</span>
                          </div>
                        </div>

                        <div className="en-field en-full">
                          <span className="en-legend" id="exp-label">Yoga Experience</span>
                          <div className="en-chips" role="radiogroup" aria-labelledby="exp-label">
                            {EXPERIENCE.map((name) => (
                              <label
                                key={name}
                                className={`en-chip${values.experience === name ? " is-on" : ""}`}
                              >
                                <input
                                  type="radio"
                                  name="experience"
                                  value={name}
                                  checked={values.experience === name}
                                  onChange={change}
                                />
                                {name}
                              </label>
                            ))}
                          </div>
                        </div>

                        <Field id="heard" label="How did you hear about us? *" icon={Megaphone} error={errors.heard} full select>
                          <select id="heard" name="heard" value={values.heard} onChange={change}>
                            <option value="">Select an option</option>
                            {HEARD_FROM.map((item) => (
                              <option key={item} value={item}>{item}</option>
                            ))}
                          </select>
                        </Field>

                        <Field id="message" label="Message to us" icon={MessageSquare} full>
                          <textarea id="message" name="message" rows="4" placeholder="Write your message here..." value={values.message} onChange={change} />
                        </Field>

                        {/* Spam trap: hidden from visitors, bots fill it in */}
                        <input
                          type="text"
                          name="website"
                          tabIndex={-1}
                          autoComplete="off"
                          aria-hidden="true"
                          className="en-trap"
                          value={values.website}
                          onChange={change}
                        />
                      </div>
                    )}

                    {status.state === "error" && (
                      <p className="en-alert" role="alert">{status.message}</p>
                    )}
                  </div>

                  <div className="en-actions">
                    {step > 0 ? (
                      <button type="button" className="en-btn en-btn--outline" onClick={back} disabled={sending}>
                        <ArrowLeft size={16} /> Back
                      </button>
                    ) : (
                      <span />
                    )}

                    {step < 2 ? (
                      <button type="button" className="en-btn en-btn--orange" onClick={next}>
                        Next <ArrowRight size={16} />
                      </button>
                    ) : (
                      <button type="submit" className="en-btn en-btn--orange" disabled={sending}>
                        {sending ? "Sending..." : "Submit"} <Send size={16} />
                      </button>
                    )}
                  </div>
                </form>

                <p className="en-note">
                  <ShieldCheck size={14} />
                  Your details are safe with us. Our team is happy to help.
                </p>
              </>
            )}
          </div>

          {/* ---------- SIDE PANEL ---------- */}
          <aside className="en-aside">
            <div className="en-photo">
              <Image
                src="/images/about-us-page-1.webp"
                alt="Yoga practice at Ashtanga Yoga In Rishikesh"
                fill
                sizes="(max-width: 991px) 100vw, 40vw"
              />
              <div className="en-photo__shade" />
              <div className="en-photo__text">
                <strong>Ashtanga Yoga In Rishikesh</strong>
                <span>Jonk, Ram Jhula, Swargashram</span>
              </div>
            </div>

            <ul className="en-perks">
              {PERKS.map(({ icon: Icon, title, text }) => (
                <li key={title}>
                  <span className="en-perks__icon">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h4>{title}</h4>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="en-contact">
              <a href="https://wa.me/918273667980" target="_blank" rel="noopener noreferrer">
                <Phone size={16} /> WhatsApp: +91 82736 67980
              </a>
              <a href="mailto:ashtangayogainrishikesh@gmail.com">
                <Mail size={16} /> ashtangayogainrishikesh@gmail.com
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
