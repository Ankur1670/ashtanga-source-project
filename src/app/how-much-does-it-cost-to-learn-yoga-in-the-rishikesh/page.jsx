import Image from "next/image";
import Link from "next/link";
import PageBreadcrumb from "@/components/PageBreadcrumb/PageBreadcrumb";
import {
  SITE_URL,
  buildPageMetadata,
  buildBreadcrumbSchema,
  JsonLd,
} from "@/lib/seo-helpers";

export const metadata = buildPageMetadata({
  title: "How Much Does It Cost to Learn Yoga in Rishikesh?",
  description:
    "Explore the cost of yoga retreats, drop-in classes, and 100/200/300-hour yoga teacher training courses in Rishikesh with stay and meals.",
  path: "/how-much-does-it-cost-to-learn-yoga-in-the-rishikesh/",
  image: "/blogs/how-much-does-it-cost-to-learn-yoga-in-the-rishikesh.webp",
});

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How much does it cost to learn yoga in Rishikesh?",
  image: `${SITE_URL}/blogs/how-much-does-it-cost-to-learn-yoga-in-the-rishikesh.webp`,
  author: { "@type": "Organization", name: "Ashtanga Yoga In Rishikesh" },
  publisher: {
    "@type": "Organization",
    name: "Ashtanga Yoga In Rishikesh",
    logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.webp` },
  },
  mainEntityOfPage: `${SITE_URL}/how-much-does-it-cost-to-learn-yoga-in-the-rishikesh/`,
};

export default function BlogLearnYogaCostPage() {
  return (
    <>
      <JsonLd
        data={[
          articleSchema,
          buildBreadcrumbSchema([
            { name: "Blogs", path: "/blogs/" },
            {
              name: "Cost to Learn Yoga in Rishikesh",
              path: "/how-much-does-it-cost-to-learn-yoga-in-the-rishikesh/",
            },
          ]),
        ]}
      />
      <PageBreadcrumb
        title="How Much Does It Cost to Learn Yoga in Rishikesh?"
        image="/images/about-banner.webp"
        breadcrumbs={[
          { label: "Blogs", href: "/blogs/" },
          { label: "Cost to Learn Yoga in Rishikesh" },
        ]}
      />
      <section className="py-5">
        <div className="container" style={{ maxWidth: 860 }}>
          <Image
            src="/blogs/how-much-does-it-cost-to-learn-yoga-in-the-rishikesh.webp"
            alt="Cost of Learning Yoga In Rishikesh"
            width={860}
            height={480}
            className="img-fluid rounded-4 mb-4"
            style={{ width: "100%", height: "auto" }}
          />
          <h2 className="mb-3">Retreats, Short Courses &amp; Teacher Training Costs</h2>
          <p>
            Learning yoga in Rishikesh is accessible for every budget. Short
            3-to-14 day residential yoga retreats start from $189, while
            100-hour foundational trainings start at $549 and 200-hour Yoga
            Alliance certifications start at $999 — all including sattvic meals
            and accommodation near Ram Jhula.
          </p>
          <div className="d-flex flex-wrap gap-3 mt-4">
            <Link
              href="/3-days-yoga-retreat-in-rishikesh/"
              className="btn btn-primary"
            >
              Explore Yoga Retreats
            </Link>
            <Link
              href="/100-hour-yoga-teacher-training-in-rishikesh/"
              className="btn btn-outline-secondary"
            >
              Explore 100 Hour TTC
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
