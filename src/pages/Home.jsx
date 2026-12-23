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
  Landmark,
  BadgeCheck,
  ExternalLink,
  Phone,
  ClipboardCheck,
  Award,
  UserCheck,
  CircleCheck,
  Factory,
  Banknote,
  Zap,
  Car,
  ShoppingBag,
  Monitor,
  Target,
  TrendingUp,
  BookOpenCheck,
  Download,
  Users,
} from "lucide-react";
import { PMIS } from "../config/site";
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

const PMIS_BENEFITS = [
  { icon: Landmark, title: "Real-life experience", text: "Work inside India's top companies and learn how real businesses run." },
  { icon: Wallet, title: "Monthly assistance", text: "A monthly stipend shared by the Government of India and the host company." },
  { icon: Award, title: "One-time grant", text: "A one-time government grant for incidental expenses, plus a completion certificate." },
  { icon: ShieldCheck, title: "Insurance cover", text: "Life and accident insurance cover during the internship." },
];
const PMIS_ELIGIBILITY = [
  "Indian citizen within the age band set by the Ministry of Corporate Affairs",
  "Not in full-time employment or full-time education",
  "Class 10 / 12, ITI, diploma or graduate-level qualification",
  "Meets the family-income and other conditions listed on the official portal",
];
const PMIS_STEPS = [
  { title: "Register", text: "Create your free profile on the official PMIS portal with Aadhaar / e-KYC." },
  { title: "Add your details", text: "Fill in your education, skills and preferences and upload your certificates." },
  { title: "Apply to postings", text: "Browse internships from partner companies and apply while windows are open." },
  { title: "Accept & start", text: "Accept an offer, join your company and complete the internship." },
];
const PMIS_FAQS = [
  { q: "Who runs the Prime Minister's Internship Scheme?", a: "It is an initiative of the Ministry of Corporate Affairs, Government of India. Registration and applications happen only on the official PMIS portal." },
  { q: "Is there a fee to apply?", a: "No. Registration on the official portal is free. Be careful of anyone asking you for money to get a PMIS internship." },
  { q: "Where do I check the latest eligibility, stipend and duration?", a: "These rules can be revised by the Ministry, so always confirm the current details on pminternship.mca.gov.in or the helpline before you apply." },
  { q: "Can foreign nationals apply?", a: "No. The scheme is for Indian citizens who meet the eligibility conditions on the official portal." },
  { q: "How can Career Lab Consulting help?", a: "We share guidance on career paths, skills and internships so you can prepare a strong profile. Your application itself is made on the official portal." },
];

const PMIS_ABOUT = [
  { icon: Landmark, title: "About the scheme", text: "The Prime Minister's Internship Scheme gives young people a structured internship with leading companies, so they can learn on the job and understand what a workplace expects." },
  { icon: BadgeCheck, title: "Ministry of Corporate Affairs", text: "The Ministry of Corporate Affairs (MCA), Government of India, is the nodal ministry for PMIS. It runs the official portal where candidates register and companies post internships." },
  { icon: Users, title: "Government of India", text: "PMIS is part of the Government's push for youth employability and skilling, bringing industry and young talent together." },
];
const PMIS_SECTORS = [
  { icon: Banknote, label: "Banking & Finance" },
  { icon: Factory, label: "Manufacturing" },
  { icon: Zap, label: "Energy" },
  { icon: Car, label: "Automotive" },
  { icon: ShoppingBag, label: "FMCG & Retail" },
  { icon: Monitor, label: "IT & Services" },
];
const PMIS_CAREER = [
  { icon: Target, title: "Discover", text: "Try a real role and find out what suits you." },
  { icon: BookOpenCheck, title: "Learn", text: "Build practical, on-the-job skills with mentors." },
  { icon: Award, title: "Get certified", text: "Complete the internship and earn a certificate." },
  { icon: TrendingUp, title: "Grow", text: "Use the experience for jobs, apprenticeships or further study." },
];
const PMIS_YOUTH = [
  { icon: GraduationCap, title: "Skill development", text: "Hands-on training that classrooms rarely give." },
  { icon: BriefcaseBusiness, title: "Employability", text: "A stronger CV and real workplace exposure." },
  { icon: Rocket, title: "Confidence", text: "Learn professional communication and teamwork." },
  { icon: Handshake, title: "Opportunity for all", text: "Open to young people across India who meet the criteria." },
];
const PMIS_SUPPORT = [
  "Career counselling to choose the right path",
  "Skill and training programmes to get job-ready",
  "Profile, CV and interview preparation",
];

