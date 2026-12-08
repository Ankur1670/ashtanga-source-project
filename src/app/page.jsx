import Hero from "@/components/Hero/Hero";
import HomeAbout from "@/components/HomeAbout/HomeAbout";
import CoursesSection from "@/components/CoursesSection/CoursesSection";
import {
  HomeWhySection,
  HomeStylesSection,
  HomeInstructorSection,
  HomeLifeSection,
} from "@/components/HomeSections/HomeSections";
import AccreditationSection from "@/components/AccreditationSection/AccreditationSection";
import CertificationSection from "@/components/CertificationSection/CertificationSection";
import CurriculumSection from "@/components/CurriculumSection/CurriculumSection";
import SpiritualGurus from "@/components/SpiritualGurus/SpiritualGurus";
import YogaTeachers from "@/components/YogaTeachers/YogaTeachers";
import Testimonials from "@/components/Testimonials/Testimonials";
import VideoTestimonials from "@/components/VideoTestimonials/VideoTestimonials";
import WhyChooseUs from "@/components/WhyChooseUs/WhyChooseUs";
import RishikeshJourney from "@/components/RishikeshJourney/RishikeshJourney";
import TravelAssistance from "@/components/TravelAssistance/TravelAssistance";
import SocialGallery from "@/components/SocialGallery/SocialGallery";
import HomeBlogs from "@/components/HomeBlogs/HomeBlogs";
import HomeFAQs from "@/components/HomeFAQs/HomeFAQs";
import TransformationCTA from "@/components/TransformationCTA/TransformationCTA";
import { faqs } from "@/components/HomeFAQs/faqs";

export const metadata = {
  title: "Ashtanga Yoga In Rishikesh | Classes, Teacher Training & Retreats",
  description:
    "Practice authentic Ashtanga, Hatha & Vinyasa yoga in Rishikesh, India. Yoga Alliance certified 100, 200 & 300 hour teacher trainings, retreats & Ayurveda.",
  alternates: { canonical: "/" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Hero />
      <HomeAbout />
      <HomeWhySection />
      <CoursesSection />
      <AccreditationSection />
      <CertificationSection />
      <HomeStylesSection />
      <CurriculumSection />
      <HomeInstructorSection />
      <SpiritualGurus />
      <YogaTeachers />
      <HomeLifeSection />
      <WhyChooseUs />
      <RishikeshJourney />
      <TravelAssistance />
      <Testimonials />
      <VideoTestimonials />
      <SocialGallery />
      <HomeBlogs />
      <HomeFAQs />
      <TransformationCTA />
    </>
  );
}
