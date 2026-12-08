import PageBreadcrumb from "@/components/PageBreadcrumb/PageBreadcrumb";
import EnrollForm from "@/components/EnrollForm/EnrollForm";
import {
  buildPageMetadata,
  buildBreadcrumbSchema,
  JsonLd,
} from "@/lib/seo-helpers";

export const metadata = buildPageMetadata({
  title: "Enroll Now",
  description:
    "Reserve your seat for yoga teacher training, yoga retreats, Ayurveda or sound healing courses at Ashtanga Yoga In Rishikesh. Choose your course, dates and room.",
  path: "/enroll-now/",
  image: "/images/about-banner.webp",
});

export default function EnrollNowPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Enroll Now", path: "/enroll-now/" },
        ])}
      />
      <PageBreadcrumb
        title="Enroll Now"
        image="/images/about-banner.webp"
        breadcrumbs={[{ label: "Enroll Now" }]}
      />
      <EnrollForm />
    </>
  );
}
