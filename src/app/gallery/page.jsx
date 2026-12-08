import PageBreadcrumb from "@/components/PageBreadcrumb/PageBreadcrumb";
import Gallery from "@/components/Gallery/Gallery";
import {
  buildPageMetadata,
  buildBreadcrumbSchema,
  JsonLd,
} from "@/lib/seo-helpers";

export const metadata = buildPageMetadata({
  title: "Our Yoga School Gallery",
  description:
    "Browse photos from our 100, 200 & 300 hour yoga teacher training batches, yoga retreats, sattvic meals, and ashram rooms in Rishikesh.",
  path: "/gallery/",
  image: "/images/gallery-banner.webp",
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([{ name: "Our Gallery", path: "/gallery/" }])}
      />
      <PageBreadcrumb
        title="Our Gallery"
        image="/images/gallery-banner.webp"
        breadcrumbs={[{ label: "Our Gallery" }]}
      />
      <Gallery />
    </>
  );
}
