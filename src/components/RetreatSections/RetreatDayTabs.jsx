"use client";

import { useState } from "react";
import {
  PiWindDuotone,
  PiWavesDuotone,
  PiTentDuotone,
  PiHandHeartDuotone,
  PiLeafDuotone,
  PiMusicNotesDuotone,
  PiBedDuotone,
  PiFireDuotone,
  PiLampDuotone,
  PiSunHorizonDuotone,
  PiPersonSimpleWalkDuotone,
  PiMoonStarsDuotone,
  PiMountainsDuotone,
  PiFlowerLotusDuotone,
  PiHandsPrayingDuotone,
  PiCertificateDuotone,
  PiDropDuotone,
  PiScalesDuotone,
  PiWaveformDuotone,
} from "react-icons/pi";
import "../CourseSections/AboutSection.scss";
import "./Retreat.scss";

/* ---------- Day 1 / Day 2 / Day 3 tabs (Day by Day Plan) ----------
   Props:
   days - [{ label, h3, items: [{ icon, h4, text }] }]  (from retreat-content.js)
   Only one day shows at a time, so the section stays short. All three days
   are still in the page HTML. Each step sits on a dotted road with a premium
   icon badge (same badge as the course About section).
---------------------------------------------------------------------- */
const ICONS = {
  arrive: PiBedDuotone,
  fire: PiFireDuotone,
  aarti: PiLampDuotone,
  sunrise: PiSunHorizonDuotone,
  walk: PiPersonSimpleWalkDuotone,
  moon: PiMoonStarsDuotone,
  mountain: PiMountainsDuotone,
  lotus: PiFlowerLotusDuotone,
  bowl: PiHandsPrayingDuotone,
  certificate: PiCertificateDuotone,
  drop: PiDropDuotone,
  balance: PiScalesDuotone,
  wave: PiWaveformDuotone,
  breath: PiWindDuotone,
  river: PiWavesDuotone,
  cave: PiTentDuotone,
  heart: PiHandHeartDuotone,
  leaf: PiLeafDuotone,
  music: PiMusicNotesDuotone,
};

function StepIcon({ name }) {
  const Cmp = ICONS[name] || PiFlowerLotusDuotone;
  return <Cmp aria-hidden="true" />;
}

export default function RetreatDayTabs({ days = [] }) {
  const [active, setActive] = useState(0);

  return (
    /* Each day is one group: its h3 (the tab button), then its own steps (h4).
       The page HTML keeps the heading order of the content. In the browser the
       groups are laid out by CSS: the three h3 tabs in one row, the open
       day's steps under them. */
    <div
      className={`rt-pl-tabs${days.length > 3 ? " rt-pl-tabs--many" : ""}`}
      style={{ "--days": days.length }}
    >
      {days.map((day, d) => (
        <div className="rt-pl-day" key={day.label}>
          <h3 className="rt-pl-tabs__h">
            <button
              type="button"
              className={`rt-pl-tab${d === active ? " is-active" : ""}`}
              aria-pressed={d === active}
              aria-controls={`rt-pl-panel-${d}`}
              onClick={() => setActive(d)}
            >
              <span className="cs-panel__icon" aria-hidden="true">
                <PiFlowerLotusDuotone />
              </span>
              <span className="rt-pl-tab__text">
                <span className="rt-pl-tab__label">{day.label}</span>
                <span className="rt-pl-tab__title">{day.h3}</span>
              </span>
            </button>
          </h3>

          {/* "intro" is a short line above the steps. A step has either a
              heading ("h4") or, where the content has none, a bold "label". */}
          <ol
            className={`rt-pl-steps${day.intro ? " rt-pl-steps--intro" : ""}`}
            id={`rt-pl-panel-${d}`}
            data-n={day.items.length}
            style={{ "--n": day.items.length }}
            hidden={d !== active}
          >
            {day.intro && (
              <li className="rt-pl-intro">
                <p>{day.intro}</p>
              </li>
            )}
            {day.items.map((it) => (
              <li className="rt-pl-step" key={it.h4 || it.label}>
                <span className="cs-panel__icon" aria-hidden="true">
                  <StepIcon name={it.icon} />
                </span>
                <div className="rt-pl-step__card">
                  {it.h4 ? (
                    <h4>{it.h4}</h4>
                  ) : (
                    <p className="rt-pl-step__name">{it.label}</p>
                  )}
                  <p>{it.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
