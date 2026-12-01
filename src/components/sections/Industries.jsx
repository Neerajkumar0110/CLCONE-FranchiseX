import { useState } from "react";
import { ArrowRight, Layers3 } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import DetailModal from "../common/DetailModal";
import { INDUSTRIES } from "../../data/industries";
export default function Industries({ onSelect }) {
  const [selected, setSelected] = useState(null);

  return (
    <section className="alt" id="industries">
      <div className="wrap">
        <SectionHeading
          title="Browse by Industry"
          subtitle="Explore our AI, technology and talent service categories."
        />
        <div className="grid g4">
          {INDUSTRIES.map((industry) => (
            <article
              key={industry.key}
              className="ind industry-card"
              role="group"
              tabIndex={0}
              onClick={() => setSelected(industry)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setSelected(industry);
                }
              }}
              aria-label={`View ${industry.name} industry details`}
            >
              <span className="industry-icon">
                <Layers3 size={22} />
              </span>
              <span className="industry-name">{industry.name}</span>
              <b>{industry.count}</b>
              <button
                className="view-details"
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  setSelected(industry);
                }}
              >
                View Details <ArrowRight size={15} />
              </button>
            </article>
          ))}
          <button
            className="ind view-all-ind"
            type="button"
            onClick={() => {
              onSelect("");
              document
                .getElementById("franchise")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            View all opportunities <ArrowRight size={17} />
          </button>
        </div>
      </div>
      <DetailModal
        item={
          selected
            ? {
                icon: <Layers3 size={30} />,
                title: selected.name,
                category: "Industry category",
                description: `Explore ${selected.count} listed opportunities in ${selected.name}. Browse relevant services and franchise opportunities from Career Lab Consulting.`,
              }
            : null
        }
        onClose={() => setSelected(null)}
        actionLabel="View Opportunities"
        actionTo="/#franchise"
      />
    </section>
  );
}
