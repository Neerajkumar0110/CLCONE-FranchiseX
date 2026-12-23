import { useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { filterFranchises } from "../hooks/useFranchiseFilter";
import { VerticalCard } from "./Home";
import { useReveal } from "../components/motion/motion";
import "../styles/about.css";
import "../styles/services.css";
import "../styles/home.css";
import franchiseBanner from "../assets/franchise-banner-illustration.svg";

/**
 * Franchise listings (also the destination of search). No forms here:
 * applications are made from the "List Your Business" page.
 */
export default function FranchisePage({ results }) {
  const [params] = useSearchParams();
  const urlSearch = params.get("search");
  const list = urlSearch ? filterFranchises(urlSearch) : results;
  const cardsRef = useRef(null);
  useReveal(cardsRef);

  return (
    <div className="inner-page">
      <div className="inner-page-intro inner-page-intro-with-art franchise-page-banner">
        <div className="inner-page-intro-copy">
          <span>BUILD WITH US</span>
          <h1>Premium Franchise Opportunities</h1>
          <p>
            Career Lab Consulting's own services, platforms and opportunities.
          </p>
        </div>
        <div className="inner-page-intro-art">
          <img
            src={franchiseBanner}
            alt="Illustration of a growing franchise storefront"
          />
        </div>
      </div>

      {/* Same cards as "Premium Franchise Opportunities" on the home page */}
      <div className="ab hm" ref={cardsRef}>
        <section className="ab-sec" id="franchise">
          <div className="ab-wrap">
            <div className="ab-head" data-reveal="up">
              <div className="ab-eyebrow">PREMIUM PARTNERS</div>
              <h2 className="ab-h2">Premium Franchise Opportunities</h2>
              <p className="ab-p hm-sub">Career Lab Consulting's own services, platforms and opportunities.</p>
            </div>
            <div className="hm-verts">
              {list.map((v, i) => (
                <VerticalCard key={v.id} v={v} i={i} />
              ))}
            </div>
            {list.length === 0 && (
              <p className="hm-none">No business verticals match your search. Try another keyword.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
