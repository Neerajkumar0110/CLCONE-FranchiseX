import SectionHeading from "../common/SectionHeading";
import FeatureCard from "../common/FeatureCard";
import { WHY_CHOOSE } from "../../data/services";
export default function WhyChoose() {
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
      </div>
    </section>
  );
}
