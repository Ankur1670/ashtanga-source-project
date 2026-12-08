import PageBreadcrumb from "@/components/PageBreadcrumb/PageBreadcrumb";
import CourseEnquirySection from "@/components/CourseSections/CourseEnquirySection";
import Hour200AboutSection from "@/components/CourseSections/Hour200AboutSection";
import Hour200AudienceSection from "@/components/CourseSections/Hour200AudienceSection";
import Hour200GainSection from "@/components/CourseSections/Hour200GainSection";
import Hour200SyllabusSection from "@/components/CourseSections/Hour200SyllabusSection";
import ScheduleSection from "@/components/CourseSections/ScheduleSection";
import PriceTableSection from "@/components/CourseSections/PriceTableSection";
import Hour200AssessmentSection from "@/components/CourseSections/Hour200AssessmentSection";
import Hour200WhyChooseSection from "@/components/CourseSections/Hour200WhyChooseSection";
import Hour200YogaAllianceSection from "@/components/CourseSections/Hour200YogaAllianceSection";
import GallerySection from "@/components/CourseSections/GallerySection";
import FaqSection from "@/components/CourseSections/FaqSection";
import CtaSection from "@/components/CourseSections/CtaSection";
import {
  buildPageMetadata,
  buildBreadcrumbSchema,
  buildCourseSchema,
  buildFaqSchema,
  JsonLd,
} from "@/lib/seo-helpers";

export const metadata = buildPageMetadata({
  title: "200 Hour Yoga Teacher Training in Rishikesh",
  description:
    "Yoga Alliance RYT-200 certified 200 hour yoga teacher training in Rishikesh. 24-day residential Ashtanga Vinyasa & Hatha TTC with meals and accommodation.",
  path: "/200-hour-yoga-teacher-training-in-rishikesh/",
  image: "/images/gallary-200-hour-1.webp",
});

const hour200Faqs = [
  {
    q: "Is the 200 hour yoga teacher training Yoga Alliance certified?",
    answer:
      "Yes, upon successful completion you receive a Yoga Alliance RYT-200 recognized certificate allowing you to register and teach globally.",
  },
  {
    q: "Can beginners join the 200 hour yoga TTC in Rishikesh?",
    answer:
      "Yes. Beginners as well as regular practitioners who want to deepen their practice or begin teaching professionally are welcome.",
  },
  {
    q: "What is included in the 200 hour course fees?",
    answer:
      "Your tuition, Yoga Alliance certification, 24 days accommodation (shared or private), three daily sattvic meals, herbal tea, and study materials are included.",
  },
];

export default function Course200HourPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            {
              name: "200 Hour Yoga TTC",
              path: "/200-hour-yoga-teacher-training-in-rishikesh/",
            },
          ]),
          buildCourseSchema({
            name: "200 Hour Yoga Teacher Training in Rishikesh",
            description:
              "Yoga Alliance RYT-200 certified 24-day residential Ashtanga Vinyasa & Hatha yoga teacher training in Rishikesh.",
            path: "/200-hour-yoga-teacher-training-in-rishikesh/",
            price: "999",
          }),
          buildFaqSchema(hour200Faqs),
        ]}
      />
      <PageBreadcrumb
        title="200 Hour Yoga Teacher Training in Rishikesh"
        image="/images/100-hour-banner.webp"
        breadcrumbs={[{ label: "200 Hour Yoga TTC" }]}
      />
      <CourseEnquirySection
        course={{
          defaultCourse: "200 Hour Yoga TTC",
          duration: "24 Days",
          dates: "3rd of Every Month",
          level: "Beginner to Intermediate",
          certification: "Yoga Alliance RYT-200",
          sharedPrice: "999",
          privatePrice: "1149",
          description: [
            "Our 200 hour yoga teacher training in Rishikesh is a Yoga Alliance certified 24-day residential course designed to build a complete foundation in Ashtanga Vinyasa, Hatha yoga, pranayama, meditation, philosophy, anatomy, and teaching methodology.",
            "Whether you want to become a confident yoga teacher or immerse yourself deeply in traditional yogic living by the Ganga, our experienced teachers guide every step in small, personal groups.",
          ],
          hourBreakdown: {
            total: 200,
            items: [
              { title: "Techniques, Training & Practice", hours: 100, icon: "asana" },
              { title: "Teaching Methodology", hours: 25, icon: "teaching" },
              { title: "Anatomy & Physiology", hours: 20, icon: "anatomy" },
              { title: "Yoga Philosophy & Lifestyle", hours: 30, icon: "humanities" },
              { title: "Practicum & Self-Study", hours: 25, icon: "study" },
            ],
          },
        }}
      />
      <Hour200AboutSection />
      <Hour200AudienceSection />
      <Hour200GainSection />
      <Hour200SyllabusSection />
      <ScheduleSection
        hours="200"
        tiles={[
          { src: "/images/gallary-200-hour-1.webp", alt: "200 hour yoga meditation session" },
          { src: "/images/gallary-200-hour-3.webp", alt: "200 hour asana alignment class" },
          { src: "/images/gallary-200-hour-5.webp", alt: "200 hour outdoor yoga practice" },
          { src: "/images/gallary-200-hour-2.webp", alt: "200 hour Ashtanga yoga practice" },
        ]}
      />
      <PriceTableSection hours="200" privatePrice="1149" sharedPrice="999" />
      <Hour200AssessmentSection />
      <Hour200WhyChooseSection />
      <Hour200YogaAllianceSection />
      <GallerySection
        photos={[
          "gallary-200-hour-1.webp",
          "gallary-200-hour-2.webp",
          "gallary-200-hour-3.webp",
          "gallary-200-hour-4.webp",
          "gallary-200-hour-5.webp",
          "gallary-200-hour-6.webp",
          "gallary-200-hour-7.webp",
          "gallary-200-hour-8.webp",
          "gallary-200-hour-9.webp",
        ]}
      />
      <FaqSection
        faqs={hour200Faqs}
        titleStart="Frequently Asked Questions on"
        titleEm="200 Hour Yoga Teacher Training"
        titleEnd="In Rishikesh"
      />
      <CtaSection />
    </>
  );
}
