import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Bot,
  BrainCircuit,
  Workflow,
  ShieldCheck,
  Layers3,
  Code2,
  GraduationCap,
  BriefcaseBusiness,
  Globe2,
  BookOpen,
  Building2,
} from "lucide-react";
import SiteSearch from "../common/SiteSearch";
const heroBubbles = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  left: (index * 29 + 5) % 100,
  size: 7 + ((index * 11) % 22),
  duration: 13 + ((index * 5) % 10),
  delay: -((index * 7) % 22),
  drift: ((index * 19) % 100) - 50,
  opacity: 0.18 + ((index * 3) % 18) / 100,
}));

const slides = [
  {
    eyebrow: "TRUSTED BY 15K+ LEARNERS & PARTNERS",
    title: (
      <>
        Find Your Perfect <em>Franchise Opportunity</em>
      </>
    ),
    description:
      "Explore career solutions, professional services, and business opportunities with Career Lab Consulting.",
    primary: "Explore Franchise Opportunities",
    primaryHref: "https://www.careerlabconsulting.com/franchise",
    secondary: "Explore Our Services",
    secondaryHref: "https://www.careerlabconsulting.com/services",
    metric: [],
    icon: Building2,
    visual: "franchise",
    centered: true,
  },
  {
    eyebrow: "THE FUTURE OF WORK IS AUTONOMOUS",
    title: (
      <>
        Command Your <em>AI Empire</em>
      </>
    ),
    description:
      "Deploy custom AI workforces that execute tasks autonomously. Transform the way your business operates, serves customers, and scales.",
    primary: "Explore AI Solutions",
    primaryHref: "https://www.careerlabconsulting.com/product",
    secondary: "Talk to Our Team",
    secondaryHref: "https://www.careerlabconsulting.com/contact",
    metric: [
      { value: "24/7", label: "Autonomous operations" },
      { value: "AI-first", label: "Business infrastructure" },
      { value: "Built to scale", label: "Enterprise-ready systems" },
    ],
    icon: Bot,
    visual: "workforce",
  },
  {
    eyebrow: "ONE CONNECTED AUTONOMOUS ECOSYSTEM",
    title: (
      <>
        Power Your Business <em>With AI Products</em>
      </>
    ),
    description:
      "Bring communication, growth, learning, finance, HR, and customer support together with Career Lab Consulting’s connected AI product ecosystem.",
    primary: "Explore Our Products",
    primaryHref: "https://www.careerlabconsulting.com/product",
    secondary: "Book a Consultation",
    secondaryHref: "https://www.careerlabconsulting.com/contact",
    metric: [
      { value: "MANEE", label: "Omnichannel communication" },
      { value: "CRM-X", label: "Growth engine" },
      { value: "HR-X", label: "Recruitment intelligence" },
    ],
    icon: Layers3,
    visual: "products",
  },
  {
    eyebrow: "FROM STRATEGY TO PRODUCTION",
    title: (
      <>
        Build Smarter Systems <em>With Enterprise AI</em>
      </>
    ),
    description:
      "Engineer intelligent applications, Agentic AI systems, RAG solutions, LLM integrations, and secure digital platforms tailored to your business.",
    primary: "Discover Our Capabilities",
    primaryHref: "https://www.careerlabconsulting.com/#services",
    secondary: "Discuss Your Project",
    secondaryHref: "https://www.careerlabconsulting.com/contact",
    metric: [
      { value: "AI & Agentic", label: "Systems engineering" },
      { value: "RAG & LLM", label: "Intelligent applications" },
      { value: "Security", label: "Quality & compliance" },
    ],
    icon: BrainCircuit,
    visual: "engineering",
  },
  {
    eyebrow: "TALENT AND TECHNOLOGY, CONNECTED",
    title: (
      <>
        Turn Your Ideas Into <em>Digital Growth</em>
      </>
    ),
    description:
      "Connect with skilled digital talent, build AI-powered products, and accelerate projects through Career Lab Consulting’s talent and creator-focused platforms.",
    primary: "Explore Talent Network",
    primaryHref: "https://www.careerlabconsulting.com/freelancer-platform",
    secondary: "Launch Your Project",
    secondaryHref: "https://www.careerlabconsulting.com/individual-projects",
    metric: [
      { value: "Vetted talent", label: "Specialist expertise" },
      { value: "AI matching", label: "Smarter collaboration" },
      { value: "Build & launch", label: "From idea to product" },
    ],
    icon: Workflow,
    visual: "talent",
  },
];

