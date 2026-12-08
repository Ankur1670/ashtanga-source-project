"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Send,
  ShieldCheck,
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

const STEPS = ["Contact Info", "Course Details", "Final Step"];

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

export default function EnrollForm() {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState({ state: "idle", message: "" });

  // Buttons on other pages link here as /enroll-now/?type=ttc&program=100
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const typeId = query.get("type");
    const type = PROGRAM_TYPES.find((item) => item.id === typeId);
    if (!type) return;

    const programId = query.get("program");
    const program = type.programs.find((item) => item.id === programId);
    setValues((old) => ({
      ...old,
      type: type.id,
      program: program ? program.id : "",
    }));
  }, []);

  const type = PROGRAM_TYPES.find((item) => item.id === values.type);
  const program = type?.programs.find((item) => item.id === values.program);
  const isBatches = type?.mode === "batches";
  const years = isBatches ? getYears(program) : [];
  const batches = isBatches && values.year ? getBatches(program, Number(values.year)) : [];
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
  const err = (name) =>
    errors[name] ? <span className="en-error">{errors[name]}</span> : null;

  if (status.state === "success") {
    return (
      <section className="en-section">
        <div className="container">
          <div className="en-card en-done" role="status">
            <CheckCircle2 size={54} />
            <h2>Thank You!</h2>
            <p>{status.message}</p>
            <button
              type="button"
              className="en-btn en-btn--orange"
              onClick={() => setStatus({ state: "idle", message: "" })}
            >
              Send Another Form
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="en-section">
      <div className="container">
        <header className="en-head">
          <h2>
            Reserve Your Seat – <em>Yoga TTC in Rishikesh</em>
          </h2>
          <p>Namaste! Fill this compact form to start your yoga journey.</p>
        </header>

        <div className="en-card">
          <ol className="en-steps" aria-label="Form steps">
            {STEPS.map((label, index) => (
              <li
                key={label}
                className={
                  index === step
                    ? "is-active"
                    : index < step
                    ? "is-done"
                    : ""
                }
              >
                <span className="en-steps__num">
                  {index < step ? <Check size={15} /> : index + 1}
                </span>
                <span className="en-steps__label">{label}</span>
              </li>
            ))}
          </ol>

          {Object.keys(errors).length > 0 && (
            <p className="en-alert" role="alert">
              Please fill in all required fields
            </p>
          )}

          <form onSubmit={submit} noValidate>
            {/* STEP 1 */}
            {step === 0 && (
              <div className="en-grid">
                <div className="en-field en-full">
                  <label htmlFor="fullName">Full Name *</label>
                  <input id="fullName" name="fullName" type="text" autoComplete="name" value={values.fullName} onChange={change} />
                  {err("fullName")}
                </div>

                <div className="en-field">
                  <label htmlFor="email">Email *</label>
                  <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={change} />
                  {err("email")}
                </div>

                <div className="en-field">
                  <label htmlFor="phone">Phone / WhatsApp *</label>
                  <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+91 98765 43210" value={values.phone} onChange={change} />
                  {err("phone")}
                </div>

                <div className="en-field">
                  <label htmlFor="country">Country *</label>
                  <select id="country" name="country" value={values.country} onChange={change}>
                    <option value="">Select Country</option>
                    {COUNTRIES.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                  {err("country")}
                </div>

                <div className="en-field">
                  <label htmlFor="gender">Gender *</label>
                  <select id="gender" name="gender" value={values.gender} onChange={change}>
                    <option value="">Select Gender</option>
                    {GENDERS.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                  {err("gender")}
                </div>
              </div>
            )}

            {/* STEP 2 */}
            {step === 1 && (
              <div className="en-grid">
                <div className="en-field">
                  <label htmlFor="type">Program Type *</label>
                  <select id="type" name="type" value={values.type} onChange={change}>
                    <option value="">Select program type</option>
                    {PROGRAM_TYPES.map((item) => (
                      <option key={item.id} value={item.id}>{item.label}</option>
                    ))}
                  </select>
                  {err("type")}
                </div>

                <div className="en-field">
                  <label htmlFor="program">Select Program *</label>
                  <select id="program" name="program" value={values.program} onChange={change} disabled={!type}>
                    <option value="">{type ? "Select program" : "Select program type first"}</option>
                    {type?.programs.map((item) => (
                      <option key={item.id} value={item.id}>{item.label}</option>
                    ))}
                  </select>
                  {err("program")}
                </div>

                {isBatches && (
                  <>
                    <div className="en-field">
                      <label htmlFor="year">Select Year *</label>
                      <select id="year" name="year" value={values.year} onChange={change} disabled={!program}>
                        <option value="">{program ? "Select year" : "Select program first"}</option>
                        {years.map((item) => (
                          <option key={item} value={item}>{item}</option>
                        ))}
                      </select>
                      {err("year")}
                    </div>

                    <div className="en-field">
                      <label htmlFor="batch">Preferred Check-in &amp; Check-out Dates *</label>
                      <select id="batch" name="batch" value={values.batch} onChange={change} disabled={!values.year}>
                        <option value="">{values.year ? "Select batch dates" : "Select year first"}</option>
                        {batches.map((item) => (
                          <option key={item} value={item}>{item}</option>
                        ))}
                      </select>
                      {err("batch")}
                    </div>
                  </>
                )}

                {!isBatches && (
                  <>
                    <div className="en-field">
                      <label htmlFor="checkIn">Preferred Check-in Date *</label>
                      <input
                        id="checkIn"
                        name="checkIn"
                        type="date"
                        min={toISO(new Date())}
                        value={values.checkIn}
                        onChange={change}
                        disabled={!program}
                      />
                      {err("checkIn")}
                    </div>

                    <div className="en-field">
                      <label htmlFor="checkOut">Check-out Date</label>
                      <input
                        id="checkOut"
                        type="text"
                        readOnly
                        value={stay ? stay.checkOut : ""}
                        placeholder={program ? "Select check-in date" : "Select program first"}
                      />
                    </div>
                  </>
                )}

                <div className="en-field en-full">
                  <label htmlFor="room">Accommodation *</label>
                  <select id="room" name="room" value={values.room} onChange={change} disabled={!program}>
                    <option value="">{program ? "Select accommodation" : "Select program first"}</option>
                    {type?.rooms.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                  {err("room")}
                </div>
              </div>
            )}

            {/* STEP 3 */}
            {step === 2 && (
              <div className="en-grid">
                <div className="en-summary en-full">
                  <strong>{program?.label}</strong>
                  <span>
                    {isBatches ? values.batch : `${stay?.checkIn} to ${stay?.checkOut}`}
                  </span>
                  <span>{values.room}</span>
                </div>

                <div className="en-field">
                  <label htmlFor="experience">Yoga Experience</label>
                  <select id="experience" name="experience" value={values.experience} onChange={change}>
                    <option value="">Select experience</option>
                    {EXPERIENCE.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </div>

                <div className="en-field">
                  <label htmlFor="heard">How did you hear about us? *</label>
                  <select id="heard" name="heard" value={values.heard} onChange={change}>
                    <option value="">Select an option</option>
                    {HEARD_FROM.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                  {err("heard")}
                </div>

                <div className="en-field en-full">
                  <label htmlFor="message">Message to us</label>
                  <textarea id="message" name="message" rows="4" value={values.message} onChange={change} />
                </div>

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
        </div>
      </div>
    </section>
  );
}
