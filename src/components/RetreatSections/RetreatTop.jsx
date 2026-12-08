import {
  PiHourglassMediumDuotone,
  PiCalendarCheckDuotone,
  PiPersonSimpleTaiChiDuotone,
  PiBedDuotone,
  PiCompassDuotone,
  PiSparkleDuotone,
} from "react-icons/pi";
import "./Retreat.scss";

/* ---------- Top of the left side of the enquiry section ----------
   Props:
   text   - the paragraph (no heading above it)
   points - [{ label, value, icon }], shown as 4 round points on one dotted
            line. icon is one of: duration, start, level, stay, route, spark.
   Change the points on each retreat page (3, 5, 7, 10, 14 days).
   The points and the line animate in when the page opens.
------------------------------------------------------------------- */
const ICONS = {
  duration: PiHourglassMediumDuotone,
  start: PiCalendarCheckDuotone,
  level: PiPersonSimpleTaiChiDuotone,
  stay: PiBedDuotone,
  route: PiCompassDuotone,
  spark: PiSparkleDuotone,
};

/* "actions" (optional) is a pair of buttons shown right under the paragraph,
   for example Apply Now and WhatsApp Us. */
export default function RetreatTop({ text, points = [], actions = null }) {
  return (
    <div className="rt-top">
      <div className="rt-top__bg" aria-hidden="true">
        <span className="orb orb--1" />
        <span className="orb orb--2" />
        <span className="ring" />
        <span className="ring ring--2" />
        <span className="dot dot--1" />
        <span className="dot dot--2" />
        <span className="dot dot--3" />
      </div>
      <p className="rt-top__text">{text}</p>

      {actions && <div className="rt-top__actions">{actions}</div>}

      <ul className="rt-path" style={{ "--n": points.length }}>
        {points.map((p, i) => {
          const Cmp = ICONS[p.icon] || PiSparkleDuotone;
          return (
            <li key={p.label} style={{ "--i": i }}>
              <span className="rt-path__node">
                <Cmp aria-hidden="true" />
              </span>
              <small>{p.label}</small>
              <strong>{p.value}</strong>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
