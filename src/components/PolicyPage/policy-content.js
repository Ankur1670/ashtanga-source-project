/* ==========================================================
   PRIVACY POLICY and REFUND POLICY text.
   Taken word for word from the old site:
   https://ashtangayogainrishikesh.com/privacy-policy.php
   https://ashtangayogainrishikesh.com/refund-policy.php
   Only the page text is used. The dates are updated.

   A list item is a string, or { lead, text } (bold lead + text).
   A card has an h3 and "blocks": { p }, { h4 } or { list }.
========================================================== */

export const LAST_UPDATED = "December 2026";

/* ---------- Privacy Policy ---------- */
export const privacyPolicy = {
  h2: "Privacy Policy",
  intro: [
    "At Ashtanga Yoga School, we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, process, store, and protect information when you visit our website, contact us, or enroll in our yoga teacher training courses, yoga retreats, and other programs.",
    "By using our website or providing your information to us, you acknowledge that you have read and understood this Privacy Policy.",
  ],
  sections: [
    {
      id: "data-collection",
      tone: "grad",
      h2: "Data Collection & Processing Guidelines",
      h2Em: "Processing Guidelines",
      cards: [
        {
          h3: "Information We Collect",
          blocks: [
            {
              list: [
                {
                  lead: "Personal Contact Information:",
                  text: "Full name, email address, phone or WhatsApp number, nationality, and other contact details voluntarily provided by you.",
                },
                {
                  lead: "Health & Practice Information:",
                  text: "Yoga experience level and any health conditions, injuries, or practice-related information that may be relevant to safe participation in our programs.",
                },
                {
                  lead: "Identification Information:",
                  text: "Passport or other identification details when required for course enrollment, certification, or administrative records.",
                },
                {
                  lead: "Course Preferences:",
                  text: "Selected course, preferred batch or dates, accommodation and room-type preferences, and other booking-related requirements.",
                },
                {
                  lead: "Payment References:",
                  text: "Payment transaction or reference details required to confirm your booking. We do not store your complete credit or debit card number.",
                },
                {
                  lead: "Technical Information:",
                  text: "IP address, browser type, device information, pages visited, and other basic technical data collected automatically when you use our website.",
                },
              ],
            },
          ],
        },
        {
          h3: "How We Use Your Information",
          blocks: [
            {
              list: [
                "To process course enrollment, accommodation arrangements, payments, and booking confirmations.",
                "To send course joining instructions, schedules, pre-arrival information, and other important logistical details through email or WhatsApp.",
                "To issue course certificates and maintain appropriate student records for certification or Yoga Alliance-related verification.",
                "To send newsletters, special offers, or promotional communications only when you have opted to receive them.",
                "To improve our website, courses, student experience, and services using aggregated or anonymised analytics.",
                "To comply with applicable legal, tax, regulatory, and administrative requirements under Indian law.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "student-rights",
      tone: "white",
      h2: "Data Protection & Student Rights",
      h2Em: "Student Rights",
      cards: [
        {
          h3: "Sharing of Information",
          blocks: [
            {
              p: "Ashtanga Yoga School does not sell or rent your personal information. Information may only be shared where reasonably necessary to provide our services, operate our website, process bookings, or comply with legal obligations.",
            },
            {
              list: [
                "Secure payment gateways and booking partners involved in processing your reservation.",
                "Email, WhatsApp, communication, and website analytics services such as Google Analytics.",
                "Government authorities, courts, regulators, or legal authorities where disclosure is required by applicable law.",
              ],
            },
            { h4: "Cookies & Data Collection" },
            {
              p: "Our website may use essential cookies to maintain website functionality, remember preferences, and understand anonymised website usage.",
            },
            {
              p: "You can manage or disable cookies through your browser settings. Disabling certain cookies may affect some website functionality.",
            },
            { h4: "Data Retention" },
            {
              p: "Enrollment and certification records may be retained for a minimum of 5 years where necessary for certification, Yoga Alliance-related verification, accounting, legal, or administrative purposes.",
            },
          ],
        },
        {
          h3: "Your Privacy Rights",
          blocks: [
            {
              list: [
                "Request information or a summary of the personal data we hold about you.",
                "Request correction of inaccurate or incomplete personal information.",
                "Withdraw consent for optional marketing or promotional communications.",
                "Request deletion of your personal information where we are not legally required to retain it.",
                "Raise a privacy-related concern or grievance through our grievance redressal process.",
              ],
            },
            { h4: "Minors & Data Security" },
            {
              list: [
                {
                  lead: "Minors:",
                  text: "Our residential yoga teacher training programs are primarily designed for participants aged 18 years and above. Participants aged 16–17 may be accepted only with verified consent from a parent or legal guardian. We do not knowingly collect personal information from children under 16 for enrollment purposes.",
                },
                {
                  lead: "Data Security:",
                  text: "We take reasonable technical and organisational measures to protect personal information against unauthorised access, misuse, alteration, disclosure, or loss. Access to personal data is restricted to authorised staff and service providers where necessary.",
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  note: {
    lead: "Policy Updates:",
    text: "Ashtanga Yoga School may update this Privacy Policy from time to time to reflect changes in our services, website practices, or applicable laws and regulations. The latest version will always be published on this page with the updated date shown above.",
  },
};

/* ---------- Cancellation & Refund Policy ---------- */
export const refundPolicy = {
  h2: "Cancellation & Refund Policy",
  tagline: "Lifetime fee validity, course transfer & student terms",
  intro: [
    "All fees and payments (including advance deposits and course fees) paid to Ashtanga Yoga School are non-refundable. However, your fees never expire — your payment remains 100% safe and can be used anytime in the future for any upcoming batch, or transferred to your family or friends.",
  ],
  sections: [
    {
      id: "fee-structure",
      tone: "grad",
      h2: "Fee Structure & Lifetime Seat Validity",
      h2Em: "Lifetime Seat Validity",
      cards: [
        {
          h3: "Non-Refundable Payment Policy",
          blocks: [
            {
              list: [
                {
                  lead: "All Payments Non-Refundable:",
                  text: "All fees, advance booking amounts, and course payments are strictly non-refundable once paid.",
                },
                {
                  lead: "Prior Reservations:",
                  text: "Since teacher schedules, student slots, accommodation, and study materials are reserved in advance, no cash or bank refunds can be issued under any circumstances.",
                },
                {
                  lead: "Universal Application:",
                  text: "This policy applies to all cancellations, travel changes, visa delays, or personal emergencies.",
                },
              ],
            },
          ],
        },
        {
          h3: "Lifetime Validity & Family Transfer",
          blocks: [
            {
              list: [
                {
                  lead: "Lifetime Validity (Join Anytime):",
                  text: "If you cannot attend your scheduled batch right now, your paid fees remain 100% safe with no expiry date. You can join any upcoming batch whenever you are ready in the future.",
                },
                {
                  lead: "Transferable to Friends & Family:",
                  text: "If you are unable to come, you can transfer your seat and 100% of your paid fees to any family member, friend, or relative.",
                },
                {
                  lead: "Flexible Course Adjustment:",
                  text: "Your paid payment can also be applied to any other course or retreat offered by Ashtanga Yoga School, subject to applicable price differences.",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "batch-terms",
      tone: "white",
      h2: "Batch Rescheduling & Departure Terms",
      h2Em: "Departure Terms",
      cards: [
        {
          h3: "Rescheduling & Visa Delays",
          blocks: [
            {
              list: [
                {
                  lead: "Prior Notice:",
                  text: "Please notify our team by email or WhatsApp at least 15–30 days prior to your batch start date if you need to put your seat on hold or select new dates.",
                },
                {
                  lead: "Visa Delays & Travel Issues:",
                  text: "If you face travel restrictions or visa delays, your deposit is automatically held as credit for any future batch without any penalty or deduction.",
                },
              ],
            },
            { h4: "Cancellation by School" },
            {
              list: [
                "In the rare event a batch is rescheduled by Ashtanga Yoga School, students receive priority enrollment in the next available batch or a 100% credit transfer.",
              ],
            },
          ],
        },
        {
          h3: "Early Departure",
          blocks: [
            {
              list: [
                "If you need to leave the course early due to personal, work, or medical reasons, unused days are non-refundable as room and meals are already booked.",
                "However, remaining course training hours can be carried forward and completed in any future batch without paying the full tuition fee again.",
              ],
            },
            { h4: "Force Majeure" },
            {
              list: [
                "If classes are disrupted by natural events, government regulations, or other unavoidable circumstances, full credit is transferred to upcoming batches of your choice.",
              ],
            },
          ],
        },
      ],
    },
  ],
  request: {
    h3: "How to Request a Reschedule or Transfer",
    before:
      "To put your booking on hold, choose new batch dates anytime in the future, or transfer your booking to a friend or relative, simply email us at",
    email: "ashtangayogainrishikesh@gmail.com",
    middle: "or message us on WhatsApp at",
    phone: "+91 8273667980",
    phoneHref: "https://wa.me/918273667980",
  },
};
