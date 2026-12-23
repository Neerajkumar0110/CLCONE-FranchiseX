// Shared animated pieces for the franchisor / franchisee dashboards (dx-*).
import { useEffect, useRef, useState } from "react";
import { initials, monthLabel, num } from "../kit";
import "./dash.css";

const reduced = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Counts from 0 to `value` once it is known. */
export function CountUp({ value, format = num, ms = 1100 }) {
  const [v, setV] = useState(0);
  const from = useRef(0);
  useEffect(() => {
    const to = Number(value) || 0;
    if (reduced()) return setV(to);
    const start = performance.now();
    const a = from.current;
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / ms);
      const e = 1 - Math.pow(1 - p, 3);
      setV(a + (to - a) * e);
      if (p < 1) raf = requestAnimationFrame(tick);
      else from.current = to;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, ms]);
  return <>{format(Math.round(v))}</>;
}

/** KPI card: icon, animated number, note, accent colour. */
export function Stat({ icon: Icon, label, value, format, note, tone = "teal", i = 0, raw }) {
  return (
    <div className={`dx-stat dx-t-${tone}`} style={{ "--i": i }}>
      <div className="dx-stat-top">
        <span className="dx-stat-ic">{Icon && <Icon size={18} />}</span>
        <span className="dx-stat-l">{label}</span>
      </div>
      <b className="dx-stat-v">{raw ?? <CountUp value={value} format={format} />}</b>
      {note ? <span className="dx-stat-n">{note}</span> : null}
      <i className="dx-stat-glow" aria-hidden="true" />
    </div>
  );
}

/** Two series per month (e.g. referrals + admissions), bars grow in. */
export function DualBars({ a, b, aLabel = "Referrals", bLabel = "Admissions" }) {
  const max = Math.max(1, ...a.map((m) => m.value), ...(b || []).map((m) => m.value));
  const total = a.reduce((s, m) => s + m.value, 0);
  return (
    <div className="dx-dual">
      <div className="dx-legend">
        <span><i className="dx-la" />{aLabel}</span>
        {b && <span><i className="dx-lb" />{bLabel}</span>}
      </div>
      <div className="dx-cols" role="img" aria-label={`${aLabel}${b ? ` and ${bLabel}` : ""} for the last ${a.length} months`}>
        {a.map((m, i) => {
          const bv = b?.[i]?.value || 0;
          return (
            <div className={`dx-col${i === a.length - 1 ? " now" : ""}`} key={m.key || m.month} style={{ "--i": i }}>
              <div className="dx-col-bars">
                <i className="dx-ba" style={{ "--h": `${Math.max(3, (m.value / max) * 100)}%` }} title={`${monthLabel(m.month)}: ${num(m.value)} ${aLabel.toLowerCase()}`}><em>{m.value || ""}</em></i>
                {b && <i className="dx-bb" style={{ "--h": `${Math.max(3, (bv / max) * 100)}%` }} title={`${monthLabel(m.month)}: ${num(bv)} ${bLabel.toLowerCase()}`}><em>{bv || ""}</em></i>}
              </div>
              <span>{monthLabel(m.month)}</span>
            </div>
          );
        })}
      </div>
      {!total && <p className="dx-note">No activity in the last 6 months yet. Bars fill as candidates come in.</p>}
    </div>
  );
}

/** Progress ring with an animated stroke. */
export function Ring({ pct, size = 132, stroke = 12, label, sub, tone = "#14b8a6" }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const p = Math.max(0, Math.min(100, Number(pct) || 0));
  return (
    <div className="dx-ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(148,163,184,.25)" strokeWidth={stroke} />
        <circle className="dx-ring-arc" cx={size / 2} cy={size / 2} r={r} fill="none" stroke={tone} strokeWidth={stroke} strokeLinecap="round" style={{ "--c": c, "--o": c - (c * p) / 100 }} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      </svg>
      <div className="dx-ring-in">
        <b><CountUp value={p} format={(x) => `${x}%`} /></b>
        {label && <span>{label}</span>}
        {sub && <small>{sub}</small>}
      </div>
    </div>
  );
}

/** Donut of segments [{ label, value, color }]. */
export function Donut({ parts, size = 150, stroke = 20, center, sub }) {
  const total = parts.reduce((s, p) => s + p.value, 0);
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  let acc = 0;
  return (
    <div className="dx-donut">
      <div className="dx-ring" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(148,163,184,.22)" strokeWidth={stroke} />
          {total > 0 &&
            parts.map((p, i) => {
              const len = (p.value / total) * c;
              const el = p.value ? (
                <circle key={p.label} className="dx-seg" cx={size / 2} cy={size / 2} r={r} fill="none" stroke={p.color} strokeWidth={stroke} style={{ "--len": len, "--c": c, "--d": `${i * 0.18}s` }} strokeDashoffset={-acc} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
              ) : null;
              acc += len;
              return el;
            })}
        </svg>
        <div className="dx-ring-in">
          <b><CountUp value={center ?? total} /></b>
          {sub && <span>{sub}</span>}
        </div>
      </div>
      <ul className="dx-keys">
        {parts.map((p) => (
          <li key={p.label}><i style={{ background: p.color }} />{p.label}<b>{num(p.value)}</b></li>
        ))}
      </ul>
    </div>
  );
}

const HUES = [168, 200, 262, 24, 330, 140, 45];
export function Avatar({ name = "", size = 44 }) {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) % 997;
  const hue = HUES[h % HUES.length];
  return (
    <span className="dx-av" style={{ width: size, height: size, fontSize: size * 0.36, "--h": hue }} aria-hidden="true">
      {initials(name)}
    </span>
  );
}

export const ago = (d) => {
  if (!d) return "Never signed in";
  const m = Math.round((Date.now() - new Date(d)) / 60000);
  if (m < 2) return "Active just now";
  if (m < 60) return `Active ${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `Active ${h} h ago`;
  const dd = Math.round(h / 24);
  return dd < 30 ? `Active ${dd} day${dd === 1 ? "" : "s"} ago` : `Last seen ${monthLabel(new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short" }))}`;
};

export const STATUS_COLORS = { Active: "#10b981", Onboarding: "#f59e0b", Inactive: "#94a3b8", Disabled: "#ef4444" };
