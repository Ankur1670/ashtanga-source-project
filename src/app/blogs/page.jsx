import PageBreadcrumb from "@/components/PageBreadcrumb/PageBreadcrumb";
import HomeBlogs from "@/components/HomeBlogs/HomeBlogs";
import {
  buildPageMetadata,
  buildBreadcrumbSchema,
  JsonLd,
} from "@/lib/seo-helpers";

export const metadata = buildPageMetadata({
  title: "Yoga Blogs & Articles",
  description:
    "Read guides on yoga teacher training costs in India, learning yoga in Rishikesh, yoga poses, pranayama, meditation, and yogic living.",
  path: "/blogs/",
  image: "/blogs/200-hour-yoga-teacher-training-cost-in-india.webp",
});

export default function BlogsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([{ name: "Blogs", path: "/blogs/" }])}
      />
      <PageBreadcrumb
        title="Yoga Blogs"
        image="/images/about-banner.webp"
        breadcrumbs={[{ label: "Blogs" }]}
      />
      <HomeBlogs />
    </>
  );
}
