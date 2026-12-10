import { Link, useSearchParams } from "react-router-dom";
import { filterFranchises } from "../hooks/useFranchiseFilter";
import Franchises from "../components/sections/Franchises";
import franchiseBanner from "../assets/franchise-banner-illustration.svg";
export default function FranchisePage({ results }) {
  const [params] = useSearchParams();
  const urlSearch = params.get("search");
  const list = urlSearch ? filterFranchises(urlSearch) : results;
  return (
    <div className="inner-page">
      <div className="inner-page-intro inner-page-intro-with-art franchise-page-banner">
        <div className="inner-page-intro-copy">
          <span>BUILD WITH US</span>
          <h1>Find your franchise opportunity</h1>
          <p>
            Explore business opportunities and take the next step with Career
            Lab Consulting.
          </p>
          <Link className="btn" to="/become-a-franchisee">
            Become a Franchisee
          </Link>
        </div>
        <div className="inner-page-intro-art">
          <img
            src={franchiseBanner}
            alt="Illustration of a growing franchise storefront"
          />
        </div>
      </div>
      <Franchises results={list} />
    </div>
  );
}
