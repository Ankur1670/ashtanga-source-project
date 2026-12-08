import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const bootstrapScss = path.join(__dirname, "node_modules", "bootstrap", "scss");

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  // Development only: lets the page run its JavaScript when it is opened as
  // http://127.0.0.1:3000 (the dashboard preview does this) and not only as
  // http://localhost:3000. Without it the page loads but nothing interactive works.
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
  },
  sassOptions: {
    // Lets Bootstrap's internal @import "mixins/..." etc. resolve on every OS/bundler.
    loadPaths: [bootstrapScss],
    includePaths: [bootstrapScss],
    // Bootstrap 5.3 still uses legacy Sass APIs; keep output clean.
    silenceDeprecations: [
      "import",
      "global-builtin",
      "color-functions",
      "if-function",
      "legacy-js-api",
    ],
    quietDeps: true,
  },
};

export default nextConfig;
