
import "./CurriculumSection.scss";

const curriculumItems = [
  {
    id: "ashtanga-vinyasa",
    title: "Ashtanga Vinyasa Series",
    description: (
      <>
        The <span>Ashtanga Vinyasa Series</span> is a dynamic practice yoga
        that includes breathing with movements creating strength and
        flexibility of the body together with inner focus.
      </>
    ),
    icon: "ashtanga",
  },
  {
    id: "hatha-yoga",
    title: "Hatha Yoga",
    description:
      "Hatha yoga emphasizes physical postures, breathing techniques, and meditation to achieve balance, flexibility, and overall well-being in practitioners' lives.",
    icon: "hatha",
  },
  {
    id: "asana-alignment",
    title: "Asana Alignment",
    description:
      "The alignment of asanas gives correct postures in yoga poses ensuring balance, strength, and flexibility with very less possibility of getting injured.",
    icon: "alignment",
  },
  {
    id: "meditation",
    title: "Meditation",
    description:
      "Meditation develops mindfulness. Mental clarity, emotional steadiness, and inner peace can be achieved through many techniques by awareness of breath and visualization, etc.",
    icon: "meditation",
  },
  {
    id: "ayurveda",
    title: "Ayurveda",
    description: (
      <>
        <span>Ayurvedic</span> is an ancient Indian system describing a
        holistic approach to well-being with a balanced diet plan including
        herbal diets and yoga meditation and lifestyle practices for
        different individual constitutions.
      </>
    ),
    icon: "ayurveda",
  },
  {
    id: "anatomy",
    title: "Anatomy",
    description:
      "Anatomy describes the structure and function of the human body relating organs, tissues, bones, and systems to health and movement..",
    icon: "anatomy",
  },
];

function CurriculumIcon({ type }) {
  const shared = {
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    focusable: "false",
  };

  switch (type) {
    case "ashtanga":
      return (
        <svg {...shared}>
          <circle cx="31" cy="9" r="3.5" />
          <path d="m28 14-8 6-7 1" />
          <path d="m27 15 7 8 7 1" />
          <path d="m20 20 3 8-7 6" />
          <path d="m34 23-3 8 6 5" />
          <path d="m16 34-5 4 11 1" />
          <path d="m37 36 4 3H28" />
          <path d="m9 42 6-3" />
          <path d="M8 44h34" />
          <path d="m19 17 3-5 5 2" />
        </svg>
      );

    case "hatha":
      return (
        <svg {...shared}>
          <circle cx="24" cy="8" r="3.5" />
          <path d="M20 14c-2 3-3 7-3 11l-5 5" />
          <path d="M28 14c2 3 3 7 3 11l5 5" />
          <path d="m17 19 7 4 7-4" />
          <path d="m20 25 4 7 4-7" />
          <path d="m12 30-3 5 8 3" />
          <path d="m36 30 3 5-8 3" />
          <path d="M17 39h14" />
          <path d="M12 43h24" />
          <path d="M21 14h6" />
        </svg>
      );

    case "alignment":
      return (
        <svg {...shared}>
          <circle cx="24" cy="7" r="3.5" />
          <path d="M24 11v13" />
          <path d="m24 15-9 5-5-2" />
          <path d="m24 15 9 5 5-2" />
          <path d="m24 24-7 7-7 1" />
          <path d="m24 24 7 7 7 1" />
          <path d="M24 24v14" />
          <path d="M16 40h16" />
          <path d="M7 14h5M36 14h5M7 26h5M36 26h5" />
          <circle cx="7" cy="14" r="1.5" />
          <circle cx="41" cy="14" r="1.5" />
          <circle cx="7" cy="26" r="1.5" />
          <circle cx="41" cy="26" r="1.5" />
        </svg>
      );

    case "meditation":
      return (
        <svg {...shared}>
          <circle cx="24" cy="9" r="3.5" />
          <path d="M19 15c-2 3-3 6-3 10" />
          <path d="M29 15c2 3 3 6 3 10" />
          <path d="m17 20 7 4 7-4" />
          <path d="m18 26-8 7c-2 2-1 5 3 5h22c4 0 5-3 3-5l-8-7" />
          <path d="m18 29 6 4 6-4" />
          <path d="M16 38v3M32 38v3" />
          <path d="M8 43h32" />
          <path d="M20 15h8" />
        </svg>
      );

    case "ayurveda":
      return (
        <svg {...shared}>
          <path d="M8 26h32l-4 10H12L8 26Z" />
          <path d="M12 26c1 5 5 8 12 8s11-3 12-8" />
          <path d="M24 26V14" />
          <path d="M24 20c-7 0-10-4-10-9 7 0 10 4 10 9Z" />
          <path d="M24 17c0-7 4-10 10-10 0 7-4 10-10 10Z" />
          <path d="M18 39h12M16 43h16" />
          <path d="m35 18 3 3-3 3" />
          <path d="M34 21h6" />
        </svg>
      );

    case "anatomy":
      return (
        <svg {...shared}>
          <circle cx="24" cy="7" r="3.5" />
          <path d="M24 11v12" />
          <path d="m24 14-10 5-4-2" />
          <path d="m24 14 10 5 4-2" />
          <path d="m24 23-7 8-5 1" />
          <path d="m24 23 7 8 5 1" />
          <path d="M24 23v15" />
          <path d="M18 40h12" />
          <circle cx="12" cy="17" r="2" />
          <circle cx="36" cy="17" r="2" />
          <circle cx="12" cy="32" r="2" />
          <circle cx="36" cy="32" r="2" />
          <path d="M18 18h12M18 29h12" strokeDasharray="2 3" />
        </svg>
      );

    default:
      return null;
  }
}

function CurriculumCard({ item, index }) {
  return (
    <article
      className="curriculum-card"
      style={{ "--card-index": index }}
    >
      <div className="curriculum-card-top">
        <span className="curriculum-card-number" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>

        <span className="curriculum-card-icon">
          <CurriculumIcon type={item.icon} />
        </span>

      
      </div>

      <div className="curriculum-card-content">
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>

     
    </article>
  );
}

export default function CurriculumSection() {
  return (
    <section
      className="curriculum-section"
      aria-labelledby="curriculum-heading"
    >
      <div className="container">
        <header className="curriculum-header">
          <span className="curriculum-eyebrow">Curriculum</span>

          <h2 id="curriculum-heading" className="curriculum-heading">
            Course <span>Curriculum</span> : Yoga Teacher Training
          </h2>
        </header>

        <div className="curriculum-grid">
          {curriculumItems.map((item, index) => (
            <CurriculumCard
              key={item.id}
              item={item}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
