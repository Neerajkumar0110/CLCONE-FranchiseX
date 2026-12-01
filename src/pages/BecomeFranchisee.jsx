import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import Stepper from "../components/forms/Stepper";
import StepContact from "../components/forms/StepContact";
import StepPreferences from "../components/forms/StepPreferences";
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

  const onChange = (key, value) => setData((d) => ({ ...d, [key]: value }));
  const go = (n) => {
    setStep(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submit = async () => {
    // TODO: POST to your backend, e.g.
    // await fetch('/api/investors', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    console.log("Investor profile", data);
    setDone(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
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
                />
              )}
            </div>
          </>
        )}
      </div>
    </>
  );
}
