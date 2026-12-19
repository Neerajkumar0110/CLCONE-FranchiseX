import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Handshake,
  Layers3,
  Sparkles,
  ShieldCheck,
  Wallet,
  Link2,
  Compass,
  Bot,
  Layers,
  MessagesSquare,
  Languages,
  Gauge,
  LockKeyhole,
  Rocket,
  Headset,
  Building2,
  Globe2,
  Cpu,
} from "lucide-react";
import Hero from "../components/sections/Hero";
import {
  WHY_CHOOSE,
  WHY_CHOOSE_INTRO,
  WHY_CHOOSE_USPS,
  WHY_CHOOSE_STEPS,
} from "../data/services";
import { useReveal, onSpot, offSpot, useScrollProgress, CountUp } from "../components/motion/motion";
import PartnerCta from "../components/motion/PartnerCta";
import "../styles/about.css";
import "../styles/services.css";
import "../styles/home.css";

const ICONS = {
  "shield-check": ShieldCheck,
  wallet: Wallet,
  link: Link2,
  compass: Compass,
  bot: Bot,
  layers: Layers,
  messages: MessagesSquare,
  languages: Languages,
  gauge: Gauge,
  lock: LockKeyhole,
  rocket: Rocket,
  headset: Headset,
};

// one look per business vertical (icon + two accent colours)
const VERTICAL = {
  ai: { Icon: BrainCircuit, c1: "#3d95ff", c2: "#65d5ff" },
  saas: { Icon: Layers3, c1: "#8b7bff", c2: "#d39bff" },
  internship: { Icon: GraduationCap, c1: "#22c58b", c2: "#7cf0c6" },
  freelance: { Icon: Code2, c1: "#ff9f43", c2: "#ffd166" },
  hiring: { Icon: BriefcaseBusiness, c1: "#ff6b9a", c2: "#ffb3c7" },
  partner: { Icon: Handshake, c1: "#38bdf8", c2: "#a5f3fc" },
};

// Figures published on Career Lab Consulting's official website.
const NUMBERS = [
  { value: "15,000+", label: "Learners", Icon: GraduationCap, c1: "#22c58b", c2: "#7cf0c6" },
  { value: "3,500+", label: "AI implementations", Icon: Cpu, c1: "#8b7bff", c2: "#d39bff" },
  { value: "500+", label: "Enterprises", Icon: Building2, c1: "#3d95ff", c2: "#65d5ff" },
  { value: "30+", label: "Countries", Icon: Globe2, c1: "#ff9f43", c2: "#ffd166" },
];

const TICKER = [
  "Franchise Opportunities",
  "AI Development",
  "SaaS Products",
  "Internships",
  "Freelance Work",
  "HireX Recruitment",
  "Business Partnership",
  "Verified Brands",
];

function VerticalCard({ v, i }) {
  const look = VERTICAL[v.visual] || VERTICAL.ai;
  const { Icon } = look;
  return (
    <div data-reveal="up" style={{ "--d": `${(i % 3) * 110}ms` }}>
      <a
        className="hm-vert ab-spotlight"
        href={v.url}
        aria-label={`Explore ${v.name}`}
        data-tilt
        onMouseMove={onSpot}
        onMouseLeave={offSpot}
        style={{ "--c1": look.c1, "--c2": look.c2 }}
      >
        <div className="hm-vert-art" aria-hidden="true">
          <span className="hm-orbit o1" />
          <span className="hm-orbit o2" />
          <i className="hm-dot d1" />
          <i className="hm-dot d2" />
          <span className="hm-vert-ic">
            <Icon size={34} strokeWidth={1.6} />
          </span>
        </div>
        <span className="hm-vert-cat">{v.category}</span>
        <h3>{v.name}</h3>
        <p>{v.description}</p>
        <span className="hm-vert-go">
          Explore vertical <ArrowUpRight size={16} />
        </span>
        <span className="hm-vert-no" aria-hidden="true">
          0{i + 1}
        </span>
      </a>
    </div>
  );
}

