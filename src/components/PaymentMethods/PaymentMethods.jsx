
"use client";

import { useState } from "react";
import "./PaymentMethods.scss";

const paymentTabs = [
  { id: "bank", label: "Bank Transfer", number: "01" },
  { id: "upi", label: "Scan / UPI Pay", number: "02" },
  { id: "full", label: "Full Payment", number: "03" },
  { id: "refund", label: "Refund Policy", number: "04" },
];

function PaymentIcon({ name }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (name) {
    case "bank":
      return (
        <svg {...common}>
          <path d="m3 9 9-6 9 6H3Z" />
          <path d="M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18M2 18h20" />
        </svg>
      );

    case "scan":
      return (
        <svg {...common}>
          <path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4" />
          <rect x="8" y="8" width="8" height="8" rx="1" />
          <path d="M10 10h4v4h-4z" />
        </svg>
      );

    case "wallet":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="15" rx="2" />
          <path d="M3 9h18M16 14h.01" />
          <path d="M6 5V3h12v2" />
        </svg>
      );

    case "refund":
      return (
        <svg {...common}>
          <path d="M3 11a9 9 0 1 1 2.5 6.2" />
          <path d="M3 4v7h7M12 7v5l3 2" />
        </svg>
      );

    case "check":
      return (
        <svg {...common}>
          <path d="m5 12 4 4L19 6" />
        </svg>
      );

    case "copy":
      return (
        <svg {...common}>
          <rect x="8" y="8" width="12" height="12" rx="2" />
          <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
        </svg>
      );

    case "arrow":
      return (
        <svg {...common}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );

    default:
      return null;
  }
}

const bankDetails = [
  { label: "Account", value: "Neeraj Rayal" },
  { label: "Bank Name", value: "State Bank of India" },
  { label: "ACC No.", value: "38475748771" },
  { label: "Branch Code", value: "SBIN0002493" },
  { label: "Swift Code", value: "—" },
  { label: "MICR Code", value: "—" },
  {
    label: "Branch Name",
    value: "State Bank of India Swargashram",
  },
  { label: "State", value: "Uttarakhand" },
  { label: "District", value: "Pauri" },
  {
    label: "Bank Address",
    value: "State Bank of India Swargashram",
  },
];

