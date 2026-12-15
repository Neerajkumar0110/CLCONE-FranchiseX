import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { filterFranchises } from "../hooks/useFranchiseFilter";
import Franchises from "../components/sections/Franchises";
import ApplicantTypeSelect from "../components/forms/ApplicantTypeSelect";
import IndividualFranchiseForm from "../components/forms/IndividualFranchiseForm";
import ListYourBrand from "./ListYourBrand";
import franchiseBanner from "../assets/franchise-banner-illustration.svg";

/**
 * Franchise page.
 * The applicant question is asked straight away (no "Become a Franchisee"
 * button): Individual is selected by default and shows the individual form;
 * choosing Entity swaps in the entity (brand) form. The franchise listings
 * follow below the form.
 */
export default function FranchisePage({ results }) {
  const [params] = useSearchParams();
  const urlSearch = params.get("search");
  const list = urlSearch ? filterFranchises(urlSearch) : results;
  // Individual by default; /franchise?type=entity opens the Entity form directly.
  const [applicantType, setApplicantType] = useState(
    params.get("type") === "entity" ? "entity" : "single",
  );

  return (
    <div className="inner-page">
      <div className="inner-page-intro inner-page-intro-with-art franchise-page-banner">
        <div className="inner-page-intro-copy">
          <span>BUILD WITH US</span>
          <h1>Premium Franchise Opportunities</h1>
          <p>
            Tell us how you would like to apply and take the next step with
            Career Lab Consulting.
          </p>
        </div>
        <div className="inner-page-intro-art">
          <img
            src={franchiseBanner}
            alt="Illustration of a growing franchise storefront"
          />
        </div>
      </div>

      <section className="franchise-apply" aria-label="Franchise application">
        <div className="formwrap franchise-apply-wrap">
          <ApplicantTypeSelect
            value={applicantType}
            onSelect={setApplicantType}
          />
        </div>

        {applicantType === "entity" ? (
          <div className="franchise-apply-entity" key="entity">
            <ListYourBrand embedded />
          </div>
        ) : (
          <div className="formwrap franchise-apply-wrap" key="single">
            <IndividualFranchiseForm />
          </div>
        )}
      </section>

      <Franchises results={list} />
    </div>
  );
}
