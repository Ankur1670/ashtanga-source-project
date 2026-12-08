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
  title: "Bridge Pose Yoga (Setu Bandhasana): Benefits & Alignment",
  description:
    "Learn how to practice Bridge Pose (Setu Bandhasana) safely to improve spinal flexibility, posture, and core strength.",
  path: "/bridge-pose-yoga/",
  image: "/blogs/bridge-pose-yoga.webp",
});

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Bridge Pose Yoga: Improve Flexibility, Strength, and Spinal Health",
  image: `${SITE_URL}/blogs/bridge-pose-yoga.webp`,
  author: { "@type": "Organization", name: "Ashtanga Yoga In Rishikesh" },
  publisher: {
    "@type": "Organization",
    name: "Ashtanga Yoga In Rishikesh",
    logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.webp` },
  },
  mainEntityOfPage: `${SITE_URL}/bridge-pose-yoga/`,
};

export default function BlogBridgePosePage() {
  return (
    <>
      <JsonLd
        data={[
          articleSchema,
          buildBreadcrumbSchema([
            { name: "Blogs", path: "/blogs/" },
            { name: "Bridge Pose Yoga", path: "/bridge-pose-yoga/" },
          ]),
        ]}
      />
      <PageBreadcrumb
        title="Bridge Pose Yoga: Flexibility, Strength & Spinal Health"
        image="/images/about-banner.webp"
        breadcrumbs={[
          { label: "Blogs", href: "/blogs/" },
          { label: "Bridge Pose Yoga" },
        ]}
      />
      <section className="py-5">
        <div className="container" style={{ maxWidth: 860 }}>
          <Image
            src="/blogs/bridge-pose-yoga.webp"
            alt="Bridge Pose Yoga Setu Bandhasana"
            width={860}
            height={480}
            className="img-fluid rounded-4 mb-4"
            style={{ width: "100%", height: "auto" }}
          />
          <h2 className="mb-3">Why Practice Setu Bandhasana (Bridge Pose)?</h2>
          <p>
            Bridge Pose (Setu Bandhasana) gently opens the chest and shoulders,
            strengthens the glutes, hamstrings, and lower back, and relieves
            tension from long hours of sitting. Practiced mindfully with slow
            diaphragmatic breathing, it calms the nervous system and prepares
            the spine for deeper backbends.
          </p>
          <div className="d-flex flex-wrap gap-3 mt-4">
            <Link
              href="/100-hour-yoga-teacher-training-in-rishikesh/"
              className="btn btn-primary"
            >
              Learn Alignment in 100 Hour TTC
            </Link>
            <Link href="/blogs/" className="btn btn-outline-secondary">
              Back to All Blogs
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
