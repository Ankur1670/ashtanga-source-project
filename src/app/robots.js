export const dynamic = "force-static";

const SITE_URL = "https://www.ashtangayogainrishikesh.com";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
