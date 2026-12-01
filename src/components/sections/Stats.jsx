import { ArrowUpRight } from "lucide-react";

// Figures displayed on Career Lab Consulting's official website.
// Values have different units, so each bar is labelled and should not be read as a like-for-like comparison.
const chartData = [
  {
    label: "Enterprises",
    value: 500,
    display: "500+",
    color: "#38bdf8",
    source: "https://www.careerlabconsulting.com/",
  },
  {
    label: "Countries",
    value: 30,
    display: "30+",
    color: "#818cf8",
    source: "https://www.careerlabconsulting.com/",
  },
  {
    label: "AI implementations",
    value: 30,
    display: "30+",
    color: "#c084fc",
    source: "https://www.careerlabconsulting.com/",
  },
  {
    label: "Learners",
    value: 2000,
    display: "2,000+",
    color: "#34d399",
    source: "https://www.careerlabconsulting.com/internship",
  },
];

const chartMax = 2000;
const chartTop = 34;
const chartBottom = 270;
const chartHeight = chartBottom - chartTop;
const chartWidth = 760;
const barWidth = 92;
const barGap = 82;
const chartStart = 88;
const ticks = [0, 500, 1000, 1500, 2000];

export default function Stats() {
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

          <div className="trust-chart-scroll">
            <svg
              className="trust-column-chart"
              viewBox="0 0 900 350"
              role="img"
              aria-labelledby="chart-title chart-desc"
            >
              <title id="chart-title">
                Career Lab Consulting reach and ecosystem figures
              </title>
              <desc id="chart-desc">
                A column chart showing more than 500 enterprises, 30 plus
                countries, 30 plus AI implementations, and more than 2,000
                learners.
              </desc>
              {ticks.map((tick) => {
                const y = chartBottom - (tick / chartMax) * chartHeight;
                return (
                  <g key={tick}>
                    <line
                      x1="72"
                      y1={y}
                      x2="850"
                      y2={y}
                      className="trust-chart-gridline"
                    />
                    <text
                      x="58"
                      y={y + 5}
                      textAnchor="end"
                      className="trust-chart-tick"
                    >
                      {tick.toLocaleString("en-IN")}
                    </text>
                  </g>
                );
              })}
              <line
                x1="72"
                y1={chartTop}
                x2="72"
                y2={chartBottom}
                className="trust-chart-axis"
              />
              <line
                x1="72"
                y1={chartBottom}
                x2="850"
                y2={chartBottom}
                className="trust-chart-axis"
              />
              {chartData.map((item, index) => {
                const x = chartStart + index * (barWidth + barGap);
                const height = Math.max(
                  5,
                  (item.value / chartMax) * chartHeight,
                );
                const y = chartBottom - height;
                return (
                  <g key={item.label}>
                    <rect
                      x={x}
                      y={y}
                      width={barWidth}
                      height={height}
                      rx="12"
                      fill={item.color}
                      className="trust-chart-column"
                    />
                    <text
                      x={x + barWidth / 2}
                      y={Math.max(20, y - 12)}
                      textAnchor="middle"
                      className="trust-chart-value"
                    >
                      {item.display}
                    </text>
                    <text
                      x={x + barWidth / 2}
                      y="300"
                      textAnchor="middle"
                      className="trust-chart-label"
                    >
                      {item.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <p className="trust-chart-note">
            The chart uses the published figures as displayed by Career Lab
            Consulting. These measures have different units and are not directly
            comparable. Figures are company-published and have not been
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