export default function Home({ results = [] }) {
  const pageRef = useRef(null);
  const stepsRef = useRef(null);
  useReveal(pageRef);
  const progress = useScrollProgress(stepsRef);

  return (
    <div id="home">
      <Hero />

      <div className="ab hm" ref={pageRef}>
        {/* ---------------- Ticker ---------------- */}
        <div className="ab-ticker" aria-hidden="true">
          <div className="ab-ticker-track">
            {[...TICKER, ...TICKER].map((t, i) => (
              <span key={i}>
                <Sparkles size={14} /> {t}
              </span>
            ))}
          </div>
        </div>

        {/* ---------------- Business verticals ---------------- */}
        <section className="ab-sec" id="franchise">
          <div className="ab-wrap">
            <div className="ab-head" data-reveal="up">
              <div className="ab-eyebrow">PREMIUM PARTNERS</div>
              <h2 className="ab-h2">Premium Franchise Opportunities</h2>
              <p className="ab-p hm-sub">Verified, established brands with proven business models.</p>
            </div>
            <div className="hm-verts">
              {results.map((v, i) => (
                <VerticalCard key={v.id} v={v} i={i} />
              ))}
            </div>
            {results.length === 0 && (
              <p className="hm-none">No business verticals match your search. Try another keyword.</p>
            )}
          </div>
        </section>

        {/* ---------------- Numbers ---------------- */}
        <section className="ab-sec">
          <div className="ab-wrap hm-nums-wrap">
            <div className="hm-nums-copy" data-reveal="left">
              <div className="ab-eyebrow">{WHY_CHOOSE_INTRO.eyebrow}</div>
              <h2 className="ab-h2">{WHY_CHOOSE_INTRO.title}</h2>
              <p className="ab-p">{WHY_CHOOSE_INTRO.text}</p>
              <a className="hm-src" href="https://www.careerlabconsulting.com/" target="_blank" rel="noreferrer">
                Figures as published by Career Lab Consulting <ArrowUpRight size={14} />
              </a>
            </div>
            <div className="hm-nums">
              {NUMBERS.map((n, i) => (
                <div
                  key={n.label}
                  className="hm-num ab-spotlight"
                  data-reveal="zoom"
                  style={{ "--d": `${i * 120}ms`, "--c1": n.c1, "--c2": n.c2 }}
                  onMouseMove={onSpot}
                >
                  <svg className="hm-ring" viewBox="0 0 100 100" aria-hidden="true">
                    <defs>
                      <linearGradient id={`hmg${i}`} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor={n.c1} />
                        <stop offset="1" stopColor={n.c2} />
                      </linearGradient>
                    </defs>
                    <circle className="hm-ring-bg" cx="50" cy="50" r="44" />
                    <circle className="hm-ring-fg" cx="50" cy="50" r="44" pathLength="1" stroke={`url(#hmg${i})`} />
                  </svg>
                  <span className="hm-num-ic">
                    <n.Icon size={20} />
                  </span>
                  <CountUp value={n.value} />
                  <span className="hm-num-l">{n.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- Why choose ---------------- */}
        <section className="ab-sec">
          <div className="ab-wrap">
            <div className="ab-head" data-reveal="up">
              <div className="ab-eyebrow">WHY CHOOSE US</div>
              <h2 className="ab-h2">Why Choose Career Lab Consulting?</h2>
              <p className="ab-p hm-sub">Your trusted partner for career growth and franchise discovery.</p>
            </div>
            <div className="sv-why">
              {WHY_CHOOSE.map((w, i) => {
                const Icon = ICONS[w.icon] || Sparkles;
                return (
                  <div key={w.title} data-reveal="up" style={{ "--d": `${i * 110}ms` }}>
                    <Link to={w.href} className="sv-why-card ab-spotlight" data-tilt onMouseMove={onSpot} onMouseLeave={offSpot}>
                      <span className="sv-why-no">0{i + 1}</span>
                      <span className="ab-icon big">
                        <Icon size={24} />
                      </span>
                      <h3>{w.title}</h3>
                      <p>{w.text}</p>
                      <span className="sv-why-more">
                        View details <ArrowRight size={15} />
                      </span>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------------- USPs ---------------- */}
        <section className="ab-sec">
          <div className="ab-wrap">
            <div className="ab-head" data-reveal="up">
              <div className="ab-eyebrow">THE CAREER LAB ADVANTAGE</div>
              <h2 className="ab-h2">Technology that works for you</h2>
            </div>
            <div className="sv-usps">
              {WHY_CHOOSE_USPS.map((u, i) => {
                const Icon = ICONS[u.icon] || Sparkles;
                return (
                  <article
                    key={u.title}
                    className={`ab-card ab-spotlight sv-usp${i === 0 || i === 7 ? " wide" : ""}`}
                    data-reveal="zoom"
                    style={{ "--d": `${(i % 4) * 90}ms` }}
                    onMouseMove={onSpot}
                  >
                    <span className="ab-icon">
                      <Icon size={21} />
                    </span>
                    <h3>{u.title}</h3>
                    <p>{u.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------------- Process ---------------- */}
        <section className="ab-sec">
          <div className="ab-wrap">
            <div className="ab-head" data-reveal="up">
              <div className="ab-eyebrow">HOW IT WORKS</div>
              <h2 className="ab-h2">How we take you from idea to launch</h2>
            </div>
            <div className="ab-steps" ref={stepsRef} style={{ "--p": progress }}>
              <div className="ab-steps-line" aria-hidden="true">
                <span />
              </div>
              <ol>
                {WHY_CHOOSE_STEPS.map((s, i) => (
                  <li
                    key={s.title}
                    data-on={progress >= (i + 0.5) / WHY_CHOOSE_STEPS.length ? "1" : undefined}
                    data-reveal="up"
                    style={{ "--d": `${i * 120}ms` }}
                  >
                    <span className="ab-step-no">{i + 1}</span>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <PartnerCta
          eyebrow="FOR FRANCHISORS"
          lead="Ready to expand your"
          highlight="franchise network?"
          text="List your brand and connect with thousands of serious franchise seekers across India every month."
          primaryTo="/list-your-brand"
          primaryLabel="List Your Business Free"
          secondaryLabel="Contact Us"
        />
      </div>
    </div>
  );
}
