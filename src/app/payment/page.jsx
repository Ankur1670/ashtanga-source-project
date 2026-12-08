import Link from "next/link";
import PageBreadcrumb from "@/components/PageBreadcrumb/PageBreadcrumb";
import PaymentMethods from "@/components/PaymentMethods/PaymentMethods";
import {
  buildPageMetadata,
  buildBreadcrumbSchema,
  JsonLd,
} from "@/lib/seo-helpers";
import "./Payment.scss";

export const metadata = buildPageMetadata({
  title: "Payment & Booking Details",
  description:
    "Pay your course deposit or full fee via Bank Transfer or UPI / QR Scan for yoga teacher training and retreats at Ashtanga Yoga In Rishikesh.",
  path: "/payment/",
  image: "/images/payment-banner.webp",
});

const paymentFeatures = [
  {
    number: "01",
    title: "Advance Seat Confirmation",
    text: "Reserve your seat in any Yoga Teacher Training or Yoga Retreat batch with a simple booking deposit.",
  },
  {
    number: "02",
    title: "Multiple Payment Modes",
    text: "Pay conveniently via Indian Bank Transfer (NEFT/IMPS), UPI / QR scan, or international wire transfer.",
  },
  {
    number: "03",
    title: "Transparent Course Fees",
    text: "Course fees include your tuition, accommodation, three daily sattvic meals, and course materials.",
  },
  {
    number: "04",
    title: "Flexible Rescheduling",
    text: "Need to adjust your arrival dates? Reach out to our team in advance to transfer your booking to an upcoming batch.",
  },
];

export default function PaymentPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([{ name: "Payment", path: "/payment/" }])}
      />
      <PageBreadcrumb
        title="Payment"
        image="/images/payment-banner.webp"
        breadcrumbs={[{ label: "Payment" }]}
      />

      <section className="payment-policy" aria-labelledby="payment-policy-title">
        <div className="payment-policy__container">
          <header className="payment-policy__header">
            <span className="payment-policy__eyebrow">
              <span className="payment-policy__eyebrow-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 3 20 6v5c0 5-3.4 8.2-8 10-4.6-1.8-8-5-8-10V6Z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </span>
              SAFE &amp; SIMPLE BOOKING
            </span>

            <h2 id="payment-policy-title">
              How Course Booking &amp; Payments Work
            </h2>

            <p className="payment-policy__intro">
              Once your application is confirmed, you can complete your booking
              deposit or full course fee using the bank or UPI options below.
            </p>

            <div className="payment-policy__rule" aria-hidden="true">
              <span />
              <span className="payment-policy__rule-dot" />
              <span />
            </div>
          </header>

          <div className="payment-policy__features">
            {paymentFeatures.map((item) => (
              <article className="payment-feature" key={item.number}>
                <div className="payment-feature__top">
                  <span className="payment-feature__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  </span>
                  <span className="payment-feature__number">{item.number}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="payment-feature__bottom-line" aria-hidden="true" />
              </article>
            ))}
          </div>

          <div className="payment-online">
            <div className="payment-online__content">
              <span className="payment-online__eyebrow">SEAT RESERVATION</span>
              <h3>Reserve Your Spot in Rishikesh</h3>
              <p>
                Have questions about currency conversion, invoices, or batch
                availability before paying? Our admissions team is happy to
                help you directly.
              </p>
              <ul className="payment-online__benefits">
                <li>Instant receipt &amp; confirmation email</li>
                <li>Dedicated pre-arrival support on WhatsApp</li>
                <li>Clear refund &amp; transfer policy</li>
              </ul>
            </div>

            <div className="payment-online__action">
              <div className="payment-online__amount">
                <small>Need Assistance?</small>
                <strong>+91 8273667980</strong>
              </div>
              <Link href="/contact-us" className="payment-online__button">
                Contact Admissions
              </Link>
              <p className="payment-online__note">
                View our{" "}
                <Link href="/refund-policy">Refund Policy</Link> before
                completing payment.
              </p>
            </div>
          </div>

          <div className="payment-policy__footer">
            <span className="payment-policy__footer-icon" aria-hidden="true">
              i
            </span>
            <p>
              After completing your transfer, please share the transaction
              screenshot with us on WhatsApp or email at{" "}
              <a href="mailto:ashtangayogainrishikesh@gmail.com">
                ashtangayogainrishikesh@gmail.com
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <PaymentMethods />
    </>
  );
}
