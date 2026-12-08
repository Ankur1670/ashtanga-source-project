import PageBreadcrumb from "@/components/PageBreadcrumb/PageBreadcrumb";
import CourseEnquirySection from "@/components/CourseSections/CourseEnquirySection";
import AboutSection from "@/components/CourseSections/AboutSection";
import AudienceSection from "@/components/CourseSections/AudienceSection";
import GainSection from "@/components/CourseSections/GainSection";
import SyllabusSection from "@/components/CourseSections/SyllabusSection";
import ScheduleSection from "@/components/CourseSections/ScheduleSection";
import PriceTableSection from "@/components/CourseSections/PriceTableSection";
import AssessmentSection from "@/components/CourseSections/AssessmentSection";
import WhyChooseSection from "@/components/CourseSections/WhyChooseSection";
import GallerySection from "@/components/CourseSections/GallerySection";
import FaqSection from "@/components/CourseSections/FaqSection";
import { FAQS } from "@/components/CourseSections/faq100-data";
import CtaSection from "@/components/CourseSections/CtaSection";
import {
  buildPageMetadata,
  buildBreadcrumbSchema,
  buildCourseSchema,
  buildFaqSchema,
  JsonLd,
} from "@/lib/seo-helpers";

export const metadata = buildPageMetadata({
  title: "100 Hour Yoga Teacher Training in Rishikesh",
  description:
    "Join our 15-day 100 hour yoga teacher training in Rishikesh. Learn Ashtanga Vinyasa, Hatha yoga, pranayama, meditation & philosophy with stay and sattvic meals.",
  path: "/100-hour-yoga-teacher-training-in-rishikesh/",
  image: "/images/100-hour-banner.webp",
});

export default function Course100HourPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            {
              name: "100 Hour Yoga TTC",
              path: "/100-hour-yoga-teacher-training-in-rishikesh/",
            },
          ]),
          buildCourseSchema({
            name: "100 Hour Yoga Teacher Training in Rishikesh",
            description:
              "15-day residential yoga teacher training course in Rishikesh covering Ashtanga Vinyasa, Hatha yoga, pranayama, meditation, philosophy and anatomy.",
            path: "/100-hour-yoga-teacher-training-in-rishikesh/",
            price: "549",
          }),
          buildFaqSchema(FAQS),
        ]}
      />
      <PageBreadcrumb
        title="100 Hour Yoga Teacher Training in Rishikesh"
        image="/images/100-hour-banner.webp"
        breadcrumbs={[{ label: "100 Hour Yoga TTC" }]}
      />
      <CourseEnquirySection
        course={{
          defaultCourse: "100 Hour Yoga TTC",
          hourBreakdown: {
            total: 100,
            items: [
              { title: "Asana, Pranayama & Alignment", hours: 45, icon: "asana" },
              { title: "Anatomy & Physiology", hours: 15, icon: "anatomy" },
              { title: "Yoga Philosophy & Ethics", hours: 15, icon: "humanities" },
              { title: "Teaching Methodology", hours: 13, icon: "teaching" },
              { title: "Self-Study & Practice", hours: 12, icon: "study" },
            ],
          },
        }}
      />
      <AboutSection />
      <AudienceSection />
      <GainSection />
      <SyllabusSection />
      <ScheduleSection hours="100" />
      <PriceTableSection hours="100" privatePrice="649" sharedPrice="549" />
      <AssessmentSection />
      <WhyChooseSection />
      <GallerySection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
