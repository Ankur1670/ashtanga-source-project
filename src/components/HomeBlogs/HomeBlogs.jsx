
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MoveRight } from "lucide-react";
import "./HomeBlogs.scss";

const blogs = [
  {
    id: "01",
    title: "How much does a 200-hour yoga teacher training cost in India?",
    image: "/blogs/200-hour-yoga-teacher-training-cost-in-india.webp",
    alt: "200 Hour Yoga Teacher Training Cost",
    href: "/200-hour-yoga-teacher-training-cost-in-india/",
    category: "YOGA TEACHER TRAINING",
  },
  {
    id: "02",
    title: "How much does it cost to learn yoga in Rishikesh?",
    image: "/blogs/how-much-does-it-cost-to-learn-yoga-in-the-rishikesh.webp",
    alt: "Cost of Learning Yoga In Rishikesh",
    href: "/how-much-does-it-cost-to-learn-yoga-in-the-rishikesh/",
    category: "YOGA IN RISHIKESH",
  },
  {
    id: "03",
    title: "Bridge Pose Yoga: Improve Flexibility, Strength, and Spinal Health",
    image: "/blogs/bridge-pose-yoga.webp",
    alt: "Bridge Pose Yoga",
    href: "/bridge-pose-yoga/",
    category: "YOGA POSES",
  },
];

function BlogCard({ blog }) {
  return (
    <article className="home-blog-card">
      <Link
        href={blog.href}
        className="home-blog-image-link"
        aria-label={`Read ${blog.title}`}
      >
        <div className="home-blog-image">
          <Image
            src={blog.image}
            alt={blog.alt}
            title={blog.alt}
            fill
            sizes="(max-width: 575px) 100vw, (max-width: 991px) 50vw, 33vw"
            className="home-blog-image-element"
          />

          <span className="home-blog-image-shade" aria-hidden="true" />
          <span className="home-blog-number">{blog.id}</span>
        </div>
      </Link>

      <div className="home-blog-content">
        <span className="home-blog-category">
          <span aria-hidden="true" />
          {blog.category}
        </span>

        <h3>
          <Link href={blog.href}>{blog.title}</Link>
        </h3>

        <div className="home-blog-bottom">
          <Link href={blog.href} className="home-blog-read-link">
            Read Article
            <MoveRight size={17} aria-hidden="true" />
          </Link>

          <span className="home-blog-bottom-line" aria-hidden="true" />
        </div>
      </div>
    </article>
  );
}

export default function HomeBlogs() {
  return (
    <section
      className="home-blogs-section"
      aria-labelledby="home-blogs-title"
    >
      <span
        className="home-blogs-background-glow home-blogs-glow-one"
        aria-hidden="true"
      />
      <span
        className="home-blogs-background-glow home-blogs-glow-two"
        aria-hidden="true"
      />

      <div className="container home-blogs-container">
        <header className="home-blogs-heading">
          <span className="home-blogs-eyebrow">
            KNOWLEDGE FOR YOUR JOURNEY
          </span>

          <h2 id="home-blogs-title">
            Explore Our <span>Blogs</span>
          </h2>

          <p>
            Insights, guidance and inspiration to support your yoga journey.
          </p>
        </header>

        <div className="row g-4 home-blogs-grid">
          {blogs.map((blog) => (
            <div className="col-lg-4 col-md-6" key={blog.id}>
              <BlogCard blog={blog} />
            </div>
          ))}
        </div>

        <div className="home-blogs-footer">
          <span className="home-blogs-footer-note">
            <span className="home-blogs-footer-dot" aria-hidden="true" />
            KEEP LEARNING. KEEP GROWING.
          </span>

          <Link href="/blogs/" className="home-blogs-all-button">
            Explore All Blogs
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
