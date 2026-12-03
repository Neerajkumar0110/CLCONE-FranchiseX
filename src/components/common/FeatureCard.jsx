import { useState } from "react";
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  TrendingUp,
  GraduationCap,
  Handshake,
  ShieldCheck,
  Users,
  Wallet,
  Link as LinkIcon,
  Compass,
  Store,
} from "lucide-react";
import DetailModal from "./DetailModal";
const ICONS = {
  "graduation-cap": GraduationCap,
  chart: TrendingUp,
  users: Users,
  store: Store,
  handshake: Handshake,
  "shield-check": ShieldCheck,
  wallet: Wallet,
  link: LinkIcon,
  compass: Compass,
  award: Award,
  briefcase: BriefcaseBusiness,
};

export default function FeatureCard({
  icon = "award",
  title,
  text,
  details,
  category,
  href,
}) {
  const [open, setOpen] = useState(false);
  const Icon = ICONS[icon] || Award;
  const item = {
    icon: <Icon size={30} strokeWidth={1.8} />,
    title,
    description: details || text,
    category,
  };

  if (href) {
    return (
      <a
        className="card feature-card feature-card-link"
        href={href}
        aria-label={`${title} — explore on Career Lab Consulting`}
      >
        <div className="ic">
          <Icon size={31} strokeWidth={1.8} />
        </div>
        <h3>{title}</h3>
        <p>{text}</p>
        <span className="view-details">
          View Details <ArrowRight size={16} />
        </span>
      </a>
    );
  }

  return (
    <>
      <article
        className="card feature-card"
        role="group"
        tabIndex={0}
        aria-label={`View details for ${title}`}
        onClick={() => setOpen(true)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setOpen(true);
          }
        }}
      >
        <div className="ic">
          <Icon size={31} strokeWidth={1.8} />
        </div>
        <h3>{title}</h3>
        <p>{text}</p>
        <button
          className="view-details"
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            setOpen(true);
          }}
        >
          View Details <ArrowRight size={16} />
        </button>
      </article>
      <DetailModal item={open ? item : null} onClose={() => setOpen(false)} />
    </>
  );
}
