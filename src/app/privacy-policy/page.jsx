import PolicyPage from "@/components/PolicyPage/PolicyPage";
import { privacyPolicy } from "@/components/PolicyPage/policy-content";
import {
  buildPageMetadata,
  buildBreadcrumbSchema,
  JsonLd,
} from "@/lib/seo-helpers";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Read the privacy policy of Ashtanga Yoga In Rishikesh regarding student enquiries, course bookings, and personal data protection.",
  path: "/privacy-policy/",
  image: "/images/about-banner.webp",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Privacy Policy", path: "/privacy-policy/" },
        ])}
      />
      <PolicyPage
        title="Privacy Policy"
        banner="/images/about-banner.webp"
        data={privacyPolicy}
      />
    </>
  );
}
