export const dynamic = "force-static";

const SITE_URL = "https://www.ashtangayogainrishikesh.com";

const routes = [
  "/",
  "/about-school/",
  "/yoga-teachers/",
  "/food-and-stay/",
  "/gallery/",
  "/blogs/",
  "/200-hour-yoga-teacher-training-cost-in-india/",
  "/how-much-does-it-cost-to-learn-yoga-in-the-rishikesh/",
  "/bridge-pose-yoga/",
  "/contact-us/",
  "/payment/",
  "/enroll-now/",
  "/privacy-policy/",
  "/refund-policy/",
  "/100-hour-yoga-teacher-training-in-rishikesh/",
  "/200-hour-yoga-teacher-training-in-rishikesh/",
  "/300-hour-yoga-teacher-training-in-rishikesh/",
  "/sound-healing-course-in-rishikesh/",
  "/ayurveda-course-in-rishikesh/",
  "/3-days-yoga-retreat-in-rishikesh/",
  "/5-days-yoga-retreat-in-rishikesh/",
  "/7-days-yoga-retreat-in-rishikesh/",
  "/10-days-yoga-retreat-in-rishikesh/",
  "/14-days-yoga-retreat-in-rishikesh/",
];

export default function sitemap() {
  const lastModified = new Date();
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified,
    changeFrequency: "monthly",
    priority: route === "/" ? 1.0 : route.includes("teacher-training") ? 0.9 : 0.7,
  }));
}
