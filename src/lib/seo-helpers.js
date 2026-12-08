export const SITE_URL = "https://www.ashtangayogainrishikesh.com";
export const SITE_NAME = "Ashtanga Yoga In Rishikesh";
export const DEFAULT_OG_IMAGE = "/images/about-banner.webp";

export function buildPageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt,
}) {
  const normalizedPath = path.endsWith("/") ? path : `${path}/`;
  const url = `${SITE_URL}${normalizedPath}`;
  const fullTitle = `${title} | ${SITE_NAME}`;
  const ogImageUrl = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  return {
    title,
    description,
    alternates: { canonical: normalizedPath },
    openGraph: {
      type: "website",
      url,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      locale: "en_IN",
      images: [{ url: ogImageUrl, alt: imageAlt || fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImageUrl],
    },
  };
}

export function buildBreadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/`,
      },
      ...items.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 2,
        name: item.name,
        item: item.path
          ? `${SITE_URL}${item.path.endsWith("/") ? item.path : `${item.path}/`}`
          : undefined,
      })),
    ],
  };
}

export function buildFaqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q || item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text:
          item.a ||
          item.answer ||
          (Array.isArray(item.list) ? item.list.join(" ") : ""),
      },
    })),
  };
}

export function buildCourseSchema({ name, description, path, price, currency = "USD" }) {
  const normalizedPath = path.endsWith("/") ? path : `${path}/`;
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name,
    description,
    url: `${SITE_URL}${normalizedPath}`,
    provider: {
      "@type": "EducationalOrganization",
      name: SITE_NAME,
      sameAs: SITE_URL,
    },
    ...(price
      ? {
          offers: {
            "@type": "Offer",
            price,
            priceCurrency: currency,
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}${normalizedPath}`,
          },
        }
      : {}),
  };
}

export function JsonLd({ data }) {
  const list = Array.isArray(data) ? data : [data];
  return (
    <>
      {list.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      ))}
    </>
  );
}
