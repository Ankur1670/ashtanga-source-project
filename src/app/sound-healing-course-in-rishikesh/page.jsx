import PageBreadcrumb from "@/components/PageBreadcrumb/PageBreadcrumb";
import CourseEnquirySection from "@/components/CourseSections/CourseEnquirySection";
import RetreatTop from "@/components/RetreatSections/RetreatTop";
import RetreatCarousel from "@/components/RetreatSections/RetreatCarousel";
import RetreatFaq from "@/components/RetreatSections/RetreatFaq";
import { RetreatButtonBand } from "@/components/RetreatSections/RetreatSections";
import { AyOtherSection } from "@/components/AyurvedaSections/AyurvedaSections";
import {
  ShAboutSection,
  ShCoursesSection,
  ShCurriculumSection,
  ShInstrumentsSection,
  ShWhySection,
  ShReachSection,
} from "@/components/SoundSections/SoundSections";
import {
  introSh,
  about,
  courses,
  curriculum,
  instruments,
  why,
  reach,
  otherSh,
  readySh,
} from "@/components/SoundSections/sound-content";
import { faqs } from "./faqs";
import { metadata as seoMetadata, pageSchemas } from "./seo";

export const metadata = seoMetadata;

const slides = [
  { src: "/images/gallary-yoga-retreat-8.webp", alt: "Sound healing course in Rishikesh" },
  { src: "/images/gallary-yoga-retreat-4.webp", alt: "Tibetan singing bowls practice" },
  { src: "/images/gallary-yoga-retreat-9.webp", alt: "Sound bath meditation in Rishikesh" },
];

export default function SoundHealingCoursePage() {
  return (
    <>
      {pageSchemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <PageBreadcrumb
        title={introSh.h1}
        image="/images/about-banner.webp"
        breadcrumbs={[{ label: "Sound Healing Course" }]}
      />

      <CourseEnquirySection
        course={{
          defaultCourse: "Sound Healing",
          pricingOnly: true,
          packagesTitle: "Sound Healing Course Options",
          packagesNote: "Instruments are provided during training. Certificate included.",
          packages: courses.items.map((c, idx) => ({
            name: c.title,
            caption: c.level,
            price: c.fee.replace(/[^0-9]/g, ""),
            note: c.learn,
            badge: idx === 2 ? "Popular" : undefined,
          })),
          leftTop: (
            <RetreatTop
              text={introSh.text}
              points={[
                { label: "Durations", value: "1, 3, 5 or 7 Days", icon: "duration" },
                { label: "Batches", value: "Flexible Dates", icon: "start" },
                { label: "Level", value: "All Levels", icon: "level" },
                { label: "Certificate", value: "Included", icon: "spark" },
              ]}
            />
          ),
          leftBottom: (
            <RetreatCarousel slides={slides} label="Rishikesh, India" />
          ),
        }}
      />

      <ShAboutSection data={about} />
      <ShCoursesSection data={courses} />
      <ShCurriculumSection data={curriculum} />
      <ShInstrumentsSection data={instruments} />
      <ShWhySection data={why} />
      <ShReachSection data={reach} />
      <RetreatButtonBand data={readySh} image={8} />
      <RetreatFaq
        title="Sound Healing Course FAQs"
        faqs={faqs}
      />
      <AyOtherSection data={otherSh} tone="grad" />
    </>
  );
}
