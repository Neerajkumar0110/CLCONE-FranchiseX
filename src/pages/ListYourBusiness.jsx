import { useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  Bell,
  Building2,
  Check,
  ChevronDown,
  ClipboardCheck,
  Clock3,
  Compass,
  Cpu,
  Globe2,
  GraduationCap,
  Handshake,
  Lock,
  Megaphone,
  PhoneCall,
  Plus,
  Rocket,
  Send,
  ShieldCheck,
  Sparkles,
  Store,
  TrendingUp,
  UserRound,
  Users,
  Wallet,
} from "lucide-react";
import IndividualFranchiseForm from "../components/forms/IndividualFranchiseForm";
import ListYourBrand from "./ListYourBrand";
import { CountUp, offSpot, onSpot, useReveal, useScrollProgress } from "../components/motion/motion";
import { SITE } from "../config/site";
import "../styles/about.css";
import "../styles/contact.css";
import "../styles/listBusiness.css";

const HEADLINE = ["Grow", "your", "business", "with", "the", "right"];

const PATHS = [
  {
    value: "single",
    Icon: UserRound,
    tag: "INDIVIDUAL",
    title: "Invest in a franchise",
    text: "You want to start or run a franchise yourself.",
    points: ["Share your budget and location", "Get matched with suitable brands", "Free guidance from our consultants"],
    cta: "Apply as an individual",
    c1: "#22c58b",
    c2: "#7cf0c6",
  },
  {
    value: "entity",
    Icon: Building2,
    tag: "ENTITY / BRAND",
    title: "List your franchise brand",
    text: "You own a company or brand and want to expand through franchising.",
    points: ["Share your brand and investment details", "Reach people looking for a franchise", "Support with setup and onboarding"],
    cta: "Apply as an entity",
    c1: "#3d95ff",
    c2: "#b18cff",
  },
];

const WHY = [
  { Icon: Megaphone, title: "Reach serious investors", text: "Your brand is shown to people who are actively looking for a franchise.", c1: "#3d95ff", c2: "#65d5ff" },
  { Icon: Handshake, title: "Guidance at every step", text: "Our franchise consultants help you from the first call to going live.", c1: "#8b7bff", c2: "#d39bff" },
  { Icon: ClipboardCheck, title: "Simple online process", text: "Apply in a few minutes. No paperwork needed to get started.", c1: "#22c58b", c2: "#7cf0c6" },
  { Icon: Wallet, title: "Free to apply", text: "Sending your application costs nothing and has no obligation.", c1: "#ff9f43", c2: "#ffd166" },
];

// Figures published on Career Lab Consulting's official website (same as Home).
const NUMBERS = [
  { value: "15,000+", label: "Learners", Icon: GraduationCap },
  { value: "3,500+", label: "AI implementations", Icon: Cpu },
  { value: "500+", label: "Enterprises", Icon: Building2 },
  { value: "30+", label: "Countries", Icon: Globe2 },
];

const STEPS = [
  { Icon: Send, title: "Apply online", text: "Choose Individual or Entity and fill in the form." },
  { Icon: PhoneCall, title: "Talk to our team", text: "A consultant calls you to understand your goals." },
  { Icon: BadgeCheck, title: "Review & verification", text: "We check the details and plan the right fit with you." },
  { Icon: Rocket, title: "Go live & grow", text: "Your listing or franchise journey starts with our support." },
];

const FAQS = [
  { q: "Is it free to apply?", a: "Yes. Sending an application is free and there is no obligation." },
  { q: "Should I choose Individual or Entity?", a: "Choose Individual if you want to invest in or run a franchise yourself. Choose Entity if you own a company or brand and want to list it for franchising." },
  { q: "What details should I keep ready?", a: "For Individual: your contact details, city, state and your budget and preferences. For Entity: your brand details, outlets, investment range and the contact person." },
  { q: "What happens after I apply?", a: "Our team reviews your details and contacts you on the phone number or email you share in the form." },
  { q: "Is my information safe?", a: "Your details are only used to review your application and guide you to the right opportunity." },
];

function Faq({ item, open, onToggle, i }) {
  return (
    <div className="ct-faq" data-open={open ? "1" : undefined} data-reveal="up" style={{ "--d": `${i * 80}ms` }}>
      <button type="button" className="ct-faq-q" aria-expanded={open} onClick={onToggle}>
        <span>{item.q}</span>
        <span className="ct-faq-ic" aria-hidden="true"><Plus size={18} /></span>
      </button>
      <div className="ct-faq-a"><div><p>{item.a}</p></div></div>
    </div>
  );
}

