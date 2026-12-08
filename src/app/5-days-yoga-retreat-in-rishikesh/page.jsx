import PageBreadcrumb from "@/components/PageBreadcrumb/PageBreadcrumb";
import CourseEnquirySection from "@/components/CourseSections/CourseEnquirySection";
import RetreatTop from "@/components/RetreatSections/RetreatTop";
import RetreatCarousel from "@/components/RetreatSections/RetreatCarousel";
import RetreatFaq from "@/components/RetreatSections/RetreatFaq";
import {
  RetreatGlanceSection,
  RetreatPlanSection,
  RetreatPracticeSection,
  RetreatBeyondSection,
  RetreatButtonBand,
  RetreatOtherSection,
} from "@/components/RetreatSections/RetreatSections";
import {
  intro5,
  explained,
  growth,
  practice,
  beyond,
  ready5,
  other5,
} from "@/components/RetreatSections/retreat5-content";
import {
  buildPageMetadata,
  buildBreadcrumbSchema,
  buildCourseSchema,
  buildFaqSchema,
  JsonLd,
} from "@/lib/seo-helpers";

export const metadata = buildPageMetadata({
  title: "5 Days Yoga Retreat in Rishikesh",
  description:
    "Experience a 5 days / 4 nights yoga retreat in Rishikesh with Hatha & Ashtanga yoga, pranayama, sound healing, Ganga Aarti, stay & sattvic food.",
  path: "/5-days-yoga-retreat-in-rishikesh/",
  image: "/images/gallary-yoga-retreat-3.webp",
});

const slides = [
  { src: "/images/gallary-yoga-retreat-3.webp", alt: "5 days yoga retreat in Rishikesh" },
  { src: "/images/gallary-yoga-retreat-5.webp", alt: "Morning yoga session in Rishikesh" },
  { src: "/images/gallary-yoga-retreat-8.webp", alt: "Sound healing and relaxation" },
];

const faqs = [
  {
    q: "Who is the 5 days yoga retreat suitable for?",
    a: "It is designed for beginners, working professionals taking a wellness break, and intermediate students wanting structured daily practice.",
  },
  {
    q: "Does the 5 days retreat include sound healing and excursions?",
    a: "Yes, daily Hatha/Ashtanga yoga, pranayama, guided meditation, a sound healing session, and local Rishikesh spiritual visits are part of the retreat.",
  },
];

export default function Retreat5DaysPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            {
              name: "5 Days Yoga Retreat",
              path: "/5-days-yoga-retreat-in-rishikesh/",
            },
          ]),
          buildCourseSchema({
            name: "5 Days Yoga Retreat in Rishikesh",
            description:
              "5 days / 4 nights Hatha & Ashtanga yoga, pranayama, meditation and sound healing retreat in Rishikesh.",
            path: "/5-days-yoga-retreat-in-rishikesh/",
            price: "299",
          }),
          buildFaqSchema(faqs),
        ]}
      />
      <PageBreadcrumb
        title={intro5.h1}
        image="/images/about-banner.webp"
        breadcrumbs={[{ label: "5 Days Yoga Retreat" }]}
      />

      <CourseEnquirySection
        course={{
          defaultCourse: "5 Days Yoga Retreat",
          pricingOnly: true,
          sharedPrice: "299",
          privatePrice: "369",
          leftTop: (
            <RetreatTop
              text={intro5.text}
              points={[
                { label: "Duration", value: "5 Days / 4 Nights", icon: "duration" },
                { label: "Dates", value: "Flexible Arrival", icon: "start" },
                { label: "Level", value: "Beginner to Int.", icon: "level" },
                { label: "Stay & Food", value: "Included", icon: "stay" },
              ]}
            />
          ),
          leftBottom: (
            <RetreatCarousel slides={slides} label="Rishikesh, India" />
          ),
        }}
      />

      <RetreatGlanceSection data={explained} photos={{ what: 4, who: 6 }} />
      <RetreatPlanSection data={growth} tone="grad" />
      <RetreatPracticeSection data={practice} tone="white" />
      <RetreatBeyondSection data={beyond} />
      <RetreatButtonBand data={ready5} image={7} />
      <RetreatFaq title="5 Days Yoga Retreat FAQs" faqs={faqs} />
      <RetreatOtherSection data={other5} tone="grad" />
    </>
  );
}
