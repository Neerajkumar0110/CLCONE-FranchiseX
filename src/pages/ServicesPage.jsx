import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  TrendingUp,
  Users,
  Store,
  Handshake,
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
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Pause,
  Play,
} from "lucide-react";
import {
  SERVICES,
  WHY_CHOOSE,
  WHY_CHOOSE_USPS,
  WHY_CHOOSE_STEPS,
} from "../data/services";
import { useReveal, onSpot, offSpot, useScrollProgress, reduceMotion } from "../components/motion/motion";
import PartnerCta from "../components/motion/PartnerCta";
import "../styles/about.css";
import "../styles/services.css";

const ICONS = {
  "graduation-cap": GraduationCap,
  chart: TrendingUp,
  users: Users,
  store: Store,
  handshake: Handshake,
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

// one accent per service so the showcase changes colour as it rotates
const ACCENTS = [
  ["#3d95ff", "#65d5ff"],
  ["#22c58b", "#7cf0c6"],
  ["#8b7bff", "#d39bff"],
  ["#ff9f43", "#ffd166"],
  ["#ff6b9a", "#ffb3c7"],
];

const TICKER = [
  "Career Guidance",
  "Business Growth",
  "Training Programs",
  "Franchise Setup",
  "Partnerships",
  "AI Agents",
  "Verified Brands",
  "24/7 Operations",
];

const ROTATE_MS = 5000;

const isExternal = (href) => /^https?:/i.test(href || "");

function ServiceLink({ href, className, children }) {
  if (isExternal(href)) {
    return (
      <a className={className} href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link className={className} to={href || "/contact"}>
      {children}
    </Link>
  );
}

export default function ServicesPage() {
  const pageRef = useRef(null);
  const stepsRef = useRef(null);
  useReveal(pageRef);
  const progress = useScrollProgress(stepsRef);

  // services showcase: auto-rotates, pauses on hover / when paused
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [cycle, setCycle] = useState(0); // restarts the progress bar
  const running = !paused && !hover && !reduceMotion();

  useEffect(() => {
    if (!running) return undefined;
    const t = setTimeout(() => {
      setActive((a) => (a + 1) % SERVICES.length);
      setCycle((c) => c + 1);
    }, ROTATE_MS);
    return () => clearTimeout(t);
  }, [running, active, cycle]);

  const pick = (i) => {
    setActive(i);
    setCycle((c) => c + 1);
  };

  const cur = SERVICES[active];
  const CurIcon = ICONS[cur.icon] || Sparkles;
  const [ac1, ac2] = ACCENTS[active % ACCENTS.length];

  return (
    <div className="ab sv" ref={pageRef}>
      {/* ---------------- Hero ---------------- */}
      <section className="ab-hero sv-hero">
        <div className="ab-aurora" aria-hidden="true">
          <span className="ab-blob b1" />
          <span className="ab-blob b2" />
          <span className="ab-blob b3" />
        </div>
        <div className="ab-gridbg" aria-hidden="true" />
        <div className="ab-stars" aria-hidden="true">
          {Array.from({ length: 22 }).map((_, i) => (
            <i key={i} style={{ "--x": `${4 + ((i * 47) % 92)}%`, "--y": `${6 + ((i * 31) % 86)}%`, "--i": i }} />
          ))}
        </div>

        <div className="ab-wrap ab-hero-grid">
          <div className="ab-hero-copy">
            <span className="ab-pill">
              <Sparkles size={14} /> CAREER &amp; BUSINESS SOLUTIONS
            </span>
            <h1 className="ab-title">
              {["Services", "designed", "to", "help", "you"].map((w, i) => (
                <span key={w} className="ab-word" style={{ "--w": i }}>
                  {w}
                </span>
              ))}
              <span className="ab-word ab-shine" style={{ "--w": 5 }}>
                grow
              </span>
            </h1>
            <p className="ab-lead">
              From career guidance to launching your own franchise, explore
              Career Lab Consulting&apos;s professional services and solutions,
              all under one roof.
            </p>
            <div className="ab-hero-cta">
              <a className="ab-btn" href="#sv-services">
                Explore services <ArrowRight size={17} className="ab-arrow" />
              </a>
              <Link className="ab-btn ghost" to="/contact">
                Talk to our team
              </Link>
            </div>
          </div>

          {/* floating stack of service cards */}
          <div className="sv-stack" aria-hidden="true">
            {SERVICES.map((s, i) => {
              const Icon = ICONS[s.icon] || Sparkles;
              const [c1, c2] = ACCENTS[i % ACCENTS.length];
              return (
                <div key={s.title} className="sv-float" style={{ "--i": i, "--c1": c1, "--c2": c2 }}>
                  <span className="sv-float-ic">
                    <Icon size={20} />
                  </span>
                  <span className="sv-float-t">
                    <strong>{s.title}</strong>
                    <small>{s.text}</small>
                  </span>
                </div>
              );
            })}
            <div className="sv-stack-glow" />
          </div>
        </div>

        <a className="ab-scroll" href="#sv-services" aria-label="Scroll down">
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

      {/* ---------------- Services showcase ---------------- */}
      <section className="ab-sec" id="sv-services">
        <div className="ab-wrap">
          <div className="ab-head" data-reveal="up">
            <div className="ab-eyebrow">OUR SERVICES</div>
            <h2 className="ab-h2">Explore our services &amp; products</h2>
            <p className="ab-p sv-sub">Comprehensive solutions to build your career and grow your business.</p>
          </div>

          <div
            className="sv-show"
            data-reveal="zoom"
            style={{ "--c1": ac1, "--c2": ac2 }}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            <div className="sv-tabs" role="tablist" aria-label="Services">
              {SERVICES.map((s, i) => {
                const Icon = ICONS[s.icon] || Sparkles;
                const on = i === active;
                return (
                  <button
                    key={s.title}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    className={`sv-tab${on ? " on" : ""}`}
                    style={{ "--c1": ACCENTS[i % ACCENTS.length][0], "--c2": ACCENTS[i % ACCENTS.length][1] }}
                    onClick={() => pick(i)}
                  >
                    <span className="sv-tab-no">0{i + 1}</span>
                    <span className="sv-tab-ic">
                      <Icon size={19} />
                    </span>
                    <span className="sv-tab-t">{s.title}</span>
                    {on && (
                      <span
                        key={cycle}
                        className={`sv-tab-bar${running ? " run" : ""}`}
                        style={{ "--ms": `${ROTATE_MS}ms` }}
                      />
                    )}
                  </button>
                );
              })}
              <button
                type="button"
                className="sv-pause"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Play" : "Pause"}
              >
                {paused ? <Play size={14} /> : <Pause size={14} />} {paused ? "Auto play" : "Pause"}
              </button>
            </div>

            <div className="sv-panel" role="tabpanel" key={active}>
              <div className="sv-panel-art" aria-hidden="true">
                <span className="sv-ring r1" />
                <span className="sv-ring r2" />
                <span className="sv-ring r3" />
                <span className="sv-big-ic">
                  <CurIcon size={46} />
                </span>
                {[0, 1, 2, 3, 4, 5].map((k) => (
                  <i key={k} className="sv-spark" style={{ "--k": k }} />
                ))}
              </div>
              <div className="sv-panel-copy">
                <span className="sv-panel-no">0{active + 1} / 0{SERVICES.length}</span>
                <h3>{cur.title}</h3>
                <p>{cur.text}</p>
                <ServiceLink href={cur.href} className="ab-btn sv-go">
                  Explore {cur.title} <ArrowUpRight size={17} className="ab-arrow" />
                </ServiceLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Why choose ---------------- */}
      <section className="ab-sec">
        <div className="ab-wrap">
          <div className="ab-head" data-reveal="up">
            <div className="ab-eyebrow">WHY CHOOSE US</div>
            <h2 className="ab-h2">Franchising made simple and safe</h2>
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
                      Learn more <ArrowRight size={15} />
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
            <h2 className="ab-h2">From first call to go-live</h2>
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

      <PartnerCta />
    </div>
  );
}
