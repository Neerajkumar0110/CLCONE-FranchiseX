import { Link } from "react-router-dom";
import { ShieldCheck, Store, ArrowRight, Phone, Mail } from "lucide-react";
import { SITE } from "../../config/site";

// "Ready to grow with Career Lab Consulting?" box used at the end of About / Services.
export default function PartnerCta({
  eyebrow = "PARTNER WITH US",
  lead = "Ready to grow with",
  highlight = "Career Lab Consulting?",
  text = "Whether you want to start a franchise or list your own business, our team will guide you through every step.",
  primaryTo = "/list-your-business",
  primaryLabel = "List Your Business",
  secondaryTo = "/contact",
  secondaryLabel = "Talk to our team",
} = {}) {
  return (
    <section className="ab-sec ab-last">
      <div className="ab-wrap">
        <div className="ab-cta" data-reveal="zoom">
          <span className="ab-cta-orb o1" aria-hidden="true" />
          <span className="ab-cta-orb o2" aria-hidden="true" />
          <div className="ab-cta-copy">
            <div className="ab-eyebrow">
              <ShieldCheck size={15} /> {eyebrow}
            </div>
            <h2 className="ab-h2">
              {lead} <span className="ab-cta-hl">{highlight}</span>
            </h2>
            <p className="ab-p">{text}</p>
            <div className="ab-cta-actions">
              <Link className="ab-btn" to={primaryTo}>
                <Store size={17} /> {primaryLabel} <ArrowRight size={17} className="ab-arrow" />
              </Link>
              <Link className="ab-btn ghost" to={secondaryTo}>
                {secondaryLabel}
              </Link>
            </div>
          </div>
          <div className="ab-cta-side">
            <a className="ab-reach" href={SITE.phoneHref}>
              <span className="ab-reach-ic"><Phone size={20} /></span>
              <span>
                <small>Call us</small>
                <strong>{SITE.phone}</strong>
              </span>
              <ArrowRight size={18} className="ab-reach-go" />
            </a>
            <a className="ab-reach" href={`mailto:${SITE.email}`}>
              <span className="ab-reach-ic"><Mail size={20} /></span>
              <span>
                <small>Email us</small>
                <strong>{SITE.email}</strong>
              </span>
              <ArrowRight size={18} className="ab-reach-go" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
