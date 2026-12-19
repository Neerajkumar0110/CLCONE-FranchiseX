import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Check,
  ChevronDown,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Consultation from "../../../components/sections/Consultation";
import OfficesMap from "../../../components/motion/OfficesMap";
import { useReveal, onSpot, offSpot, useScrollProgress } from "../../../components/motion/motion";
import { SITE } from "../../../config/site";
import "../../../styles/about.css";
import "../../../styles/contact.css";

const HEADLINE = ["Let's", "talk", "about", "your", "next"];

const REACH = [
  {
    Icon: Phone,
    label: "Call us",
    value: SITE.phone,
    hint: "Speak with our team",
    href: SITE.phoneHref,
    c1: "#22c58b",
    c2: "#7cf0c6",
  },
  {
    Icon: Mail,
    label: "Email us",
    value: SITE.email,
    hint: "Write to us any time",
    href: `mailto:${SITE.email}`,
    c1: "#3d95ff",
    c2: "#65d5ff",
  },
  {
    Icon: MapPin,
    label: "Head office",
    value: "Gurugram, India",
    hint: "Plus offices in 7 more cities",
    href: "#ct-offices",
    c1: "#8b7bff",
    c2: "#d39bff",
  },
];

const PERKS = [
  "Understand which franchise suits your budget & location",
  "Evaluate ROI, franchise fees and training support",
  "Completely free, no-obligation consultation",
];

const NEXT = [
  { title: "Share your details", text: "Fill in the form. It takes about a minute." },
  { title: "We review your request", text: "Our consultants look at your goals, budget and location." },
  { title: "Get clear next steps", text: "We reach out by phone and send the next steps by email." },
];

const FAQS = [
  {
    q: "Is the consultation really free?",
    a: "Yes. The consultation is completely free and there is no obligation to buy or sign up for anything.",
  },
  {
    q: "What can I ask about?",
    a: "Anything from which franchise suits your budget and location, ROI, franchise fees and training support, to career advice, training programs, AI solutions and hiring talent. Pick the closest option in the form.",
  },
  {
    q: "Do I need an account to send the form?",
    a: "No. Anyone can send the form. If you are signed in, your request is linked to your account automatically.",
  },
  {
    q: "How will you get back to me?",
    a: "Our team contacts you on the phone number or email you share in the form, and sends clear next steps by email.",
  },
  {
    q: "I own a brand. Can I list it with you?",
    a: "Yes. Use the List Your Business page to send your brand details, or choose “List My Franchise Brand” in the form above.",
    link: { to: "/list-your-business", label: "List your business" },
  },
];

const CHIPS = [
  { Icon: Phone, t: "Call", cls: "c1" },
  { Icon: Mail, t: "Email", cls: "c2" },
  { Icon: CalendarCheck, t: "Free consultation", cls: "c3" },
  { Icon: MapPin, t: "Gurugram HQ", cls: "c4" },
];

