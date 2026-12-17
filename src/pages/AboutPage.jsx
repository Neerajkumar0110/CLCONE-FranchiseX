import { Link } from "react-router-dom";
import {
  Target,
  Compass,
  Eye,
  ShieldCheck,
  Zap,
  Scale,
  Bot,
  AppWindow,
  Lightbulb,
  Link2,
  LockKeyhole,
  Settings2,
  Users,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Store,
} from "lucide-react";
import servicesBanner from "../assets/services-banner-illustration.svg";
import { SITE } from "../config/site";
import {
  WHY_CHOOSE_INTRO,
  WHY_CHOOSE_STATS,
  WHY_CHOOSE_STEPS,
} from "../data/services";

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
  { icon: Bot, title: "AI & Agentic Systems", text: "Custom AI agents that carry out tasks on their own." },
  { icon: AppWindow, title: "Intelligent Applications", text: "Web and mobile products built around AI from day one." },
  { icon: Lightbulb, title: "Digital Transformation", text: "Strategy and consulting to modernise how you operate." },
  { icon: Link2, title: "Blockchain & Web3", text: "Secure, transparent solutions for the next generation of business." },
  { icon: LockKeyhole, title: "Quality, Security & Compliance", text: "Engineered in from the start, not added at the end." },
  { icon: Settings2, title: "Managed AI & Tech Operations", text: "Round-the-clock monitoring with engineers on hand." },
  { icon: Users, title: "Talent & Dedicated Teams", text: "HireX recruitment, internships and freelance talent." },
];

const OFFICES = [
  { city: "Gurugram", note: "Headquarters", hq: true },
  { city: "Bengaluru", note: "Core engineering" },
  { city: "San Francisco", note: "USA" },
  { city: "London", note: "UK" },
  { city: "Dubai", note: "UAE" },
  { city: "Singapore", note: "Singapore" },
  { city: "Cape Town", note: "South Africa" },
  { city: "Berlin", note: "Germany" },
];

export default function AboutPage() {
  return (
    <div className="inner-page about-page">
      <div className="inner-page-intro inner-page-intro-with-art services-page-banner">
        <div className="inner-page-intro-copy">
          <span>ABOUT US</span>
          <h1>Building the future of work, together</h1>
          <p>
            Career Lab Consulting brings AI, technology, learning and
            franchising together to help people and businesses grow.
          </p>
        </div>
        <div className="inner-page-intro-art">
          <img src={servicesBanner} alt="Illustration of connected digital business services" />
        </div>
      </div>

      {/* Who we are */}
      <section className="about-section about-story">
        <div className="about-wrap about-story-grid">
          <div className="about-reveal">
            <div className="about-eyebrow">WHO WE ARE</div>
            <h2>{WHY_CHOOSE_INTRO.title}</h2>
            <p>{WHY_CHOOSE_INTRO.text}</p>
            <p>
              We think of ourselves as a laboratory rather than an agency: a
              team of researchers, engineers and designers who turn new ideas
              into systems that work for real businesses, from solo founders to
              large enterprises.
            </p>
          </div>
          <div className="about-stats about-reveal" style={{ "--d": "120ms" }}>
            {WHY_CHOOSE_STATS.map((s) => (
              <div key={s.label} className="about-stat">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission / vision */}
      <section className="about-section">
        <div className="about-wrap about-duo">
          <article className="about-card about-reveal">
            <span className="about-card-icon"><Target size={22} /></span>
            <h3>Our Mission</h3>
            <p>
              To make AI the core of every modern enterprise rather than an
              add-on, and to help people build skills, careers and businesses
              that last.
            </p>
          </article>
          <article className="about-card about-reveal" style={{ "--d": "100ms" }}>
            <span className="about-card-icon"><Compass size={22} /></span>
            <h3>Our Vision</h3>
            <p>
              To empower people by taking cognitive drudgery off their plate
              and handing it to perfectly aligned autonomous systems.
            </p>
          </article>
        </div>
      </section>

      {/* Values */}
      <section className="about-section">
        <div className="about-wrap">
          <div className="about-head">
            <div className="about-eyebrow">WHAT WE STAND FOR</div>
            <h2>Our core values</h2>
          </div>
          <div className="about-grid three">
            {VALUES.map((v, i) => (
              <article key={v.title} className="about-card about-reveal" style={{ "--d": `${i * 90}ms` }}>
                <span className="about-card-icon"><v.icon size={22} /></span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="about-section">
        <div className="about-wrap">
          <div className="about-head">
            <div className="about-eyebrow">WHAT WE DO</div>
            <h2>One ecosystem, many ways to grow</h2>
          </div>
          <div className="about-grid four">
            {WHAT_WE_DO.map((v, i) => (
              <article key={v.title} className="about-card compact about-reveal" style={{ "--d": `${(i % 4) * 70}ms` }}>
                <span className="about-card-icon"><v.icon size={20} /></span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="about-section">
        <div className="about-wrap">
          <div className="about-head">
            <div className="about-eyebrow">HOW WE WORK</div>
            <h2>A simple four-step journey</h2>
          </div>
          <ol className="about-steps">
            {WHY_CHOOSE_STEPS.map((s, i) => (
              <li key={s.title} className="about-reveal" style={{ "--d": `${i * 90}ms` }}>
                <span className="about-step-no">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Offices */}
      <section className="about-section">
        <div className="about-wrap">
          <div className="about-head">
            <div className="about-eyebrow">WHERE WE ARE</div>
            <h2>Our offices around the world</h2>
          </div>
          <div className="about-offices">
            {OFFICES.map((o, i) => (
              <div key={o.city} className={`about-office about-reveal${o.hq ? " hq" : ""}`} style={{ "--d": `${(i % 4) * 60}ms` }}>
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

      {/* Partner CTA */}
      <section className="about-section about-last">
        <div className="about-wrap">
          <div className="about-cta about-reveal">
            <div>
              <div className="about-eyebrow"><ShieldCheck size={15} /> PARTNER WITH US</div>
              <h2>Ready to grow with Career Lab Consulting?</h2>
              <p>
                Whether you want to start a franchise or list your own business,
                our team will guide you through every step.
              </p>
              <div className="about-contact">
                <a href={SITE.phoneHref}><Phone size={15} /> {SITE.phone}</a>
                <a href={`mailto:${SITE.email}`}><Mail size={15} /> {SITE.email}</a>
              </div>
            </div>
            <div className="about-cta-actions">
              <Link className="btn" to="/list-your-business">
                <Store size={16} /> List Your Business <ArrowRight size={16} />
              </Link>
              <Link className="about-ghost" to="/contact">Talk to our team</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
