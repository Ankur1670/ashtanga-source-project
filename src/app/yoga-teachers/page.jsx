
import Image from "next/image";
import PageBreadcrumb from "@/components/PageBreadcrumb/PageBreadcrumb";
import "./yoga-teachers.scss";

const siteUrl = "https://www.ashtangayogainrishikesh.com";

export const metadata = {
  title: "Our Yoga Teachers in Rishikesh",
  description:
    "Meet our experienced yoga teachers in Rishikesh and explore their knowledge of traditional yoga, asana, pranayama, meditation, and yogic philosophy.",
  alternates: {
    canonical: "/yoga-teachers/",
  },
  openGraph: {
    title: "Our Yoga Teachers in Rishikesh | Ashtanga Yoga In Rishikesh",
    description:
      "Meet our yoga teachers and explore their experience in Hatha Yoga, meditation, pranayama, yoga philosophy, anatomy, Ayurveda and sound therapy.",
    url: `${siteUrl}/yoga-teachers/`,
    siteName: "Ashtanga Yoga In Rishikesh",
    type: "website",
    images: [
      {
        url: `${siteUrl}/images/yoga-teachers-banner.webp`,
        alt: "Yoga teachers at Ashtanga Yoga in Rishikesh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Yoga Teachers in Rishikesh | Ashtanga Yoga In Rishikesh",
    description:
      "Meet our experienced yoga teachers in Rishikesh.",
    images: [`${siteUrl}/images/yoga-teachers-banner.webp`],
  },
};

const teachers = [
  {
    id: "01",
    role: "Founder / Yoga Teacher",
    name: "Yogi Neeraj Rayal",
    speciality: "Classic Hatha Yoga",
    experience: "16+ Years Experience",
    image: "/images/yoga-teacher-1.webp",
    imageAlt: "Yogi Neeraj Rayal, Founder and Yoga Teacher",
    biography: `Neeraj Ji is proficient in Ashtanga and Vinyasa styles of yoga. He has been teaching yoga for a long. Hailing from a deeply rooted Brahmin household nestled in the spiritual haven of Rishikesh, Yogi Neeraj Ji's journey into the realm of yoga commenced at a tender age under the tutelage of his revered Guru Ji. Immersed in the teachings of ancient scriptures and the practice of yoga, he developed a profound connection with the spiritual heritage of his upbringing.

Pursuing his passion for yoga further, Yogi Neeraj Ji pursued his academic endeavors at Uttarakhand Sanskrit University, Haridwar, India, where he attained a "Yog Shastri" (Graduate or Bachelor's degree) in Sanskrit. His educational pursuits catalyzed the deepening of his understanding of yoga philosophy and Sanskrit literature, laying a strong foundation for his future endeavors as a yogi and teacher.`,
  },
  {
    id: "02",
    role: "Hatha Yoga",
    name: "Yogi Amit Deshwal",
    speciality: "Meditation & Pranayama",
    experience: "16+ Years Experience",
    image: "/images/yoga-teacher-2.webp",
    imageAlt: "Yogi Amit Deshwal, Hatha Yoga Teacher",
    biography: `Amit Deshwal "Amit Yogi" was born in the holy land of Rishikesh, his vision of following the path of yoga came naturally as health and spirituality were always subjects of his interest. It all then began with doing a Hatha Yoga Teachers Training Course at the renowned yoga School Kaivalyadhama in Pune and then followed by practice at the Sivananda Ashram in Rishikesh.

After completing the teacher's training in Pune, he got introduced to the practice of Ashtanga Vinyasa Yoga, which made him connect to himself most genuinely spiritually, his discipline and perseverance helped him achieve mastery over Ashtanga Vinyasa Yoga Series 1 & 2 with the strong foundation in Hatha Yoga. After being a student for more than 5 years. he started teaching yoga in the year 2008 in Rishikesh, China, Japan, Thailand & Vietnam and ever since this has become his sole identity, he is well known for his unique way of teaching Ashtanga Yoga by keeping the roots of traditional yoga.`,
  },
  {
    id: "03",
    role: "Anatomy & Ayurveda",
    name: "Rakesh Ji",
    speciality: "Anatomy & Ayurved",
    experience: "16+ Years Experience",
    image: "/images/yoga-teacher-3.webp",
    imageAlt: "Rakesh Ji, Anatomy and Ayurveda Teacher",
    biography: `Yogi Rakesh believes beauty is held in every moment, and a smile can connect, create, and calm. And that we all can leave a mark, no matter how small, to help make the world a better place.

Yogi Rakesh is an Anatomy Teacher. He has done his Diploma in Anatomy & Philosophy and also Diploma in Ayurveda. He has been serving his knowledge of Yoga Anatomy & Yoga Therapy for the last two years. His experience of teaching several types of students & people has taken him to another level of teaching. His gentle behavior towards students makes him a good Explainer as well.`,
  },
  {
    id: "04",
    role: "Hatha yoga, pranayama",
    name: "Yogi Upendra Ji",
    speciality: "Hatha Yoga & Pranayama",
    experience: "20+ Years Experience",
    image: "/images/yoga-teacher-4.webp",
    imageAlt: "Yogi Upendra Ji, Hatha Yoga and Pranayama Teacher",
    biography: `Born and raised in a traditional Brahmin family in the holy city of Rishikesh, Yogi Upendra Ji was introduced to yoga and ancient scriptures in his early childhood by his father, a Sanskrit scholar. He decided to pursue his studies further, travelling to the Bihar School of Yoga in Munger to complete a certificate course before studying Vedanta at the Yoga Vedanta forest academy at Sivananda Ashram Rishikesh. Here, he surrendered himself to perfecting his teaching and yogic discipline under the guidance of his Guru Swami Vishwa Rupananda Saraswati.

Yogi Upendra Ji teaches Hatha yoga, pranayama, yoga Nidra, and Kriyas and his students love his calming presence and ability to see each individual's challenges. A class with Upendra Ji leaves one feeling calm, centred, and with a deep connection between mind, body, and spirit. Upendra Ji has travelled internationally, conducting workshops in China, Germany, Denmark, and Kazakhstan.`,
  },
  {
    id: "05",
    role: "Meditation, Pranayama & Mantra Chanting",
    name: 'Jagjeet Singh "Jaggi" Ji',
    speciality: "Meditation, Pranayama & Mantra Chanting",
    experience: "16+ Years Experience",
    image: "/images/yoga-teacher-5.webp",
    imageAlt: 'Jagjeet Singh "Jaggi" Ji, Meditation and Pranayama Teacher',
    biography: `Jaggi Ji was born in Haridwar, the holy city of Uttarakhand, and has practiced yoga since he was a little child. He was aware of the advantages of yoga from a young age because most of his family members are practitioners. He begins to practice it thoroughly and attentively. His pure insight came from Hindu texts like the Bhagavad Gita. He became an adept student of yoga with practice and guidance from his wise grandfather, a yogi.

He completes his study of it in Sanskrit. Jagjeet Ji then goes after his passion and graduates from Gurukul Kangri University in Haridwar with a master's degree in science and yoga. He then relocated to Rishikesh, the global center of yoga, where he gained more knowledge about the practice. He was no longer satisfied by this. that he decided to give up after completing the yoga course and visiting the Himalayas in search of more wisdom.`,
  },
  {
    id: "06",
    role: "Shatkarma, Yoga Philosophy",
    name: "Kalpendra Chauhan Ji",
    speciality: "Shatkarma, Yoga Philosophy, Meditation",
    experience: "10+ Years Experience",
    image: "/images/yoga-teacher-6.webp",
    imageAlt: "Kalpendra Chauhan Ji, Yoga Philosophy Teacher",
    biography: `At Uttarakhand Sanskrit University in Haridwar, Yogi Kalpendra Chauhan Ji earned a master's degree in yoga science in 2008. He also holds a post-graduate diploma in yoga and holistic health from HNB Garhwal University from 2005 and is a certified yoga teacher (ERYT 500 from Yoga Alliance USA).

With over 20 years of experience teaching yoga philosophy, pranayama, yoga nidra, and meditation, he has a unique expertise in his field and places a greater emphasis on application than on theoretical knowledge. Students adore him for his humility, skill with yoga, and breadth of knowledge. Yogi Kalpendra Ji's teaching philosophy is characterized by a transcendent simplicity.`,
  },
  {
    id: "07",
    role: "Meditation & Sound Therapy",
    name: "Khushbu Ji",
    speciality: "Meditation & Sound Therapy",
    experience: "10+ Years Experience",
    image: "/images/yoga-teacher-7.webp",
    imageAlt: "Khushbu Ji, Meditation and Sound Therapy Teacher",
    biography: `Born in India, Yogini Khushbu naturally gravitated toward silence and inner energy work. Her journey deepened in Rishikesh, where she trained under experienced mentors in meditation, breathwork, and yogic healing practices. She holds a strong foundation in yogic philosophy, visualization, and sound-based therapy.

Her approach is heart-centered and calming. She blends silence, voice, and vibration to guide students into deep release and self-connection, creating harmonious energy through sacred sound.

Khushbu Ji believes healing begins in stillness. Her teaching reflects the soul of Rishikesh—peaceful, vibrant, and timeless—inviting students to rediscover balance and presence within themselves.`,
  },
];

function SpecialtyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="m12 2.8 2.75 5.58 6.15.9-4.45 4.34 1.05 6.12L12 16.85l-5.5 2.89 1.05-6.12L3.1 9.28l6.15-.9L12 2.8Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="11.2" r="2.1" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

function ExperienceIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 6.5v5.8l3.8 2.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 2.8h8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LotusIcon() {
  return (
    <svg viewBox="0 0 40 32" fill="none" aria-hidden="true">
      <path
        d="M20 27C10 27 4 20 4 12c7 0 13 4 16 12C23 16 29 12 36 12c0 8-6 15-16 15Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M20 26c-5-8-5-15 0-22 5 7 5 14 0 22ZM8 21c5 0 9 2 12 6M32 21c-5 0-9 2-12 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const structuredData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Our Yoga Teachers in Rishikesh",
  url: `${siteUrl}/yoga-teachers`,
  description: metadata.description,
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: teachers.length,
    itemListElement: teachers.map((teacher, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Person",
        name: teacher.name,
        jobTitle: teacher.role,
        description: teacher.biography,
        image: `${siteUrl}${teacher.image}`,
        knowsAbout: teacher.speciality,
        worksFor: {
          "@type": "Organization",
          name: "Ashtanga Yoga in Rishikesh",
          url: siteUrl,
        },
      },
    })),
  },
};