function SlideVisual({ type, Icon }) {
  const tiles =
    type === "products"
      ? [
          ["MANEE", "AI Communication"],
          ["CRM-X", "Growth Engine"],
          ["LMS-X", "Learning AI"],
          ["EduX", "Institution OS"],
          ["TwinX", "Executive Twin"],
          ["HR-X", "Recruitment AI"],
        ]
      : type === "engineering"
        ? [
            ["AGENTIC AI", "Autonomous workflows"],
            ["RAG", "Private knowledge"],
            ["LLM", "Model integration"],
            ["SECURITY", "Trusted systems"],
          ]
        : type === "talent"
          ? [
              ["ENGINEERING", "Build the product"],
              ["AI MATCHING", "Find the right talent"],
              ["CREATOR OS", "Grow your ideas"],
              ["DELIVERY", "Move to launch"],
            ]
          : [
              ["AI AGENTS", "Execute workflows"],
              ["INTELLIGENCE", "Make decisions"],
              ["INTEGRATION", "Connect systems"],
              ["AUTOMATION", "Scale operations"],
            ];

  // Soft 3D tilt that follows the pointer (desktop only, skipped for touch and
  // for visitors who prefer reduced motion). Sets CSS variables directly so the
  // slide does not re-render on every mouse move.
  const gridRef = useRef(null);
  const frameRef = useRef(0);
  const canTilt = () =>
    typeof window !== "undefined" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const handlePointerMove = (event) => {
    if (event.pointerType === "touch" || !canTilt()) return;
    const grid = gridRef.current;
    if (!grid) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      grid.style.setProperty("--tilt-x", `${(-y * 7).toFixed(2)}deg`);
      grid.style.setProperty("--tilt-y", `${(x * 9).toFixed(2)}deg`);
    });
  };

  const resetTilt = () => {
    cancelAnimationFrame(frameRef.current);
    const grid = gridRef.current;
    if (!grid) return;
    grid.style.setProperty("--tilt-x", "0deg");
    grid.style.setProperty("--tilt-y", "0deg");
  };

  useEffect(() => () => cancelAnimationFrame(frameRef.current), []);

  return (
    <div
      className={`hero-visual hero-visual-${type}`}
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <div className="hero-visual-orbit orbit-one" />
      <div className="hero-visual-orbit orbit-two" />
      <div className="hero-visual-core">
        <span className="hero-core-ripple" />
        <span className="hero-core-ripple hero-core-ripple-delay" />
        <Icon size={34} strokeWidth={1.6} />
      </div>
      <div className="hero-visual-grid" ref={gridRef}>
        {tiles.map(([name, detail], index) => (
          <div
            className="hero-visual-tile"
            key={name}
            style={{ "--tile-index": index }}
          >
            <span className="hero-visual-dot" />
            <strong>{name}</strong>
            <small>{detail}</small>
          </div>
        ))}
      </div>
      <div className="hero-visual-caption">
        <ShieldCheck size={14} /> INTELLIGENCE IN MOTION
      </div>
    </div>
  );
}

