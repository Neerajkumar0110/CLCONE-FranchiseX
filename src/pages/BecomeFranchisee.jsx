import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import Stepper from "../components/forms/Stepper";
import StepContact from "../components/forms/StepContact";
import StepPreferences from "../components/forms/StepPreferences";
import ApplicantTypeSelect from "../components/forms/ApplicantTypeSelect";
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
const SWITCH_DELAY_MS = 450;

const INITIAL = {
  applicantType: "", // required: "single" | "entity"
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
  const location = useLocation();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  // "Applying as an individual? Switch back" on List Your Business pre-selects Single.
  const [data, setData] = useState(() => ({
    ...INITIAL,
    applicantType: location.state?.applicantType === "single" ? "single" : "",
  }));
  const [switching, setSwitching] = useState(false);
  const switchTimer = useRef(null);
  const [done, setDone] = useState(false);
  const [submitInvestorForm] = useSubmitInvestorFormMutation();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const onChange = (key, value) => setData((d) => ({ ...d, [key]: value }));

  useEffect(() => () => window.clearTimeout(switchTimer.current), []);

  const selectApplicantType = (type) => {
    onChange("applicantType", type);
    if (type !== "entity") return;
    // Entity -> fade this form out, then open List Your Business.
    setSwitching(true);
    switchTimer.current = window.setTimeout(() => {
      navigate("/list-your-brand", { state: { fromFranchisee: true } });
    }, SWITCH_DELAY_MS);
  };
  const go = (n) => {
    setStep(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submit = async () => {
    if (submitting || data.applicantType !== "single") return;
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

      <div className={`formwrap${switching ? " is-switching" : ""}`}>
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
            <ApplicantTypeSelect
              value={data.applicantType}
              onSelect={selectApplicantType}
              switching={switching}
            />
            {data.applicantType === "single" && (
              <div className="applicant-form-reveal">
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
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
