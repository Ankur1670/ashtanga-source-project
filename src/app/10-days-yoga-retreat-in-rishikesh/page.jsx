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
  intro10,
  explained10,
  growth10,
  practice10,
  beyond10,
  ready10,
  other10,
} from "@/components/RetreatSections/retreat10-content";
import {
  buildPageMetadata,
  buildBreadcrumbSchema,
  buildCourseSchema,
  buildFaqSchema,
  JsonLd,
} from "@/lib/seo-helpers";

export const metadata = buildPageMetadata({
  title: "10 Days Yoga Retreat in Rishikesh",
  description:
    "Deepen your yoga practice on a 10 days yoga retreat in Rishikesh with Ashtanga & Hatha yoga, pranayama, meditation, Ayurveda & cultural immersions.",
  path: "/10-days-yoga-retreat-in-rishikesh/",
  image: "/images/gallary-yoga-retreat-2.webp",
});

const slides = [
  { src: "/images/gallary-yoga-retreat-2.webp", alt: "10 days yoga retreat in Rishikesh" },
  { src: "/images/gallary-yoga-retreat-6.webp", alt: "Asana and pranayama training" },
  { src: "/images/gallary-yoga-retreat-8.webp", alt: "Evening relaxation in Rishikesh" },
];

const faqs = [
  {
    q: "What will I gain from a 10 days yoga retreat?",
    a: "Ten days allow your body to adapt to a steady yogic routine, deepen flexibility and breath awareness, and build lasting meditation habits.",
  },
  {
    q: "Are meals and excursions included?",
    a: "Yes, clean accommodation, three daily vegetarian sattvic meals, herbal teas, and guided local cultural excursions are included.",
  },
];

export default function Retreat10DaysPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            {
              name: "10 Days Yoga Retreat",
              path: "/10-days-yoga-retreat-in-rishikesh/",
            },
          ]),
          buildCourseSchema({
            name: "10 Days Yoga Retreat in Rishikesh",
            description:
              "10 days / 9 nights residential yoga, meditation and cultural immersion retreat in Rishikesh.",
            path: "/10-days-yoga-retreat-in-rishikesh/",
            price: "549",
          }),
          buildFaqSchema(faqs),
        ]}
      />
      <PageBreadcrumb
        title={intro10.h1}
        image="/images/about-banner.webp"
        breadcrumbs={[{ label: "10 Days Yoga Retreat" }]}
      />

      <CourseEnquirySection
        course={{
          defaultCourse: "10 Days Yoga Retreat",
          pricingOnly: true,
          sharedPrice: "549",
          privatePrice: "679",
          leftTop: (
            <RetreatTop
              text={intro10.text}
              points={[
                { label: "Duration", value: "10 Days / 9 Nights", icon: "duration" },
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

      <RetreatGlanceSection data={explained10} photos={{ what: 4, who: 6 }} />
      <RetreatPlanSection data={growth10} tone="grad" />
      <RetreatPracticeSection data={practice10} tone="white" />
      <RetreatBeyondSection data={beyond10} />
      <RetreatButtonBand data={ready10} image={5} />
      <RetreatFaq title="10 Days Yoga Retreat FAQs" faqs={faqs} />
      <RetreatOtherSection data={other10} tone="grad" />
    </>
  );
}
