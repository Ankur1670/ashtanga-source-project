import PageBreadcrumb from "@/components/PageBreadcrumb/PageBreadcrumb";
import CourseEnquirySection from "@/components/CourseSections/CourseEnquirySection";
import RetreatTop from "@/components/RetreatSections/RetreatTop";
import RetreatCarousel from "@/components/RetreatSections/RetreatCarousel";
import RetreatFaq from "@/components/RetreatSections/RetreatFaq";
import {
  RetreatWeekSection,
  RetreatBeginnersSection,
  RetreatPlanSection,
  RetreatPracticeSection,
  RetreatWeekWhySection,
  RetreatButtonBand,
  RetreatOtherSection,
} from "@/components/RetreatSections/RetreatSections";
import {
  intro7,
  week,
  beginners,
  themes,
  practice7,
  why7,
  ready7,
  other7,
} from "@/components/RetreatSections/retreat7-content";
import {
  buildPageMetadata,
  buildBreadcrumbSchema,
  buildCourseSchema,
  buildFaqSchema,
  JsonLd,
} from "@/lib/seo-helpers";

export const metadata = buildPageMetadata({
  title: "7 Days Yoga Retreat in Rishikesh",
  description:
    "Join a transformative 7 days yoga retreat in Rishikesh with themed daily practices, river-side yoga, pranayama, sound healing, and sattvic living.",
  path: "/7-days-yoga-retreat-in-rishikesh/",
  image: "/images/gallary-yoga-retreat-7.webp",
});

const slides = [
  { src: "/images/gallary-yoga-retreat-7.webp", alt: "7 days yoga retreat in Rishikesh" },
  { src: "/images/gallary-yoga-retreat-2.webp", alt: "Group yoga practice in Rishikesh" },
  { src: "/images/gallary-yoga-retreat-9.webp", alt: "Mindfulness by the Ganga" },
];

const faqs = [
  {
    q: "What makes the 7 days yoga retreat special?",
    a: "Each of the seven days follows a focused theme — breath, body, mind, silence, nature, and integration — giving you time to truly recharge.",
  },
  {
    q: "Can a complete beginner join the 7 days retreat?",
    a: "Yes, beginners are warmly welcomed. Teachers adapt postures and guide breathing and meditation clearly.",
  },
];

export default function Retreat7DaysPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            {
              name: "7 Days Yoga Retreat",
              path: "/7-days-yoga-retreat-in-rishikesh/",
            },
          ]),
          buildCourseSchema({
            name: "7 Days Yoga Retreat in Rishikesh",
            description:
              "7 days / 6 nights themed yoga retreat with river-side yoga, pranayama, meditation and sound healing in Rishikesh.",
            path: "/7-days-yoga-retreat-in-rishikesh/",
            price: "399",
          }),
          buildFaqSchema(faqs),
        ]}
      />
      <PageBreadcrumb
        title={intro7.h1}
        image="/images/about-banner.webp"
        breadcrumbs={[{ label: "7 Days Yoga Retreat" }]}
      />

      <CourseEnquirySection
        course={{
          defaultCourse: "7 Days Yoga Retreat",
          pricingOnly: true,
          sharedPrice: "399",
          privatePrice: "499",
          leftTop: (
            <RetreatTop
              text={intro7.text}
              points={[
                { label: "Duration", value: "7 Days / 6 Nights", icon: "duration" },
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

      <RetreatWeekSection data={week} photo={3} />
      <RetreatBeginnersSection data={beginners} photo={8} />
      <RetreatPlanSection data={themes} tone="white" />
      <RetreatPracticeSection data={practice7} tone="grad" />
      <RetreatWeekWhySection data={why7} photo={7} tone="white" />
      <RetreatButtonBand data={ready7} image={9} />
      <RetreatFaq title="7 Days Yoga Retreat FAQs" faqs={faqs} />
      <RetreatOtherSection data={other7} tone="grad" />
    </>
  );
}
