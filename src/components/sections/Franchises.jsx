import SectionHeading from "../common/SectionHeading";
import FranchiseCard from "../common/FranchiseCard";

export default function Franchises({ results = [] }) {
  return (
    <section id="franchise" className="business-verticals-section">
      <div className="wrap">
        <SectionHeading
          eyebrow="PREMIUM PARTNERS"
          title="Premium Franchise Opportunities"
          subtitle="Career Lab Consulting's own services, platforms and opportunities."
        />
        <div className="grid verticals-grid">
          {results.map((vertical) => (
            <FranchiseCard key={vertical.id} franchise={vertical} />
          ))}
        </div>
        {results.length === 0 && (
          <p className="none" style={{ display: "block" }}>
            No business verticals match your search. Try another keyword.
          </p>
        )}
      </div>
    </section>
  );
}
