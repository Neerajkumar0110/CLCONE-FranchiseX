import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Building2, Globe2, Cpu, GraduationCap } from "lucide-react";

// Figures displayed on Career Lab Consulting's official website.
// Values have different units, so each bar is labelled and should not be read as a like-for-like comparison.
const chartData = [
  {
    label: "Learners",
    value: 15000,
    display: "15,000+",
    color: "#34d399",
    icon: GraduationCap,
    source: "https://www.careerlabconsulting.com/internship",
  },
  {
    label: "AI implementations",
    value: 3500,
    display: "3,500+",
    color: "#c084fc",
    icon: Cpu,
    source: "https://www.careerlabconsulting.com/",
  },
  {
    label: "Enterprises",
    value: 500,
    display: "500+",
    color: "#38bdf8",
    icon: Building2,
    source: "https://www.careerlabconsulting.com/",
  },
  {
    label: "Countries",
    value: 30,
    display: "30+",
    color: "#818cf8",
    icon: Globe2,
    source: "https://www.careerlabconsulting.com/",
  },
];

// Learners (15,000+) is far larger than Countries (30+), so the bars use a
// logarithmic scale; otherwise the smaller bars would be too thin to see.
const scaleMin = 10;
const scaleMax = 30000;
const logPosition = (value) =>
  Math.log10(Math.max(value, scaleMin) / scaleMin) /
  Math.log10(scaleMax / scaleMin);

export default function Stats() {
  const chartRef = useRef(null);
  const [visible, setVisible] = useState(false);

  // Bars grow once the chart scrolls into view (shown at once if motion is reduced).
  useEffect(() => {
    const node = chartRef.current;
    if (!node) return undefined;
    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="trust-metrics-section"
      aria-labelledby="trust-metrics-title"
    >
      <div className="wrap trust-metrics-wrap">
        <div className="trust-metrics-heading">
          <span className="eyebrow">THE NUMBERS BEHIND THE ECOSYSTEM</span>
          <h2 id="trust-metrics-title">Career Lab by the numbers</h2>
          <p>
            Explore the figures Career Lab Consulting shares across its official
            platforms.
          </p>
        </div>

        <div className="trust-chart-panel">
          <div className="trust-chart-top">
            <div>
              <h3>Our reach &amp; ecosystem</h3>
              <p className="trust-chart-subtitle">Published company figures</p>
            </div>
          </div>

          <ul
            className={`hbar-chart${visible ? " is-visible" : ""}`}
            ref={chartRef}
            aria-label="Career Lab Consulting reach and ecosystem figures, drawn on a logarithmic scale"
          >
            {chartData.map((item, index) => {
              const Icon = item.icon;
              return (
                <li
                  className="hbar-row"
                  key={item.label}
                  style={{
                    "--bar-color": item.color,
                    "--bar-width": `${(logPosition(item.value) * 100).toFixed(1)}%`,
                    "--bar-delay": `${index * 120}ms`,
                  }}
                >
                  <span className="hbar-icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <div className="hbar-body">
                    <div className="hbar-head">
                      <span className="hbar-label">{item.label}</span>
                      <strong className="hbar-value">{item.display}</strong>
                    </div>
                    <div className="hbar-track">
                      <span className="hbar-fill" />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <p className="trust-chart-note">
            The chart uses the published figures as displayed by Career Lab
            Consulting. These measures have different units and are not directly
            comparable; the bar length is logarithmic so every figure stays
            visible. Figures are company-published and have not been
            independently audited here.
          </p>
          <div className="trust-sources">
            <a
              href="https://www.careerlabconsulting.com/"
              target="_blank"
              rel="noreferrer"
            >
              Official website <ArrowUpRight size={13} />
            </a>
            <a
              href="https://www.careerlabconsulting.com/internship"
              target="_blank"
              rel="noreferrer"
            >
              Internship figures <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
