import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import Stepper from "../components/forms/Stepper";
import StepContact from "../components/forms/StepContact";
import StepPreferences from "../components/forms/StepPreferences";
import {
  errorText,
  useSubmitInvestorFormMutation,
} from "../store/api/franchisexApi";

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

export default function BecomeFranchisee() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState(INITIAL);
  const [done, setDone] = useState(false);
  const [submitInvestorForm] = useSubmitInvestorFormMutation();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const onChange = (key, value) => setData((d) => ({ ...d, [key]: value }));
  const go = (n) => {
    setStep(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submit = async () => {
    if (submitting) return;
    setSubmitting(true);
    setError("");
    try {
      await submitInvestorForm(data).unwrap(); // POST /forms/investor
      setDone(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(errorText(err));
      // If the server rejected a field from the first step, take the user back to it.
      if (
        err.errors &&
        Object.keys(err.errors).some((k) => STEP_ONE_FIELDS.includes(k))
      ) {
        go(1);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <div className="crumbs">
            <Link to="/">Home</Link> › Become a Franchisee
          </div>
          <h1>Become a Franchise Investor</h1>
          <p>
            Create your investor profile and get matched with franchise brands
            that fit your goals, budget, and preferred sector.
          </p>
        </div>
      </div>

      <div className="formwrap">
        {done ? (
          <div className="fcard done-box">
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
        ) : (
          <>
            <Stepper current={step} />
            {error && (
              <p className="form-api-error" role="alert">
                {error}
              </p>
            )}
            <div className="fcard">
              {step === 1 ? (
                <StepContact
                  data={data}
                  onChange={onChange}
                  onNext={() => go(2)}
                />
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
          </>
        )}
      </div>
    </>
  );
}
