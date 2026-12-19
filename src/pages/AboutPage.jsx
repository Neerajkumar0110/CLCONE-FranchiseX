import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  Target,
  Compass,
  Eye,
  Zap,
  Scale,
  Bot,
  AppWindow,
  Lightbulb,
  Link2,
  LockKeyhole,
  Settings2,
  Users,
  ArrowRight,
  Store,
  Sparkles,
  GraduationCap,
  Briefcase,
  Rocket,
  ChevronDown,
} from "lucide-react";
import {
  WHY_CHOOSE_INTRO,
  WHY_CHOOSE_STATS,
  WHY_CHOOSE_STEPS,
} from "../data/services";
import { useReveal, CountUp, onSpot, offSpot, useScrollProgress } from "../components/motion/motion";
import PartnerCta from "../components/motion/PartnerCta";
import OfficesMap from "../components/motion/OfficesMap";
import "../styles/about.css";

// Content is based on https://www.careerlabconsulting.com and its About page.
const VALUES = [
  {
    icon: Eye,
    title: "Radical Transparency",
    text: "You should always understand the systems, models and partners you are working with.",
  },
  {
    icon: Zap,
    title: "Performance First",
    text: "Production-ready work has to be fast and dependable, not just impressive in a demo.",
  },
  {
    icon: Scale,
    title: "Ethical Autonomy",
    text: "Our systems respect human agency, data sovereignty and safety standards.",
  },
];

const WHAT_WE_DO = [
  { icon: Bot, title: "AI & Agentic Systems", text: "Custom AI agents that carry out tasks on their own.", wide: true },
  { icon: AppWindow, title: "Intelligent Applications", text: "Web and mobile products built around AI from day one." },
  { icon: Lightbulb, title: "Digital Transformation", text: "Strategy and consulting to modernise how you operate." },
  { icon: Link2, title: "Blockchain & Web3", text: "Secure, transparent solutions for the next generation of business." },
  { icon: LockKeyhole, title: "Quality, Security & Compliance", text: "Engineered in from the start, not added at the end." },
  { icon: Settings2, title: "Managed AI & Tech Operations", text: "Round-the-clock monitoring with engineers on hand." },
  { icon: Users, title: "Talent & Dedicated Teams", text: "HireX recruitment, internships and freelance talent." },
];

const TICKER = [
  "AI Agents",
  "Franchising",
  "SaaS Products",
  "HireX Recruitment",
  "Internships",
  "Digital Transformation",
  "Web3",
  "Managed Operations",
  "Freelance Talent",
  "Learning & Skills",
];

const ORBIT = [Bot, Store, GraduationCap, Briefcase, Lightbulb, Rocket];

const HEADLINE = ["Building", "the", "future", "of", "work,"];

