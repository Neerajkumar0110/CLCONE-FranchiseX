import {
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Handshake,
  Layers3,
  Sparkles,
} from "lucide-react";

const visuals = {
  ai: { Icon: BrainCircuit, label: "AI-powered innovation", accent: "ai" },
  saas: { Icon: Layers3, label: "Digital products", accent: "saas" },
  internship: {
    Icon: GraduationCap,
    label: "Launch your career",
    accent: "internship",
  },
  freelance: { Icon: Code2, label: "Work independently", accent: "freelance" },
  hiring: {
    Icon: BriefcaseBusiness,
    label: "Talent meets opportunity",
    accent: "hiring",
  },
  partner: {
    Icon: Handshake,
    label: "Grow with our network",
    accent: "partner",
  },
};

export default function FranchiseCard({ franchise }) {
  const { name, description, category, url, visual = "ai" } = franchise;
  const { Icon, label, accent } = visuals[visual] || visuals.ai;

  return (
    <a
      className={`card franchise-card vertical-card vertical-card--${accent}`}
      href={url}
      aria-label={`Explore ${name}`}
      target="_blank"
      rel="noreferrer"
    >
      <div className="vertical-card-copy">
        <span className="vertical-card-category">{category}</span>
        <h3>{name}</h3>
        <p>{description}</p>
        <span className="vertical-card-link">
          Explore vertical <ArrowUpRight size={16} />
        </span>
      </div>

      <div className="vertical-card-art" aria-hidden="true">
        <span className="vertical-art-orbit vertical-art-orbit--one" />
        <span className="vertical-art-orbit vertical-art-orbit--two" />
        <span className="vertical-art-glow" />
        <span className="vertical-art-spark vertical-art-spark--one">
          <Sparkles size={18} />
        </span>
        <span className="vertical-art-spark vertical-art-spark--two">
          <Sparkles size={12} />
        </span>
        <span className="vertical-art-icon">
          <Icon size={68} strokeWidth={1.35} />
        </span>
        <span className="vertical-art-label">{label}</span>
      </div>
      <span className="vertical-card-corner" aria-hidden="true">
        <ArrowUpRight size={17} />
      </span>
    </a>
  );
}
