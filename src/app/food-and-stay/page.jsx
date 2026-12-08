import PageBreadcrumb from "@/components/PageBreadcrumb/PageBreadcrumb";
import FoodAndStay from "@/components/FoodAndStay/FoodAndStay";
import {
  buildPageMetadata,
  buildBreadcrumbSchema,
  JsonLd,
} from "@/lib/seo-helpers";

export const metadata = buildPageMetadata({
  title: "Food & Accommodation in Rishikesh",
  description:
    "Explore clean private and shared rooms and fresh vegetarian sattvic meals included with our yoga courses and retreats in Rishikesh.",
  path: "/food-and-stay/",
  image: "/images/food-stay-banner.webp",
});

export default function FoodAndStayPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Food & Accommodation", path: "/food-and-stay/" },
        ])}
      />
      <PageBreadcrumb
        title="Food & Accommodation"
        image="/images/food-stay-banner.webp"
        breadcrumbs={[{ label: "Food & Accommodation" }]}
      />
      <FoodAndStay />
    </>
  );
}
