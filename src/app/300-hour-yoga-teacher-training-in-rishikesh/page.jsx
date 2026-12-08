import PageBreadcrumb from "@/components/PageBreadcrumb/PageBreadcrumb";
import CourseEnquirySection from "@/components/CourseSections/CourseEnquirySection";
import Hour300WhatIsSection from "@/components/CourseSections/Hour300WhatIsSection";
import Hour300WhoSection from "@/components/CourseSections/Hour300WhoSection";
import Hour300HoursSection from "@/components/CourseSections/Hour300HoursSection";
import Hour300SyllabusSection from "@/components/CourseSections/Hour300SyllabusSection";
import ScheduleSection from "@/components/CourseSections/ScheduleSection";
import PriceTableSection from "@/components/CourseSections/PriceTableSection";
import Hour300CertificationSection from "@/components/CourseSections/Hour300CertificationSection";
import Hour300CultureSection from "@/components/CourseSections/Hour300CultureSection";
import Hour300WhyRishikeshSection from "@/components/CourseSections/Hour300WhyRishikeshSection";
import Hour300WhyTakeSection from "@/components/CourseSections/Hour300WhyTakeSection";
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
  title: "300 Hour Yoga Teacher Training in Rishikesh",
  description:
    "Advance your teaching with our Yoga Alliance RYT-300 certified 300 hour yoga teacher training in Rishikesh. 28-day immersive training with stay and meals.",
  path: "/300-hour-yoga-teacher-training-in-rishikesh/",
  image: "/images/gallary-300-hour-1.webp",
});

const hour300Faqs = [
  {
    q: "Who is eligible for the 300 hour yoga teacher training?",
    answer:
      "Students who have already completed a 200 hour yoga teacher training course (from any Yoga Alliance recognized school) can join the 300 hour program.",
  },
  {
    q: "What certification do I receive after the 300 hour course?",
    answer:
      "You receive a Yoga Alliance RYT-300 certificate, which combines with your 200 hour certification to qualify for RYT-500 registration.",
  },
  {
    q: "What is covered in the 300 hour syllabus?",
    answer:
      "Advanced Hatha and Vinyasa sequences, Ashtanga Primary and Intermediate elements, deeper pranayama, meditation, therapeutic adjustments, yoga philosophy, and anatomy.",
  },
];

export default function Course300HourPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            {
              name: "300 Hour Yoga TTC",
              path: "/300-hour-yoga-teacher-training-in-rishikesh/",
            },
          ]),
          buildCourseSchema({
            name: "300 Hour Yoga Teacher Training in Rishikesh",
            description:
              "Yoga Alliance RYT-300 certified 28-day advanced residential yoga teacher training in Rishikesh.",
            path: "/300-hour-yoga-teacher-training-in-rishikesh/",
            price: "1249",
          }),
          buildFaqSchema(hour300Faqs),
        ]}
      />
      <PageBreadcrumb
        title="300 Hour Yoga Teacher Training in Rishikesh"
        image="/images/100-hour-banner.webp"
        breadcrumbs={[{ label: "300 Hour Yoga TTC" }]}
      />
      <CourseEnquirySection
        course={{
          defaultCourse: "300 Hour Yoga TTC",
          duration: "28 Days",
          dates: "3rd of Every Month",
          level: "Intermediate to Advanced",
          certification: "Yoga Alliance RYT-300",
          sharedPrice: "1249",
          privatePrice: "1399",
          description: [
            "Our 300 hour yoga teacher training in Rishikesh is an advanced residential program for 200-hour certified teachers ready to refine their practice, study deeper yogic philosophy, and master therapeutic hands-on adjustments.",
            "Across 24 training days (216 classroom hours, 48 self-study hours, and 36 pre-course assignment hours), you graduate eligible for RYT-500 registration with Yoga Alliance.",
          ],
          hourBreakdown: {
            total: 300,
            items: [
              { title: "Training & Practice Classes", hours: 216, icon: "classes" },
              { title: "Daily Self-Study", hours: 48, icon: "study" },
              { title: "Pre-Course Assignment", hours: 36, icon: "assignment" },
            ],
          },
        }}
      />
      <Hour300WhatIsSection />
      <Hour300WhoSection />
      <Hour300HoursSection />
      <Hour300SyllabusSection />
      <ScheduleSection
        hours="300"
        tiles={[
          { src: "/images/gallary-300-hour-1.webp", alt: "300 hour advanced yoga practice" },
          { src: "/images/gallary-300-hour-3.webp", alt: "300 hour teacher training alignment" },
          { src: "/images/gallary-300-hour-5.webp", alt: "300 hour classroom philosophy" },
          { src: "/images/gallary-300-hour-7.webp", alt: "300 hour group yoga session" },
        ]}
      />
      <PriceTableSection hours="300" privatePrice="1399" sharedPrice="1249" />
      <Hour300CertificationSection />
      <Hour300CultureSection />
      <Hour300WhyRishikeshSection />
      <Hour300WhyTakeSection />
      <GallerySection
        photos={[
          "gallary-300-hour-1.webp",
          "gallary-300-hour-2.webp",
          "gallary-300-hour-3.webp",
          "gallary-300-hour-4.webp",
          "gallary-300-hour-5.webp",
          "gallary-300-hour-6.webp",
          "gallary-300-hour-7.webp",
          "gallary-300-hour-8.webp",
          "gallary-300-hour-9.webp",
        ]}
      />
      <FaqSection
        faqs={hour300Faqs}
        titleStart="Frequently Asked Questions on"
        titleEm="300 Hour Yoga Teacher Training"
        titleEnd="In Rishikesh"
      />
      <CtaSection />
    </>
  );
}
