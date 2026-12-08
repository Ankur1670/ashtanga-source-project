import PageBreadcrumb from "@/components/PageBreadcrumb/PageBreadcrumb";
import CourseEnquirySection from "@/components/CourseSections/CourseEnquirySection";
import RetreatTop from "@/components/RetreatSections/RetreatTop";
import RetreatCarousel from "@/components/RetreatSections/RetreatCarousel";
import { RetreatButtonBand } from "@/components/RetreatSections/RetreatSections";
import {
  AyCoursesSection,
  AyPanchakarmaSection,
  AyTherapySection,
  AyCertificationSection,
  AyWhySection,
  AyOtherSection,
  AyCentreSection,
} from "@/components/AyurvedaSections/AyurvedaSections";
import {
  introAy,
  courses,
  panchakarma,
  therapy,
  certification,
  why,
  centre,
  readyAy,
  otherAy,
} from "@/components/AyurvedaSections/ayurveda-content";
import {
  buildPageMetadata,
  buildBreadcrumbSchema,
  buildCourseSchema,
  JsonLd,
} from "@/lib/seo-helpers";

export const metadata = buildPageMetadata({
  title: "Ayurveda Course in Rishikesh",
  description:
    "Learn authentic Ayurveda and hands-on Panchakarma therapies in Rishikesh. Choose a 7, 10, or 15 day certified course for beginners and practitioners.",
  path: "/ayurveda-course-in-rishikesh/",
  image: "/images/certified-course-1.webp",
});

const slides = [
  { src: "/images/certified-course-1.webp", alt: "Ayurveda course in Rishikesh" },
  { src: "/images/certified-course-2.webp", alt: "Panchakarma practical training" },
  { src: "/images/about-new-1.webp", alt: "Ayurveda and yoga study in Rishikesh" },
];

export default function AyurvedaCoursePage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Ayurveda Course", path: "/ayurveda-course-in-rishikesh/" },
          ]),
          buildCourseSchema({
            name: "Ayurveda & Panchakarma Course in Rishikesh",
            description:
              "7, 10, and 15 day residential Ayurveda and Panchakarma therapy training courses in Rishikesh.",
            path: "/ayurveda-course-in-rishikesh/",
            price: "364",
          }),
        ]}
      />
      <PageBreadcrumb
        title={introAy.h1}
        image="/images/about-banner.webp"
        breadcrumbs={[{ label: "Ayurveda Course" }]}
      />

      <CourseEnquirySection
        course={{
          defaultCourse: "Ayurveda",
          pricingOnly: true,
          packagesTitle: "Choose Your Ayurveda Course",
          packagesNote: "Fees include daily practical training and school certificate.",
          packages: courses.packages.map((p, idx) => ({
            name: p.title,
            caption: p.durationNote,
            price: p.price,
            note: p.daily,
            badge: idx === 1 ? "Popular" : undefined,
          })),
          leftTop: (
            <RetreatTop
              text={introAy.text}
              points={[
                { label: "Durations", value: "7, 10 or 15 Days", icon: "duration" },
                { label: "Batches", value: "Monthly & Flexible", icon: "start" },
                { label: "Level", value: "Beginner to Pro", icon: "level" },
                { label: "Certification", value: "School Certificate", icon: "spark" },
              ]}
            />
          ),
          leftBottom: (
            <RetreatCarousel slides={slides} label="Rishikesh, India" />
          ),
        }}
      />

      <AyCoursesSection data={courses} />
      <AyPanchakarmaSection data={panchakarma} />
      <AyTherapySection data={therapy} />
      <AyCertificationSection data={certification} />
      <AyWhySection data={why} />
      <AyCentreSection data={centre} />
      <RetreatButtonBand data={readyAy} image={5} />
      <AyOtherSection data={otherAy} tone="white" />
    </>
  );
}
