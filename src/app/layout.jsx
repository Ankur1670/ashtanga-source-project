import { Cormorant, Montserrat } from "next/font/google";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "@/styles/globals.scss";

import Preloader from "@/components/Preloader/Preloader";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { SOCIAL_URLS } from "@/lib/social-links";

// FontAwesome CSS is imported above, so stop it injecting a second copy (prevents icon flash).
config.autoAddCss = false;

// Self-hosted at build time by next/font → no layout shift, no render-blocking requests.
const cormorant = Cormorant({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-montserrat",
});

const SITE_URL = "https://www.ashtangayogainrishikesh.com";
const TITLE = "Ashtanga Yoga In Rishikesh | Classes, Teacher Training & Retreats";
const DESCRIPTION =
  "Practice authentic Ashtanga Vinyasa yoga in Rishikesh, India. Daily Mysore-style classes, 100, 200 & 300 hour teacher trainings and Himalayan yoga retreats beside the Ganges.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Ashtanga Yoga In Rishikesh",
  },
  description: DESCRIPTION,
  keywords: [
    "Ashtanga yoga in Rishikesh",
    "Ashtanga yoga teacher training",
    "yoga retreat Rishikesh",
    "Mysore style yoga India",
    "yoga school Rishikesh",
  ],
  icons: {
    icon: "/preloader.png",
    apple: "/preloader.png",
  },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    siteName: "Ashtanga Yoga In Rishikesh",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_IN",
    images: [
      {
        url: `${SITE_URL}/images/about-banner.webp`,
        alt: "Ashtanga Yoga In Rishikesh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE_URL}/images/about-banner.webp`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  other: {
    "geo.region": "IN-UT",
    "geo.placename": "Rishikesh",
    "geo.position": "30.120064;78.319585",
    ICBM: "30.120064, 78.319585",
  },
};

export const viewport = {
  themeColor: "#244655",
  width: "device-width",
  initialScale: 1,
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "@id": `${SITE_URL}/#organization`,
  name: "Ashtanga Yoga In Rishikesh",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.webp`,
  image: `${SITE_URL}/images/about-banner.webp`,
  email: "ashtangayogainrishikesh@gmail.com",
  telephone: "+91-8273667980",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Yoga Village - Jonk, Ram Jhula, Swargashram",
    addressLocality: "Rishikesh",
    addressRegion: "Uttarakhand",
    postalCode: "249304",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 30.120064,
    longitude: 78.319585,
  },
  sameAs: Object.values(SOCIAL_URLS).filter(
    (u) => typeof u === "string" && u.startsWith("http") && !u.includes("wa.me")
  ),
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: "Ashtanga Yoga In Rishikesh",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${montserrat.variable}`}
      suppressHydrationWarning
    >
      {/* Browser extensions (Grammarly, Bitdefender, etc.) inject attributes into <body> before React loads */}
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c"),
          }}
        />
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <Preloader />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
