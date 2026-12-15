import { useEffect, useRef, useState } from "react";
import {
  Bot,
  Gauge,
  Headset,
  Languages,
  Layers3,
  Lock,
  MessagesSquare,
  Rocket,
} from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import FeatureCard from "../common/FeatureCard";
import {
  WHY_CHOOSE,
  WHY_CHOOSE_INTRO,
  WHY_CHOOSE_STATS,
  WHY_CHOOSE_STEPS,
  WHY_CHOOSE_USPS,
} from "../../data/services";

const USP_ICONS = {
  bot: Bot,
  layers: Layers3,
  messages: MessagesSquare,
  languages: Languages,
  gauge: Gauge,
  lock: Lock,
  rocket: Rocket,
  headset: Headset,
};

// Adds `is-visible` once the block scrolls into view so the cards can animate in.
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

export default function WhyChoose() {
  const [uspRef, uspVisible] = useReveal();

  return (
    <section id="about">
      <div className="wrap">
        <SectionHeading
          title="Why Choose Career Lab Consulting?"
          subtitle="Your trusted partner for career growth and franchise discovery."
        />
        <div className="grid g4">
          {WHY_CHOOSE.map((w) => (
            <FeatureCard key={w.title} {...w} />
          ))}
        </div>

        <div
          ref={uspRef}
          className={`usp-block${uspVisible ? " is-visible" : ""}`}
        >
          <div className="usp-intro">
            <span className="eyebrow">{WHY_CHOOSE_INTRO.eyebrow}</span>
            <h3>{WHY_CHOOSE_INTRO.title}</h3>
            <p>{WHY_CHOOSE_INTRO.text}</p>
          </div>

          <div className="usp-stats" role="list">
            {WHY_CHOOSE_STATS.map((item) => (
              <div className="usp-stat" role="listitem" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>

          <div className="usp-grid">
            {WHY_CHOOSE_USPS.map((usp, index) => {
              const Icon = USP_ICONS[usp.icon] || Bot;
              return (
                <article
                  className="usp-card"
                  key={usp.title}
                  style={{ "--usp-index": index }}
                >
                  <span className="usp-icon">
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <h4>{usp.title}</h4>
                  <p>{usp.text}</p>
                </article>
              );
            })}
          </div>

          <div className="usp-process">
            <h4>How we take you from idea to launch</h4>
            <ol className="usp-steps">
              {WHY_CHOOSE_STEPS.map((step, index) => (
                <li
                  className="usp-step"
                  key={step.title}
                  style={{ "--usp-index": index }}
                >
                  <span className="usp-step-number">{index + 1}</span>
                  <strong>{step.title}</strong>
                  <small>{step.text}</small>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
