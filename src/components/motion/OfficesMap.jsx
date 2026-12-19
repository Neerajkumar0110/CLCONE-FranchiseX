import { MapPin } from "lucide-react";

// x / y = position on the dotted world map, in % of its width / height
export const OFFICES = [
  { city: "Gurugram", note: "Headquarters", hq: true, x: 70.5, y: 44 },
  { city: "Bengaluru", note: "Core engineering", x: 70.8, y: 55 },
  { city: "San Francisco", note: "USA", x: 15.5, y: 38 },
  { city: "London", note: "UK", x: 48.8, y: 27 },
  { city: "Dubai", note: "UAE", x: 63.5, y: 46 },
  { city: "Singapore", note: "Singapore", x: 78.5, y: 60 },
  { city: "Cape Town", note: "South Africa", x: 53.5, y: 82 },
  { city: "Berlin", note: "Germany", x: 53, y: 25 },
];

// Dotted world map with lines drawn from the Gurugram HQ + office list.
// Used on About and Contact (needs about.css + useReveal on the page).
export default function OfficesMap({ eyebrow = "WHERE WE ARE", title = "Our offices around the world" }) {
  const hq = OFFICES[0];
  return (
    <section className="ab-sec">
      <div className="ab-wrap">
        <div className="ab-head" data-reveal="up">
          <div className="ab-eyebrow">{eyebrow}</div>
          <h2 className="ab-h2">{title}</h2>
        </div>
        <div className="ab-map" data-reveal="zoom">
          <div className="ab-map-dots" aria-hidden="true" />
          <svg className="ab-map-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {OFFICES.filter((o) => !o.hq).map((o, i) => (
              <path
                key={o.city}
                d={`M${hq.x},${hq.y} Q${(hq.x + o.x) / 2},${Math.min(hq.y, o.y) - 14} ${o.x},${o.y}`}
                style={{ "--d": `${400 + i * 160}ms` }}
                pathLength="1"
              />
            ))}
          </svg>
          {OFFICES.map((o, i) => (
            <span
              key={o.city}
              className={`ab-pin${o.hq ? " hq" : ""}`}
              style={{ left: `${o.x}%`, top: `${o.y}%`, "--d": `${i * 140}ms` }}
            >
              <i />
              <em>{o.city}</em>
            </span>
          ))}
        </div>
        <div className="ab-offices">
          {OFFICES.map((o, i) => (
            <div
              key={o.city}
              className={`ab-office${o.hq ? " hq" : ""}`}
              data-reveal="up"
              style={{ "--d": `${(i % 4) * 80}ms` }}
            >
              <MapPin size={17} />
              <span>
                <strong>{o.city}</strong>
                <small>{o.note}</small>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
