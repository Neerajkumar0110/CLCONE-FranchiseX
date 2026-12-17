import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import ApplicantTypeSelect from "../components/forms/ApplicantTypeSelect";
import IndividualFranchiseForm from "../components/forms/IndividualFranchiseForm";
import ListYourBrand from "./ListYourBrand";
import franchiseBanner from "../assets/franchise-banner-illustration.svg";

/**
 * "List Your Business" page (opened from the header button).
 * The applicant question comes first. Individual is selected by default and
 * shows the individual form; choosing Entity swaps in the entity (brand) form.
 */
export default function ListYourBusiness() {
  const [params] = useSearchParams();
  // /list-your-business?type=entity opens the Entity form directly.
  const [applicantType, setApplicantType] = useState(
    params.get("type") === "entity" ? "entity" : "single",
  );

  return (
    <div className="inner-page">
      <div className="inner-page-intro inner-page-intro-with-art franchise-page-banner">
        <div className="inner-page-intro-copy">
          <span>LIST YOUR BUSINESS</span>
          <h1>Let's get your business listed</h1>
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

      <section className="franchise-apply" aria-label="Business application">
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
    </div>
  );
}