export default function AboutPage() {
  const pageRef = useRef(null);
  const stepsRef = useRef(null);
  useReveal(pageRef);
  const progress = useScrollProgress(stepsRef);

  return (
    <div className="ab" ref={pageRef}>
      {/* ---------------- Hero ---------------- */}
      <section className="ab-hero">
        <div className="ab-aurora" aria-hidden="true">
          <span className="ab-blob b1" />
          <span className="ab-blob b2" />
          <span className="ab-blob b3" />
        </div>
        <div className="ab-gridbg" aria-hidden="true" />
        <div className="ab-stars" aria-hidden="true">
          {Array.from({ length: 22 }).map((_, i) => (
            <i key={i} style={{ "--i": i, "--x": `${4 + ((i * 43) % 92)}%`, "--y": `${6 + ((i * 37) % 86)}%` }} />
          ))}
        </div>

        <div className="ab-wrap ab-hero-grid">
          <div className="ab-hero-copy">
            <span className="ab-pill">
              <Sparkles size={14} /> ABOUT CAREER LAB CONSULTING
            </span>
            <h1 className="ab-title">
              {HEADLINE.map((w, i) => (
                <span key={i} className="ab-word" style={{ "--w": i }}>
                  {w}
                </span>
              ))}
              <span className="ab-word ab-shine" style={{ "--w": HEADLINE.length }}>
                together
              </span>
            </h1>
            <p className="ab-lead">
              Career Lab Consulting brings AI, technology, learning and
              franchising together to help people and businesses grow.
            </p>
            <div className="ab-hero-cta">
              <Link className="ab-btn" to="/list-your-business">
                <Store size={17} /> List Your Business <ArrowRight size={17} className="ab-arrow" />
              </Link>
              <Link className="ab-btn ghost" to="/contact">
                Talk to our team
              </Link>
            </div>
          </div>

          <div className="ab-orbit" aria-hidden="true">
            <div className="ab-ring r1" />
            <div className="ab-ring r2" />
            <div className="ab-ring r3" />
            <div className="ab-core">
              <span>CLC</span>
              <small>One ecosystem</small>
            </div>
            <div className="ab-spin">
              {ORBIT.map((Icon, i) => (
                <span key={i} className="ab-planet" style={{ "--a": `${(360 / ORBIT.length) * i}deg` }}>
                  <span className="ab-planet-in">
                    <Icon size={20} />
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <a className="ab-scroll" href="#ab-story" aria-label="Scroll down">
          <ChevronDown size={20} />
        </a>
      </section>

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

      {/* ---------------- Who we are ---------------- */}
      <section className="ab-sec" id="ab-story">
        <div className="ab-wrap ab-story">
          <div data-reveal="left">
            <div className="ab-eyebrow">WHO WE ARE</div>
            <h2 className="ab-h2">{WHY_CHOOSE_INTRO.title}</h2>
            <p className="ab-p">{WHY_CHOOSE_INTRO.text}</p>
            <p className="ab-p">
              We think of ourselves as a laboratory rather than an agency: a
              team of researchers, engineers and designers who turn new ideas
              into systems that work for real businesses, from solo founders to
              large enterprises.
            </p>
          </div>
          <div className="ab-stats">
            {WHY_CHOOSE_STATS.map((s, i) => (
              <div
                key={s.label}
                className="ab-stat ab-spotlight"
                data-reveal="up"
                style={{ "--d": `${i * 110}ms` }}
                onMouseMove={onSpot}
              >
                <CountUp value={s.value} />
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Mission / Vision ---------------- */}
      <section className="ab-sec">
        <div className="ab-wrap ab-duo">
          {[
            {
              icon: Target,
              title: "Our Mission",
              text: "To make AI the core of every modern enterprise rather than an add-on, and to help people build skills, careers and businesses that last.",
            },
            {
              icon: Compass,
              title: "Our Vision",
              text: "To empower people by taking cognitive drudgery off their plate and handing it to perfectly aligned autonomous systems.",
            },
          ].map((c, i) => (
            <div key={c.title} data-reveal={i ? "right" : "left"}>
              <article className="ab-mv ab-spotlight" data-tilt onMouseMove={onSpot} onMouseLeave={offSpot}>
                <span className="ab-mv-num">0{i + 1}</span>
                <span className="ab-icon big">
                  <c.icon size={26} />
                </span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </article>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- Values ---------------- */}
      <section className="ab-sec">
        <div className="ab-wrap">
          <div className="ab-head" data-reveal="up">
            <div className="ab-eyebrow">WHAT WE STAND FOR</div>
            <h2 className="ab-h2">Our core values</h2>
          </div>
          <div className="ab-values">
            {VALUES.map((v, i) => (
              <article
                key={v.title}
                className="ab-card ab-spotlight"
                data-reveal="up"
                style={{ "--d": `${i * 120}ms` }}
                onMouseMove={onSpot}
              >
                <span className="ab-icon">
                  <v.icon size={22} />
                </span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- What we do (bento) ---------------- */}
      <section className="ab-sec">
        <div className="ab-wrap">
          <div className="ab-head" data-reveal="up">
            <div className="ab-eyebrow">WHAT WE DO</div>
            <h2 className="ab-h2">One ecosystem, many ways to grow</h2>
          </div>
          <div className="ab-bento">
            {WHAT_WE_DO.map((v, i) => (
              <article
                key={v.title}
                className={`ab-card ab-spotlight${v.wide ? " wide" : ""}`}
                data-reveal="zoom"
                style={{ "--d": `${(i % 4) * 90}ms` }}
                onMouseMove={onSpot}
              >
                <span className="ab-icon">
                  <v.icon size={21} />
                </span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
                <ArrowRight size={18} className="ab-card-go" aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- How we work (timeline) ---------------- */}
      <section className="ab-sec">
        <div className="ab-wrap">
          <div className="ab-head" data-reveal="up">
            <div className="ab-eyebrow">HOW WE WORK</div>
            <h2 className="ab-h2">A simple four-step journey</h2>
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

      <OfficesMap />

      <PartnerCta />
    </div>
  );
}