function BankTransfer() {
  const [copied, setCopied] = useState(false);

  async function copyAccountNumber() {
    try {
      await navigator.clipboard.writeText("38475748771");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="payment-method-content payment-bank">
      <div className="payment-method-content__heading">
        <span className="payment-method-content__icon">
          <PaymentIcon name="bank" />
        </span>

        <div>
          <span className="payment-method-content__eyebrow">
            INTERNATIONAL TRANSFERS
          </span>
          <h3>Quick &amp; Secure Bank Transfer</h3>
        </div>
      </div>

      <div className="payment-bank__account">
        <div className="payment-bank__account-label">
          <span>ACCOUNT NUMBER</span>
          <button
            type="button"
            className="payment-bank__copy"
            onClick={copyAccountNumber}
            aria-label="Copy account number"
          >
            <PaymentIcon name={copied ? "check" : "copy"} />
            {copied ? "Copied" : "Copy account number"}
          </button>
        </div>

        <strong>38475748771</strong>
        <span>Neeraj Rayal · State Bank of India</span>
      </div>

      <div className="payment-bank__details">
        {bankDetails.map((detail, index) => (
          <div
            className="payment-bank__detail"
            key={`${detail.label}-${index}`}
          >
            <span className="payment-bank__detail-label">
              {detail.label}
            </span>
            <span className="payment-bank__detail-value">
              {detail.value}
            </span>
          </div>
        ))}
      </div>

      <div className="payment-bank__note">
        <span className="payment-bank__note-icon">
          <PaymentIcon name="check" />
        </span>

        <div>
          <h4>Important Payment Note</h4>
          <p>
            After completing your bank transfer, kindly share your
            payment receipt or transaction screenshot with our team
            for quick confirmation and smooth course registration.
          </p>
        </div>
      </div>
    </div>
  );
}

function UpiPayment() {
  return (
    <div className="payment-method-content payment-upi">
      <div className="payment-method-content__heading">
        <span className="payment-method-content__icon">
          <PaymentIcon name="scan" />
        </span>

        <div>
          <span className="payment-method-content__eyebrow">
            SIMPLE &amp; CONVENIENT
          </span>
          <h3>Scan / UPI Pay</h3>
        </div>
      </div>

      <div className="payment-upi__layout">
        <div className="payment-upi__information">
          <h4>We Are Accepting These Currencies</h4>

          <ul className="payment-method-list">
            <li>
              Preferably USD, EUR, GBP, AUD, CAD and INR.
            </li>
            <li>Cash and Credit Card accepted.</li>
          </ul>

          <div className="payment-upi__note">
            <strong>Note:- </strong>
            Once you complete the deposit payment, you will receive
            a confirmation email from us. The remaining balance of
            the full payment can be paid upon arrival at the centre.
          </div>

          <h4 className="payment-upi__quick-heading">
            Quick UPI Payment
          </h4>

          <p>
            Scan the QR code below using any UPI app for secure payment.
          </p>
        </div>

        <a
          className="payment-upi__qr-card"
          href="/images/qr.webp"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open UPI QR code"
        >
          <span className="payment-upi__qr-label">
            SCAN TO PAY
          </span>

          <img
            src="/images/qr.webp"
            alt="UPI QR Code"
            loading="lazy"
          />

          <span className="payment-upi__qr-caption">
            UPI QR Code
            <PaymentIcon name="arrow" />
          </span>
        </a>
      </div>
    </div>
  );
}

function FullPayment() {
  return (
    <div className="payment-method-content payment-policy-detail">
      <div className="payment-method-content__heading">
        <span className="payment-method-content__icon">
          <PaymentIcon name="wallet" />
        </span>

        <div>
          <span className="payment-method-content__eyebrow">
            PAYMENT GUIDELINES
          </span>
          <h3>Full Payment</h3>
        </div>
      </div>

      <ul className="payment-method-list payment-method-list--cards">
        <li>
          We accept the above-mentioned payment methods, however we
          recommend paying the remaining balance through cash or online
          banking for convenience.
        </li>
        <li>
          Transactions made upon arrival through credit or debit cards
          may include extra transaction charges.
        </li>
        <li>
          PayPal is suitable for deposit payments, but full payments
          through PayPal are not preferred due to additional transaction
          fees.
        </li>
      </ul>
    </div>
  );
}

function RefundPolicy() {
  return (
    <div className="payment-method-content payment-policy-detail">
      <div className="payment-method-content__heading">
        <span className="payment-method-content__icon">
          <PaymentIcon name="refund" />
        </span>

        <div>
          <span className="payment-method-content__eyebrow">
            PLEASE READ CAREFULLY
          </span>
          <h3>Refund Policy</h3>
        </div>
      </div>

      <div className="payment-refund__paragraphs">
        <p>
          All applicants are advised to carefully consider the time
          and commitment required before applying for the teacher
          training course. The deposit submitted with the application
          is non-refundable.
        </p>

        <p>
          In case of emergencies, students may join another scheduled
          course. We recommend that all participants review their
          upcoming obligations carefully so they can fully focus on
          their yoga training journey.
        </p>
      </div>
    </div>
  );
}

export default function PaymentMethods() {
  const [activeTab, setActiveTab] = useState("bank");

  return (
    <section className="payment-methods">
      <div className="payment-methods__container">
        <header className="payment-methods__header">
          <span className="payment-methods__eyebrow">
            PAYMENT INFORMATION
          </span>

          <h2>
            Choose Your <em>Payment Method</em>
          </h2>

          <p>
            Explore our available payment options and important
            guidelines for your course registration.
          </p>
        </header>

        <div className="payment-methods__layout">
          <nav
            className="payment-methods__tabs"
            aria-label="Payment information sections"
          >
            <span className="payment-methods__tabs-label">
              PAYMENT OPTIONS
            </span>

            {paymentTabs.map((tab) => (
              <button
                type="button"
                key={tab.id}
                className={`payment-methods__tab ${
                  activeTab === tab.id ? "is-active" : ""
                }`}
                onClick={() => setActiveTab(tab.id)}
                aria-pressed={activeTab === tab.id}
              >
                <span className="payment-methods__tab-number">
                  {tab.number}
                </span>

                <span className="payment-methods__tab-label">
                  {tab.label}
                </span>

                <span className="payment-methods__tab-arrow">
                  <PaymentIcon name="arrow" />
                </span>
              </button>
            ))}

            <div className="payment-methods__sidebar-note">
              <span className="payment-methods__sidebar-note-icon">
                <PaymentIcon name="check" />
              </span>
              <p>Review the payment details before making a transfer.</p>
            </div>
          </nav>

          <div className="payment-methods__panel" key={activeTab}>
            {activeTab === "bank" && <BankTransfer />}
            {activeTab === "upi" && <UpiPayment />}
            {activeTab === "full" && <FullPayment />}
            {activeTab === "refund" && <RefundPolicy />}
          </div>
        </div>
      </div>
    </section>
  );
}