/** Hero visual: your store in the middle, partners connecting to it. */
function NetworkArt() {
  const nodes = [
    { Icon: Users, x: 12, y: 18 },
    { Icon: Store, x: 86, y: 14 },
    { Icon: TrendingUp, x: 94, y: 58 },
    { Icon: Handshake, x: 76, y: 92 },
    { Icon: UserRound, x: 18, y: 86 },
    { Icon: Compass, x: 4, y: 52 },
  ];
  return (
    <div className="lb-net" aria-hidden="true">
      <svg className="lb-net-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
        {nodes.map((n, i) => (
          <g key={i}>
            <line x1="50" y1="52" x2={n.x} y2={n.y} className="lb-line" style={{ "--i": i }} />
            <circle r="0.9" className="lb-spark" style={{ "--i": i, offsetPath: `path("M50 52 L${n.x} ${n.y}")` }} />
          </g>
        ))}
      </svg>
      <span className="lb-orbit o1" />
      <span className="lb-orbit o2" />
      {nodes.map(({ Icon, x, y }, i) => (
        <span key={i} className="lb-node" style={{ left: `${x}%`, top: `${y}%`, "--i": i }}>
          <Icon size={18} />
        </span>
      ))}
      <div className="lb-core">
        <span className="lb-core-ic"><Store size={34} /></span>
        <strong>Your business</strong>
        <small><i /> Ready to grow</small>
      </div>
      <div className="lb-float f1"><span className="lb-ping"><Bell size={14} /></span><div><b>New partner enquiry</b><small>Just now</small></div></div>
      <div className="lb-float f2"><span className="ok"><Check size={14} strokeWidth={3} /></span><div><b>Application reviewed</b><small>Next step shared</small></div></div>
      <div className="lb-float f3"><TrendingUp size={15} /><b>Growing network</b></div>
    </div>
  );
}