function TeacherProfile({ teacher, index }) {
  const reversed = index % 2 === 1;

  return (
    <article
      className={`teacher-profile ${
        reversed ? "teacher-profile--reverse" : ""
      }`}
      id={`teacher-${teacher.id}`}
    >
      <div className="teacher-profile__visual">
        <div className="teacher-profile__image-frame">
          <div className="teacher-profile__image-wrap">
            <Image
              src={teacher.image}
              alt={teacher.imageAlt}
              fill
              sizes="(max-width: 767px) 100vw, 46vw"
              className="teacher-profile__image"
              priority={index === 0}
            />
            <div className="teacher-profile__image-overlay" />

            <div className="teacher-profile__image-top">
              <span className="teacher-profile__image-index">
                {teacher.id}
              </span>
              <span className="teacher-profile__image-label">
                THE TEACHING FACULTY
              </span>
            </div>

            <div className="teacher-profile__image-bottom">
              <span className="teacher-profile__image-lotus">
                <LotusIcon />
              </span>
              <span>
                <small>ASHTANGA YOGA</small>
                <strong>Rishikesh, India</strong>
              </span>
            </div>
          </div>
        </div>

        <span className="teacher-profile__visual-decoration" aria-hidden="true" />
      </div>

      <div className="teacher-profile__content">
        <div className="teacher-profile__topline">
          <span className="teacher-profile__status-dot" />
          <span>{teacher.role}</span>
        </div>

        <h2 className="teacher-profile__name">{teacher.name}</h2>

        <div className="teacher-profile__divider" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <div className="teacher-profile__details">
          <div className="teacher-profile__detail">
            <span className="teacher-profile__icon teacher-profile__icon--orange">
              <SpecialtyIcon />
            </span>
            <div className="teacher-profile__detail-copy">
              <span className="teacher-profile__detail-label">Speciality</span>
              <h3>{teacher.speciality}</h3>
            </div>
          </div>

          <div className="teacher-profile__detail">
            <span className="teacher-profile__icon teacher-profile__icon--teal">
              <ExperienceIcon />
            </span>
            <div className="teacher-profile__detail-copy">
              <span className="teacher-profile__detail-label">Experience</span>
              <h3>{teacher.experience}</h3>
            </div>
          </div>
        </div>

        <div className="teacher-profile__biography">
          {teacher.biography.split("\n\n").map((paragraph, paragraphIndex) => (
            <p key={`${teacher.id}-${paragraphIndex}`}>{paragraph}</p>
          ))}
        </div>

        <div className="teacher-profile__signature">
          <span className="teacher-profile__signature-icon">
            <LotusIcon />
          </span>
          <span className="teacher-profile__signature-text">
            <strong>Wisdom. Practice. Tradition.</strong>
            <small>The journey of yoga continues</small>
          </span>
          <span className="teacher-profile__signature-rule" />
        </div>
      </div>
    </article>
  );
}

export default function YogaTeachersPage() {
  return (
    <div className="yoga-teachers-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <PageBreadcrumb
        title="Our Yoga Teachers"
        image="/images/yoga-teachers-banner.webp"
        breadcrumbs={[
          { label: "About" },
          { label: "About Yoga Teachers" },
        ]}
      />

  

      <section className="teachers-directory" aria-label="Our yoga teachers">
        <div className="container">
          <div className="teachers-directory__heading">
            <div>
              <span className="teachers-directory__eyebrow">
                MEET YOUR TEACHERS
              </span>
              <h2>
                Knowledge Rooted in
                <span> Tradition</span>
              </h2>
            </div>

            <div className="teachers-directory__total">
              <strong>07</strong>
              <span>Dedicated<br />Teachers</span>
            </div>
          </div>

          <div className="teachers-directory__list">
            {teachers.map((teacher, index) => (
              <TeacherProfile
                key={teacher.id}
                teacher={teacher}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

     
    </div>
  );
}
