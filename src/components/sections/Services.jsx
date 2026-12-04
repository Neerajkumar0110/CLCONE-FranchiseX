import SectionHeading from "../common/SectionHeading";
import FeatureCard from "../common/FeatureCard";
import { SERVICES } from "../../data/services";
export default function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <SectionHeading
          eyebrow="OUR SERVICES"
          title="Explore Our Services & Products"
          subtitle="Comprehensive solutions to build your career and grow your business."
        />
        <div className="grid g5">
          {SERVICES.map((s) => (
            <FeatureCard key={s.title} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