function Faq({ item, open, onToggle, i }) {
  return (
    <div className="ct-faq" data-open={open ? "1" : undefined} data-reveal="up" style={{ "--d": `${i * 80}ms` }}>
      <button type="button" className="ct-faq-q" aria-expanded={open} onClick={onToggle}>
        <span>{item.q}</span>
        <span className="ct-faq-ic" aria-hidden="true">
          <Plus size={18} />
        </span>
      </button>
      <div className="ct-faq-a">
        <div>
          <p>{item.a}</p>
          {item.link && (
            <Link className="ct-faq-link" to={item.link.to}>
              {item.link.label} <ArrowRight size={15} />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  const pageRef = useRef(null);
  const nextRef = useRef(null);
  useReveal(pageRef);
  const progress = useScrollProgress(nextRef);
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="ab ct" ref={pageRef}>
      {/* ---------------- Hero ---------------- */}
      <section className="ab-hero ct-hero">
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
              <MessageCircle size={14} /> LET&apos;S TALK
            </span>
            <h1 className="ab-title">
              {HEADLINE.map((w, i) => (
                <span key={w} className="ab-word" style={{ "--w": i }}>
                  {w}
                </span>
              ))}
              <span className="ab-word ab-shine" style={{ "--w": HEADLINE.length }}>
                move
              </span>
            </h1>
            <p className="ab-lead">
              Tell us what you are looking for. Our team can help you explore
              your next step, whether it&apos;s a franchise, a career or growing
              your business.
            </p>
            <div className="ab-hero-cta">
              <a className="ab-btn" href="#ct-form">
                Book free consultation <ArrowRight size={17} className="ab-arrow" />
              </a>
              <a className="ab-btn ghost" href={SITE.phoneHref}>
                <Phone size={16} /> {SITE.phone}
              </a>
            </div>
          </div>

          {/* radar: signal rings + sweep, with floating contact chips */}
          <div className="ct-radar" aria-hidden="true">
            <span className="ct-radar-ring r1" />
            <span className="ct-radar-ring r2" />
            <span className="ct-radar-ring r3" />
            <span className="ct-radar-sweep" />
            <span className="ct-wave w1" />
            <span className="ct-wave w2" />
            <span className="ct-wave w3" />
            <span className="ct-radar-core">
              <MessageCircle size={38} />
              <i className="ct-typing">
                <b />
                <b />
                <b />
              </i>
            </span>
            {CHIPS.map(({ Icon, t, cls }) => (
              <span key={t} className={`ct-chip ${cls}`}>
                <Icon size={15} /> {t}
              </span>
            ))}
          </div>
        </div>

        <a className="ab-scroll" href="#ct-reach" aria-label="Scroll down">
          <ChevronDown size={20} />
        </a>
      </section>

      {/* ---------------- Ways to reach ---------------- */}
      <section className="ct-reach-sec" id="ct-reach">
        <div className="ab-wrap ct-reach">
          {REACH.map((r, i) => (
            <div key={r.label} data-reveal="up" style={{ "--d": `${i * 120}ms` }}>
              <a
                className="ct-reach-card ab-spotlight"
                href={r.href}
                data-tilt
                onMouseMove={onSpot}
                onMouseLeave={offSpot}
                style={{ "--c1": r.c1, "--c2": r.c2 }}
              >
                <span className="ct-reach-ic">
                  <r.Icon size={22} />
                </span>
                <small>{r.label}</small>
                <strong>{r.value}</strong>
                <span className="ct-reach-hint">
                  {r.hint} <ArrowUpRight size={15} />
                </span>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- Form ---------------- */}
      <section className="ab-sec ct-form-sec" id="ct-form">
        <div className="ab-wrap ct-form-grid">
          <div className="ct-form-copy">
            <div data-reveal="left">
              <div className="ab-eyebrow">FREE CONSULTATION</div>
              <h2 className="ab-h2">Not sure where to start?</h2>
              <p className="ab-p">
                Get personalised guidance from our franchise and career
                consultants.
              </p>
            </div>
            <ul className="ct-perks">
              {PERKS.map((p, i) => (
                <li key={p} data-reveal="left" style={{ "--d": `${150 + i * 120}ms` }}>
                  <span className="ct-perk-tick">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>

            <div className="ct-next" ref={nextRef} style={{ "--p": progress }} data-reveal="up">
              <h3>
                <Sparkles size={16} /> What happens next
              </h3>
              <div className="ct-next-line" aria-hidden="true">
                <span />
              </div>
              <ol>
                {NEXT.map((s, i) => (
                  <li key={s.title} data-on={progress >= (i + 0.4) / NEXT.length ? "1" : undefined}>
                    <span className="ct-next-no">{i + 1}</span>
                    <div>
                      <strong>{s.title}</strong>
                      <small>{s.text}</small>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <p className="ct-safe" data-reveal="up">
              <ShieldCheck size={16} /> Your details are only used to guide you
              to the right opportunity.
            </p>
          </div>

          <Consultation />
        </div>
      </section>

      {/* ---------------- Offices ---------------- */}
      <div id="ct-offices">
        <OfficesMap eyebrow="VISIT US" title="Find us around the world" />
      </div>

      {/* ---------------- FAQ ---------------- */}
      <section className="ab-sec ab-last">
        <div className="ab-wrap ct-faq-wrap">
          <div className="ab-head" data-reveal="up">
            <div className="ab-eyebrow">FAQ</div>
            <h2 className="ab-h2">Questions people ask us</h2>
          </div>
          <div className="ct-faqs">
            {FAQS.map((f, i) => (
              <Faq
                key={f.q}
                item={f}
                i={i}
                open={openFaq === i}
                onToggle={() => setOpenFaq((o) => (o === i ? -1 : i))}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
