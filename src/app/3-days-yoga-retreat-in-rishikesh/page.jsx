import PageBreadcrumb from "@/components/PageBreadcrumb/PageBreadcrumb";
import CourseEnquirySection from "@/components/CourseSections/CourseEnquirySection";
import RetreatTop from "@/components/RetreatSections/RetreatTop";
import RetreatCarousel from "@/components/RetreatSections/RetreatCarousel";
import RetreatFaq from "@/components/RetreatSections/RetreatFaq";
import {
  RetreatGlanceSection,
  RetreatPlanSection,
  RetreatOfferSection,
  RetreatWhySection,
  RetreatInclusionSection,
  RetreatButtonBand,
  RetreatOtherSection,
} from "@/components/RetreatSections/RetreatSections";
import {
  intro,
  glance,
  plan,
  band,
  other,
} from "@/components/RetreatSections/retreat-content";
import {
  buildPageMetadata,
  buildBreadcrumbSchema,
  buildCourseSchema,
  buildFaqSchema,
  JsonLd,
} from "@/lib/seo-helpers";

export const metadata = buildPageMetadata({
  title: "3 Days Yoga Retreat in Rishikesh",
  description:
    "Unwind with our 3 days / 2 nights yoga retreat in Rishikesh by the Ganga. Includes gentle yoga, pranayama, meditation, Ganga Aarti, stay & sattvic meals.",
  path: "/3-days-yoga-retreat-in-rishikesh/",
  image: "/images/gallary-yoga-retreat-1.webp",
});

const slides = [
  { src: "/images/gallary-yoga-retreat-1.webp", alt: "3 days yoga retreat in Rishikesh" },
  { src: "/images/gallary-yoga-retreat-3.webp", alt: "Yoga practice by the Ganga" },
  { src: "/images/gallary-yoga-retreat-7.webp", alt: "Meditation and breathwork in Rishikesh" },
];

const faqs = [
  {
    q: "Do I need yoga experience for the 3 days yoga retreat?",
    a: "No prior yoga experience is required. Our sessions are gentle, beginner-friendly, and guided step by step.",
  },
  {
    q: "What is included in the 3 days yoga retreat package?",
    a: "Your 3 days / 2 nights stay, three daily sattvic vegetarian meals, herbal tea, daily yoga & pranayama classes, meditation, and Ganga Aarti visit are included.",
  },
  {
    q: "When do batches start?",
    a: "Batches run on flexible dates throughout the year. Contact us with your preferred arrival date to reserve your room.",
  },
];

export default function Retreat3DaysPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            {
              name: "3 Days Yoga Retreat",
              path: "/3-days-yoga-retreat-in-rishikesh/",
            },
          ]),
          buildCourseSchema({
            name: "3 Days Yoga Retreat in Rishikesh",
            description:
              "3 days / 2 nights beginner-friendly yoga and meditation retreat by the Ganga in Rishikesh.",
            path: "/3-days-yoga-retreat-in-rishikesh/",
            price: "189",
          }),
          buildFaqSchema(faqs),
        ]}
      />
      <PageBreadcrumb
        title={intro.h1}
        image="/images/about-banner.webp"
        breadcrumbs={[{ label: "3 Days Yoga Retreat" }]}
      />

      <CourseEnquirySection
        course={{
          defaultCourse: "3 Days Yoga Retreat",
          pricingOnly: true,
          sharedPrice: "189",
          privatePrice: "239",
          leftTop: (
            <RetreatTop
              text={intro.text}
              points={[
                { label: "Duration", value: "3 Days / 2 Nights", icon: "duration" },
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

      <RetreatGlanceSection data={glance} photos={{ what: 2, who: 6 }} />
      <RetreatPlanSection data={plan} tone="grad" />
      <RetreatOfferSection />
      <RetreatWhySection />
      <RetreatInclusionSection />
      <RetreatButtonBand data={band} image={9} />
      <RetreatFaq title="3 Days Yoga Retreat FAQs" faqs={faqs} />
      <RetreatOtherSection data={other} tone="grad" />
    </>
  );
}
