import PageBreadcrumb from "@/components/PageBreadcrumb/PageBreadcrumb";
import ContactSection from "@/components/ContactSection/ContactSection";
import {
  buildPageMetadata,
  buildBreadcrumbSchema,
  JsonLd,
} from "@/lib/seo-helpers";

export const metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Contact Ashtanga Yoga In Rishikesh for course dates, fees, room options, and bookings at Jonk, Ram Jhula, Swargashram, Rishikesh.",
  path: "/contact-us/",
  image: "/images/contact-us-banner.webp",
});

export default function ContactUsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Contact Us", path: "/contact-us/" },
        ])}
      />
      <PageBreadcrumb
        title="Contact Us"
        image="/images/contact-us-banner.webp"
        breadcrumbs={[{ label: "Contact Us" }]}
      />
      <ContactSection />
    </>
  );
}
