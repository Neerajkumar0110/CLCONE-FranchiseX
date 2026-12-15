import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
export default function ListBrand() {
  return (
    <section id="list">
      <div className="wrap" style={{ textAlign: "center" }}>
        <SectionHeading
          eyebrow="FOR FRANCHISORS"
          title="Ready to Expand Your Franchise Network?"
          subtitle="List your brand and connect with thousands of serious franchise seekers across India every month."
        />
        <Link className="btn" to="/list-your-brand">
          List Your Business Free <ArrowRight size={16} />
        </Link>{" "}
        <Link className="btn ghost" to="/contact">
          Contact Us
        </Link>
      </div>
    </section>
  );
}
