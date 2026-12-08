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
  title: "How Much Does a 200-Hour Yoga Teacher Training Cost in India?",
  description:
    "Compare 200-hour yoga teacher training fees in Rishikesh, India. Learn what is included in shared and private residential packages.",
  path: "/200-hour-yoga-teacher-training-cost-in-india/",
  image: "/blogs/200-hour-yoga-teacher-training-cost-in-india.webp",
});

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How much does a 200-hour yoga teacher training cost in India?",
  image: `${SITE_URL}/blogs/200-hour-yoga-teacher-training-cost-in-india.webp`,
  author: { "@type": "Organization", name: "Ashtanga Yoga In Rishikesh" },
  publisher: {
    "@type": "Organization",
    name: "Ashtanga Yoga In Rishikesh",
    logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.webp` },
  },
  mainEntityOfPage: `${SITE_URL}/200-hour-yoga-teacher-training-cost-in-india/`,
};

export default function Blog200HourCostPage() {
  return (
    <>
      <JsonLd
        data={[
          articleSchema,
          buildBreadcrumbSchema([
            { name: "Blogs", path: "/blogs/" },
            {
              name: "200-Hour Yoga Teacher Training Cost in India",
              path: "/200-hour-yoga-teacher-training-cost-in-india/",
            },
          ]),
        ]}
      />
      <PageBreadcrumb
        title="200-Hour Yoga Teacher Training Cost in India"
        image="/images/about-banner.webp"
        breadcrumbs={[
          { label: "Blogs", href: "/blogs/" },
          { label: "200-Hour TTC Cost in India" },
        ]}
      />
      <section className="py-5">
        <div className="container" style={{ maxWidth: 860 }}>
          <Image
            src="/blogs/200-hour-yoga-teacher-training-cost-in-india.webp"
            alt="200 Hour Yoga Teacher Training Cost in India"
            width={860}
            height={480}
            className="img-fluid rounded-4 mb-4"
            style={{ width: "100%", height: "auto" }}
          />
          <h2 className="mb-3">What Does a 200-Hour Yoga TTC in Rishikesh Cost?</h2>
          <p>
            A Yoga Alliance certified 200-hour residential yoga teacher training
            in Rishikesh typically ranges from $950 to $1,400 depending on room
            preference (shared vs. private) and season. At Ashtanga Yoga In
            Rishikesh, our 24-day residential 200-hour course is $999 for a
            shared room and $1,149 for a private room.
          </p>
          <p>
            Unlike day-only programs abroad, residential courses in Rishikesh
            include your accommodation, three daily vegetarian sattvic meals,
            herbal teas, study manuals, and Yoga Alliance RYT-200 certification.
          </p>
          <div className="d-flex flex-wrap gap-3 mt-4">
            <Link
              href="/200-hour-yoga-teacher-training-in-rishikesh/"
              className="btn btn-primary"
            >
              Explore 200 Hour Yoga TTC
            </Link>
            <Link href="/contact-us/" className="btn btn-outline-secondary">
              Ask About Upcoming Batches
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
