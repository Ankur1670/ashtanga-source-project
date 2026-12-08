import { PiFlowerLotusDuotone, PiInfoDuotone } from "react-icons/pi";
import PageBreadcrumb from "@/components/PageBreadcrumb/PageBreadcrumb";
import "../AyurvedaSections/Ayurveda.scss";
import "./PolicyPage.scss";
import { Section, Head } from "../AyurvedaSections/AyurvedaSections";
import { LAST_UPDATED } from "./policy-content";

/* Privacy Policy and Refund Policy pages.
   The text is in ./policy-content.js. */

function ListItem({ item }) {
  if (typeof item === "string") {
    return <li>{item}</li>;
  }
  return (
    <li>
      <strong>{item.lead}</strong> {item.text}
    </li>
  );
}

function Card({ card }) {
  return (
    <article className="pol-card">
      <div className="pol-h3">
        <span className="pol-h3__icon" aria-hidden="true">
          <PiFlowerLotusDuotone />
        </span>
        <h3>{card.h3}</h3>
      </div>

      {card.blocks.map((block, i) => {
        if (block.h4) {
          return (
            <h4 className="pol-h4" key={i}>
              {block.h4}
            </h4>
          );
        }
        if (block.p) {
          return <p key={i}>{block.p}</p>;
        }
        return (
          <ul className="pol-list" key={i}>
            {block.list.map((item, n) => (
              <ListItem item={item} key={n} />
            ))}
          </ul>
        );
      })}
    </article>
  );
}

export default function PolicyPage({
  title,
  banner,
  data,
  updated = LAST_UPDATED,
}) {
  const lastIndex = data.sections.length - 1;

  return (
    <div className="pol-page">
      <PageBreadcrumb
        title={title}
        image={banner}
        breadcrumbs={[{ label: title }]}
      />

      {/* heading, intro and the date */}
      <Section id="policy-intro" tone="white" titleId="pol-intro-title">
        <Head id="pol-intro-title" h2={data.h2} />

        {data.tagline && <p className="pol-tagline">{data.tagline}</p>}

        <div className="pol-intro">
          {data.intro.map((text) => (
            <p key={text.slice(0, 24)}>{text}</p>
          ))}
        </div>

        <p className="pol-updated">
          <PiInfoDuotone aria-hidden="true" />
          <span>Last Updated: {updated}</span>
        </p>
      </Section>

      {data.sections.map((section, index) => (
        <Section
          id={section.id}
          tone={section.tone}
          titleId={`pol-${section.id}-title`}
          key={section.id}
        >
          <Head
            id={`pol-${section.id}-title`}
            h2={section.h2}
            em={section.h2Em}
          />

          <div className="pol-grid">
            {section.cards.map((card) => (
              <Card card={card} key={card.h3} />
            ))}
          </div>

          {index === lastIndex && data.note && (
            <p className="pol-note">
              <PiInfoDuotone aria-hidden="true" />
              <span>
                <strong>{data.note.lead}</strong> {data.note.text}
              </span>
            </p>
          )}

          {index === lastIndex && data.request && (
            <div className="pol-request">
              <div className="pol-h3">
                <span className="pol-h3__icon" aria-hidden="true">
                  <PiFlowerLotusDuotone />
                </span>
                <h3>{data.request.h3}</h3>
              </div>

              <p>
                {data.request.before}{" "}
                <a href={`mailto:${data.request.email}`}>
                  {data.request.email}
                </a>{" "}
                {data.request.middle}{" "}
                <a
                  href={data.request.phoneHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {data.request.phone}
                </a>
                .
              </p>
            </div>
          )}
        </Section>
      ))}
    </div>
  );
}