export function VerticalCard({ v, i }) {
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
              <p className="ab-p hm-sub">Career Lab Consulting's own services, platforms and opportunities.</p>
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

        {/* ---------------- Prime Minister's Internship Scheme (PMIS) ---------------- */}
        <section className="ab-sec pmis" id="pmis" aria-labelledby="pmis-title">
          <div className="ab-wrap">
            <div className="ab-head" data-reveal="up">
              <div className="ab-eyebrow">GOVERNMENT INITIATIVE</div>
              <h2 className="ab-h2" id="pmis-title">Prime Minister&apos;s Internship Scheme (PMIS)</h2>
              <p className="ab-p hm-sub">
                An initiative of the Ministry of Corporate Affairs, Government of India, that gives
                young people real-life exposure to business in India&apos;s top companies.
              </p>
            </div>

            <div className="pmis-banner" data-reveal="zoom">
              <div className="pmis-banner-text">
                <span className="pmis-badge">
                  <Landmark size={14} /> Ministry of Corporate Affairs · Government of India
                </span>
                <h3>Real work experience. Real career momentum.</h3>
                <p>
                  Learn how top companies work, build job-ready skills and take your first confident step
                  into a career with the Prime Minister&apos;s Internship Scheme.
                </p>
                <div className="pmis-banner-cta">
                  <a className="btn" href={PMIS.portalUrl} target="_blank" rel="noreferrer">
                    Visit official portal <ExternalLink size={16} />
                  </a>
                  <Link className="btn ghost" to="/contact">
                    Get career guidance
                  </Link>
                </div>
              </div>
              <div className="pmis-banner-art" aria-hidden={PMIS.banner ? undefined : "true"}>
                {PMIS.banner ? (
                  <img src={PMIS.banner} alt="Prime Minister's Internship Scheme" loading="lazy" />
                ) : (
                  <div className="pmis-orbit">
                    <span className="pmis-core"><Landmark size={34} /></span>
                    <span className="pmis-sat s1"><GraduationCap size={20} /></span>
                    <span className="pmis-sat s2"><BriefcaseBusiness size={20} /></span>
                    <span className="pmis-sat s3"><Award size={20} /></span>
                    <span className="pmis-sat s4"><Rocket size={20} /></span>
                  </div>
                )}
              </div>
            </div>

            {PMIS.partnerConfirmed && PMIS.partnerStatement ? (
              <div className="pmis-partner" data-reveal="up">
                {PMIS.logo && <img src={PMIS.logo} alt="PMIS" loading="lazy" />}
                <p>
                  <BadgeCheck size={18} /> {PMIS.partnerStatement}
                </p>
                {PMIS.partnerContributions.length > 0 && (
                  <ul className="pmis-contrib">
                    {PMIS.partnerContributions.map((c) => (
                      <li key={c}>
                        <CircleCheck size={15} /> {c}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : (
              <p className="pmis-note" data-reveal="up">
                <Landmark size={16} /> Shared by Career Lab Consulting for awareness. PMIS is run by the
                Government of India - official details and applications are only on the PMIS portal.
              </p>
            )}

            <div className="pmis-about">
              {PMIS_ABOUT.map((a, i) => (
                <article key={a.title} className="ab-card pmis-abt" data-reveal="up" style={{ "--d": `${i * 90}ms` }}>
                  <a.icon size={22} />
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                </article>
              ))}
            </div>

            <div className="pmis-benefits">
              {PMIS_BENEFITS.map((b, i) => (
                <article
                  key={b.title}
                  className="ab-card ab-spotlight pmis-benefit"
                  data-reveal="zoom"
                  style={{ "--d": `${i * 90}ms` }}
                  onMouseMove={onSpot}
                >
                  <span className="ab-icon">
                    <b.icon size={21} />
                  </span>
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </article>
              ))}
            </div>

            <div className="pmis-cols">
              <div className="ab-card pmis-panel" data-reveal="left">
                <h3>
                  <UserCheck size={20} /> Who can apply
                </h3>
                <ul className="pmis-list">
                  {PMIS_ELIGIBILITY.map((t) => (
                    <li key={t}>
                      <CircleCheck size={16} /> {t}
                    </li>
                  ))}
                </ul>
                <p className="pmis-fine">
                  Age limit, stipend and duration are set by the Ministry and may be revised - check the
                  official portal for the latest rules.
                </p>
              </div>

              <div className="ab-card pmis-panel" data-reveal="right">
                <h3>
                  <ClipboardCheck size={20} /> How to apply
                </h3>
                <ol className="pmis-steps">
                  {PMIS_STEPS.map((s, i) => (
                    <li key={s.title}>
                      <span className="pmis-no">{i + 1}</span>
                      <div>
                        <b>{s.title}</b>
                        <p>{s.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="pmis-cols">
              <div className="ab-card pmis-panel" data-reveal="left">
                <h3>
                  <BriefcaseBusiness size={20} /> Internship opportunities
                </h3>
                <p className="pmis-lead">
                  Partner companies post internships across many sectors. Roles, locations and openings vary,
                  so browse the live postings on the official portal.
                </p>
                <div className="pmis-chips">
                  {PMIS_SECTORS.map((c) => (
                    <span key={c.label} className="pmis-chip">
                      <c.icon size={15} /> {c.label}
                    </span>
                  ))}
                </div>
              </div>
              <div className="ab-card pmis-panel" data-reveal="right">
                <h3>
                  <TrendingUp size={20} /> Career development
                </h3>
                <ol className="pmis-path">
                  {PMIS_CAREER.map((c) => (
                    <li key={c.title}>
                      <span className="pmis-path-ic"><c.icon size={16} /></span>
                      <div>
                        <b>{c.title}</b>
                        <p>{c.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="pmis-youth-head" data-reveal="up">
              <h3>Youth empowerment &amp; skill development</h3>
            </div>
            <div className="pmis-benefits pmis-youth">
              {PMIS_YOUTH.map((b, i) => (
                <article key={b.title} className="ab-card ab-spotlight pmis-benefit" data-reveal="zoom" style={{ "--d": `${i * 90}ms` }} onMouseMove={onSpot}>
                  <span className="ab-icon"><b.icon size={21} /></span>
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </article>
              ))}
            </div>

            {!(PMIS.partnerConfirmed && PMIS.partnerStatement) && (
              <div className="ab-card pmis-support" data-reveal="up">
                <h3>
                  <Handshake size={20} /> How Career Lab Consulting supports aspirants
                </h3>
                <ul className="pmis-list">
                  {PMIS_SUPPORT.map((t) => (
                    <li key={t}>
                      <CircleCheck size={16} /> {t}
                    </li>
                  ))}
                </ul>
                <p className="pmis-fine">
                  These are Career Lab Consulting&apos;s own services to help you prepare. They are separate from
                  the official scheme, and applications are made only on the PMIS portal.
                </p>
              </div>
            )}

            <div className="pmis-guides" data-reveal="up">
              <h3>Scheme guidelines</h3>
              <div>
                <a href={PMIS.userManualUrl} target="_blank" rel="noreferrer">
                  <Download size={15} /> Official user manual (PDF)
                </a>
                <a href={PMIS.partnerCompaniesUrl} target="_blank" rel="noreferrer">
                  <Download size={15} /> Partner companies list (PDF)
                </a>
                <a href={PMIS.portalUrl} target="_blank" rel="noreferrer">
                  <ExternalLink size={15} /> Official PMIS portal
                </a>
              </div>
            </div>

            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: PMIS_FAQS.map((f) => ({
                    "@type": "Question",
                    name: f.q,
                    acceptedAnswer: { "@type": "Answer", text: f.a },
                  })),
                }),
              }}
            />
            <div className="pmis-faq" data-reveal="up">
              <h3>PMIS FAQs</h3>
              {PMIS_FAQS.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>

            <div className="pmis-cta" data-reveal="up">
              <a className="btn" href={PMIS.portalUrl} target="_blank" rel="noreferrer">
                Apply on the official PMIS portal <ExternalLink size={16} />
              </a>
              <Link className="btn ghost" to="/contact">
                Talk to our career experts <ArrowRight size={16} />
              </Link>
              <span className="pmis-help">
                <Phone size={15} /> PMIS helpline: {PMIS.helpline}
              </span>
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