export default function ListYourBusiness() {
  const [params] = useSearchParams();
  // /list-your-business?type=entity opens the Entity form directly.
  const [applicantType, setApplicantType] = useState(params.get("type") === "entity" ? "entity" : "single");
  const pageRef = useRef(null);
  const stepsRef = useRef(null);
  useReveal(pageRef);
  const progress = useScrollProgress(stepsRef);
  const [openFaq, setOpenFaq] = useState(0);

  const choose = (v) => {
    setApplicantType(v);
    document.getElementById("lb-apply")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="ab lb" ref={pageRef}>
      {/* ---------------- Hero ---------------- */}
      <section className="ab-hero lb-hero">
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
            <span className="ab-pill"><Sparkles size={14} /> LIST YOUR BUSINESS</span>
            <h1 className="ab-title">
              {HEADLINE.map((w, i) => (
                <span key={w} className="ab-word" style={{ "--w": i }}>{w}</span>
              ))}
              <span className="ab-word ab-shine" style={{ "--w": HEADLINE.length }}>partners</span>
            </h1>
            <p className="ab-lead">
              List your franchise brand or apply as an investor. Career Lab Consulting
              connects you with the people and businesses ready to grow with you.
            </p>
            <div className="ab-hero-cta">
              <a className="ab-btn" href="#lb-apply">
                Start your application <ArrowRight size={17} className="ab-arrow" />
              </a>
              <a className="ab-btn ghost" href={SITE.phoneHref}>
                <PhoneCall size={16} /> Talk to our team
              </a>
            </div>
            <ul className="lb-hero-ticks">
              {["Free to apply", "Takes about 5 minutes", "Expert guidance"].map((t, i) => (
                <li key={t} style={{ "--i": i }}><Check size={14} strokeWidth={3} />{t}</li>
              ))}
            </ul>
          </div>
          <NetworkArt />
        </div>
        <a className="ab-scroll" href="#lb-paths" aria-label="Scroll down"><ChevronDown size={20} /></a>
      </section>

      {/* ---------------- Two ways ---------------- */}
      <section className="ab-sec lb-paths-sec" id="lb-paths">
        <div className="ab-wrap">
          <div className="ab-head" data-reveal="up">
            <div className="ab-eyebrow">TWO WAYS TO START</div>
            <h2 className="ab-h2">Who are you applying as?</h2>
            <p className="ab-p">Pick the path that fits you. You can switch any time before you submit.</p>
          </div>
          <div className="lb-paths">
            {PATHS.map((p, i) => (
              <div key={p.value} data-reveal={i ? "right" : "left"}>
                <div
                  className="lb-path ab-spotlight"
                  data-tilt
                  data-active={applicantType === p.value ? "1" : undefined}
                  onMouseMove={onSpot}
                  onMouseLeave={offSpot}
                  style={{ "--c1": p.c1, "--c2": p.c2 }}
                >
                  <div className="lb-path-top">
                    <span className="lb-path-ic"><p.Icon size={26} /></span>
                    <span className="lb-path-tag">{p.tag}</span>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <ul>
                    {p.points.map((t) => (
                      <li key={t}><span><Check size={13} strokeWidth={3} /></span>{t}</li>
                    ))}
                  </ul>
                  <button type="button" className="lb-path-btn" onClick={() => choose(p.value)}>
                    {p.cta} <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Why ---------------- */}
      <section className="ab-sec">
        <div className="ab-wrap">
          <div className="ab-head" data-reveal="up">
            <div className="ab-eyebrow">WHY LIST WITH US</div>
            <h2 className="ab-h2">Built to help your business grow</h2>
          </div>
          <div className="lb-why">
            {WHY.map((w, i) => (
              <div key={w.title} data-reveal="up" style={{ "--d": `${i * 110}ms` }}>
                <div className="lb-why-card ab-spotlight" onMouseMove={onSpot} onMouseLeave={offSpot} style={{ "--c1": w.c1, "--c2": w.c2 }}>
                  <span className="lb-why-ic"><w.Icon size={22} /></span>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="lb-nums" data-reveal="up">
            {NUMBERS.map((n) => (
              <div key={n.label} className="lb-num">
                <n.Icon size={20} />
                <CountUp value={n.value} />
                <span>{n.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- How it works ---------------- */}
      <section className="ab-sec">
        <div className="ab-wrap">
          <div className="ab-head" data-reveal="up">
            <div className="ab-eyebrow">HOW IT WORKS</div>
            <h2 className="ab-h2">From application to growth in 4 steps</h2>
          </div>
          <div className="lb-steps" ref={stepsRef} style={{ "--p": progress }}>
            <div className="lb-steps-line" aria-hidden="true"><span /></div>
            {STEPS.map((s, i) => (
              <div key={s.title} className="lb-step" data-on={progress >= (i + 0.3) / STEPS.length ? "1" : undefined} data-reveal="up" style={{ "--d": `${i * 120}ms` }}>
                <span className="lb-step-ic"><s.Icon size={22} /><b>{i + 1}</b></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Application ---------------- */}
      <section className="ab-sec lb-apply-sec" id="lb-apply" aria-label="Business application">
        <div className="ab-wrap lb-apply">
          <div className="ab-head" data-reveal="up">
            <div className="ab-eyebrow">APPLY NOW</div>
            <h2 className="ab-h2">Start your application</h2>
            <div className="lb-meta">
              <span><Clock3 size={14} /> About 5 minutes</span>
              <span><Wallet size={14} /> Free to apply</span>
              <span><Lock size={14} /> Your details stay private</span>
            </div>
          </div>

          <div className="lb-switch" role="radiogroup" aria-label="Are you applying as an Individual or an Entity?" data-v={applicantType} data-reveal="up">
            <span className="lb-switch-glow" aria-hidden="true" />
            {PATHS.map((p) => (
              <button
                key={p.value}
                type="button"
                role="radio"
                aria-checked={applicantType === p.value}
                className={applicantType === p.value ? "on" : ""}
                onClick={() => setApplicantType(p.value)}
              >
                <span className="lb-switch-ic">{applicantType === p.value ? <Check size={16} strokeWidth={3} /> : <p.Icon size={16} />}</span>
                <span>
                  <strong>{p.value === "single" ? "Individual" : "Entity"}</strong>
                  <small>{p.value === "single" ? "Applying personally as an investor" : "Applying for a company or brand"}</small>
                </span>
              </button>
            ))}
          </div>

          <div className="lb-form" key={applicantType}>
            {applicantType === "entity" ? <ListYourBrand embedded /> : <IndividualFranchiseForm />}
          </div>

          <p className="lb-safe"><ShieldCheck size={16} /> Your details are only used to review your application and guide you to the right opportunity.</p>
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section className="ab-sec ab-last">
        <div className="ab-wrap ct-faq-wrap">
          <div className="ab-head" data-reveal="up">
            <div className="ab-eyebrow">FAQ</div>
            <h2 className="ab-h2">Questions before you apply</h2>
          </div>
          <div className="ct-faqs">
            {FAQS.map((f, i) => (
              <Faq key={f.q} item={f} i={i} open={openFaq === i} onToggle={() => setOpenFaq((o) => (o === i ? -1 : i))} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
