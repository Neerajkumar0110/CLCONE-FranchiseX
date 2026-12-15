import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import Stepper from "./Stepper";
import StepContact from "./StepContact";
import StepPreferences from "./StepPreferences";
import {
  errorText,
  useSubmitInvestorFormMutation,
} from "../../store/api/franchisexApi";

const STEP_ONE_FIELDS = [
  "firstName",
  "lastName",
  "email",
  "mobile",
  "whatsapp",
  "address",
  "city",
  "state",
  "country",
  "pin",
];

const INITIAL = {
  applicantType: "single", // "single" = Individual (this form); the Entity form is ListYourBrand
  firstName: "",
  lastName: "",
  email: "",
  mobile: "",
  whatsapp: "",
  address: "",
  city: "",
  state: "",
  country: "India",
  pin: "",
  qualification: "",
  occupation: "",
  age: "",
  ownedBusiness: false,
  businessIndustry: "",
  businessExperienceYears: "",
  franchiseExperience: false,
  franchiseIndustry: "",
  hasJob: false,
  majorJobIndustry: "",
  jobExperienceYears: "",
  otherJobIndustries: "",
  investment: "",
  franchiseType: "",
  preferredState: "",
  preferredCity: "",
  timeline: "",
  funding: "",
  sectors: [],
  notes: "",
  consent: false,
};

/**
 * Two-step franchise investor form for an individual applicant.
 * Shown by default on the Franchise page (Individual is pre-selected).
 */
export default function IndividualFranchiseForm() {
  const rootRef = useRef(null);
  const [step, setStep] = useState(1);
  const [data, setData] = useState(INITIAL);
  const [done, setDone] = useState(false);
  const [submitInvestorForm] = useSubmitInvestorFormMutation();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const onChange = (key, value) => setData((d) => ({ ...d, [key]: value }));

  // Bring the top of the form back into view (the form sits mid-page).
  const scrollToForm = () =>
    rootRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const go = (n) => {
    setStep(n);
    scrollToForm();
  };

  const submit = async () => {
    if (submitting) return;
    setSubmitting(true);
    setError("");
    try {
      await submitInvestorForm(data).unwrap(); // POST /forms/investor
      setDone(true);
      scrollToForm();
    } catch (err) {
      setError(errorText(err));
      // If the server rejected a field from the first step, take the user back to it.
      if (
        err.errors &&
        Object.keys(err.errors).some((k) => STEP_ONE_FIELDS.includes(k))
      ) {
        go(1);
      } else {
        scrollToForm();
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className="fcard done-box" ref={rootRef}>
        <div className="ic">
          <CheckCircle2 size={32} />
        </div>
        <h2>Thank you, {data.firstName}!</h2>
        <p className="sub">
          Your investor profile has been received. Our team will contact you
          shortly with matching franchise opportunities.
        </p>
        <Link className="btn" to="/">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="applicant-form-reveal" ref={rootRef}>
      <Stepper current={step} />
      {error && (
        <p className="form-api-error" role="alert">
          {error}
        </p>
      )}
      <div className="fcard">
        {step === 1 ? (
          <StepContact data={data} onChange={onChange} onNext={() => go(2)} />
        ) : (
          <StepPreferences
            data={data}
            onChange={onChange}
            onBack={() => go(1)}
            onSubmit={submit}
            submitting={submitting}
          />
        )}
      </div>
    </div>
  );
}
