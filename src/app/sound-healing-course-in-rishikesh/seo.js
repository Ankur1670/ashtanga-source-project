import { faqs } from "./faqs";

const SITE = "https://www.ashtangayogainrishikesh.com";
const PAGE = `${SITE}/sound-healing-course-in-rishikesh/`;
const IMAGE = `${SITE}/images/gallary-yoga-retreat-8.webp`;

const TITLE = "Sound Healing Course in Rishikesh";
const FULL_TITLE = `${TITLE} | Ashtanga Yoga In Rishikesh`;
const DESCRIPTION =
  "Join our Sound Healing Course in Rishikesh to learn Tibetan singing bowls, bells, and chanting. 1, 3, 5 & 7-day certified courses for beginners and practitioners.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/sound-healing-course-in-rishikesh/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: FULL_TITLE,
    description: DESCRIPTION,
    url: PAGE,
    siteName: "Ashtanga Yoga In Rishikesh",
    type: "website",
    locale: "en_IN",
    images: [{ url: IMAGE, alt: FULL_TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: FULL_TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
  other: {
    "geo.region": "IN-UT",
    "geo.placename": "Rishikesh",
    "geo.position": "30.120064;78.319585",
    ICBM: "30.120064, 78.319585",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${SITE}/`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Sound Healing Course in Rishikesh",
      item: PAGE,
    },
  ],
};

export const pageSchemas = [faqSchema, breadcrumbSchema];
