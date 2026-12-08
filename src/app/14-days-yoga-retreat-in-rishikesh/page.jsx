import PageBreadcrumb from "@/components/PageBreadcrumb/PageBreadcrumb";
import CourseEnquirySection from "@/components/CourseSections/CourseEnquirySection";
import RetreatTop from "@/components/RetreatSections/RetreatTop";
import RetreatCarousel from "@/components/RetreatSections/RetreatCarousel";
import RetreatFaq from "@/components/RetreatSections/RetreatFaq";
import {
  RetreatGlanceSection,
  RetreatPlanSection,
  RetreatPracticeSection,
  RetreatWeekWhySection,
  RetreatButtonBand,
  RetreatOtherSection,
} from "@/components/RetreatSections/RetreatSections";
import {
  intro14,
  explained14,
  growth14,
  practice14,
  why14,
  ready14,
  other14,
} from "@/components/RetreatSections/retreat14-content";
import {
  buildPageMetadata,
  buildBreadcrumbSchema,
  buildCourseSchema,
  buildFaqSchema,
  JsonLd,
} from "@/lib/seo-helpers";

export const metadata = buildPageMetadata({
  title: "14 Days Yoga Retreat in Rishikesh",
  description:
    "Two transformative weeks in Rishikesh: 14 days yoga retreat with Hatha, Ashtanga & Vinyasa yoga, pranayama, sound healing, silent practice & Ayurveda.",
  path: "/14-days-yoga-retreat-in-rishikesh/",
  image: "/images/gallary-yoga-retreat-8.webp",
});

const slides = [
  { src: "/images/gallary-yoga-retreat-8.webp", alt: "14 days yoga retreat in Rishikesh" },
  { src: "/images/gallary-yoga-retreat-1.webp", alt: "Traditional yogic practice" },
  { src: "/images/gallary-yoga-retreat-7.webp", alt: "Himalayan foothills yoga retreat" },
];

const faqs = [
  {
    q: "How is the 14 days yoga retreat structured?",
    a: "Week one focuses on settling your nervous system, posture fundamentals, and breathwork; week two deepens into longer meditation, silent practice, philosophy, and sound healing.",
  },
  {
    q: "Is Ayurvedic care included in the 14 days retreat?",
    a: "Yes, simple Ayurvedic consultation and guidance on food and daily habits are part of the 14-day program.",
  },
];

export default function Retreat14DaysPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            {
              name: "14 Days Yoga Retreat",
              path: "/14-days-yoga-retreat-in-rishikesh/",
            },
          ]),
          buildCourseSchema({
            name: "14 Days Yoga Retreat in Rishikesh",
            description:
              "14 days / 13 nights holistic yoga, pranayama, sound healing, silent practice and Ayurvedic care retreat in Rishikesh.",
            path: "/14-days-yoga-retreat-in-rishikesh/",
            price: "749",
          }),
          buildFaqSchema(faqs),
        ]}
      />
      <PageBreadcrumb
        title={intro14.h1}
        image="/images/about-banner.webp"
        breadcrumbs={[{ label: "14 Days Yoga Retreat" }]}
      />

      <CourseEnquirySection
        course={{
          defaultCourse: "14 Days Yoga Retreat",
          pricingOnly: true,
          sharedPrice: "749",
          privatePrice: "899",
          leftTop: (
            <RetreatTop
              text={intro14.text}
              points={[
                { label: "Duration", value: "14 Days / 13 Nights", icon: "duration" },
                { label: "Dates", value: "Flexible Arrival", icon: "start" },
                { label: "Level", value: "All Levels", icon: "level" },
                { label: "Stay & Food", value: "Included", icon: "stay" },
              ]}
            />
          ),
          leftBottom: (
            <RetreatCarousel slides={slides} label="Rishikesh, India" />
          ),
        }}
      />

      <RetreatGlanceSection data={explained14} photos={{ what: 3, who: 6 }} />
      <RetreatPlanSection data={growth14} tone="grad" />
      <RetreatPracticeSection data={practice14} tone="white" />
      <RetreatWeekWhySection data={why14} photo={7} tone="grad" />
      <RetreatButtonBand data={ready14} image={9} />
      <RetreatFaq title="14 Days Yoga Retreat FAQs" faqs={faqs} />
      <RetreatOtherSection data={other14} tone="grad" />
    </>
  );
}
