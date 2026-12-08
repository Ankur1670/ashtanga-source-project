import PolicyPage from "@/components/PolicyPage/PolicyPage";
import { refundPolicy } from "@/components/PolicyPage/policy-content";
import {
  buildPageMetadata,
  buildBreadcrumbSchema,
  JsonLd,
} from "@/lib/seo-helpers";

export const metadata = buildPageMetadata({
  title: "Refund Policy",
  description:
    "Review the course fee, advance deposit, rescheduling, cancellation, and refund policy at Ashtanga Yoga In Rishikesh.",
  path: "/refund-policy/",
  image: "/images/payment-banner.webp",
});

export default function RefundPolicyPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Refund Policy", path: "/refund-policy/" },
        ])}
      />
      <PolicyPage
        title="Refund Policy"
        banner="/images/payment-banner.webp"
        data={refundPolicy}
      />
    </>
  );
}