export default function Hero() {
  const [active, setActive] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const heroRef = useRef(null);
  const goTo = useCallback(
    (index) => setActive((index + slides.length) % slides.length),
    [],
  );

  useEffect(() => {
    // Pause auto-slide while the visitor has entered a search query.
    if (searchQuery.trim()) return undefined;
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % slides.length),
      15000,
    );
    return () => window.clearInterval(timer);
  }, [searchQuery]);

  useEffect(() => {
    // Expose the sticky header height so the first slide can be sized to
    // exactly fill the visible screen below it (content + dots + arrow).
    const stack = document.querySelector(".site-header-stack");
    const hero = heroRef.current;
    if (!stack || !hero) return undefined;
    const sync = () =>
      hero.style.setProperty("--hero-offset", `${stack.offsetHeight}px`);
    sync();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", sync);
      return () => window.removeEventListener("resize", sync);
    }
    const observer = new ResizeObserver(sync);
    observer.observe(stack);
    return () => observer.disconnect();
  }, []);

  const slide = slides[active];
  const SlideIcon = slide.icon;

  return (
    <section
      ref={heroRef}
      className="hero hero-showcase"
      data-slide={active}
      aria-label="Career Lab Consulting highlights"
    >
      <div className="hero-showcase-bubbles" aria-hidden="true">
        {heroBubbles.map((bubble) => (
          <span
            key={bubble.id}
            style={{
              "--hero-bubble-left": `${bubble.left}%`,
              "--hero-bubble-size": `${bubble.size}px`,
              "--hero-bubble-duration": `${bubble.duration}s`,
              "--hero-bubble-delay": `${bubble.delay}s`,
              "--hero-bubble-drift": `${bubble.drift}px`,
              "--hero-bubble-opacity": bubble.opacity,
            }}
          />
        ))}
      </div>
      <div className="hero-space-stars" aria-hidden="true" />
      <div className="hero-space-nebula" aria-hidden="true" />
      <div className="hero-showcase-glow" />
      <div className={`hero-showcase-inner${slide.centered ? " is-franchise-slide" : ""}`}>
        {slide.centered ? (
          <div className="hero-franchise-card" key={active}>
            <div className="hero-franchise-trust">
              <ShieldCheck size={19} />
              {slide.eyebrow}
            </div>
            <h1>{slide.title}</h1>
            <p>{slide.description}</p>
            <SiteSearch
              variant="hero"
              value={searchQuery}
              onValueChange={setSearchQuery}
              ariaLabel="Search franchise, products or services"
              placeholder="Search franchise, products or services..."
            />
            <div className="hero-franchise-links">
              <a href="https://www.careerlabconsulting.com/hirex">
                <GraduationCap />
                Career Guidance
              </a>
              <a href="https://www.careerlabconsulting.com/internship">
                <BookOpen />
                Training Programs
              </a>
              <a href="https://www.careerlabconsulting.com/contact">
                <Building2 />
                Franchise Opportunity
              </a>
              <a href="https://www.careerlabconsulting.com/product">
                <BriefcaseBusiness />
                Business Solutions
              </a>
            </div>
          </div>
        ) : (
          <>
            <div className="hero-showcase-content" key={active}>
              <div className="hero-showcase-eyebrow">
                <span className="eyebrow-pulse" />
                {slide.eyebrow}
              </div>
              <h1>{slide.title}</h1>
              <p className="hero-showcase-description">{slide.description}</p>
              <div className="hero-showcase-actions">
                <a
                  className="btn hero-primary-action"
                  href={slide.primaryHref}
                >
                  {slide.primary}
                  <ArrowRight size={17} />
                </a>
                <a
                  className="hero-secondary-action"
                  href={slide.secondaryHref}
                >
                  {slide.secondary}
                  <ArrowRight size={16} />
                </a>
              </div>
              <div className="hero-showcase-metrics">
                {slide.metric.map((item) => (
                  <div className="hero-showcase-metric" key={item.value}>
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="hero-showcase-art" key={`art-${active}`}>
              <SlideVisual type={slide.visual} Icon={SlideIcon} />
            </div>
          </>
        )}
        <div className="hero-showcase-progress">
          <div
            className="hero-showcase-pagination"
            aria-label="Choose hero slide"
          >
            {slides.map((item, index) => (
              <button
                key={item.eyebrow}
                type="button"
                aria-label={`Show slide ${index + 1}`}
                aria-current={active === index ? "true" : undefined}
                className={active === index ? "active" : ""}
                onClick={() => goTo(index)}
              />
            ))}
          </div>
        </div>
        <button
          className="hero-scroll-down"
          type="button"
          aria-label="Scroll down to explore more content"
          onClick={() => {
            const servicesSection = document.getElementById("services");
            if (servicesSection)
              servicesSection.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            else
              window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
          }}
        >
          <ChevronDown size={22} />
        </button>
      </div>
    </section>
  );
}
