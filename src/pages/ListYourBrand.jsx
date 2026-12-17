import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  CircleDollarSign,
  Globe2,
  MapPin,
  ShieldCheck,
  Store,
  UserRound,
  ClipboardCheck,
} from "lucide-react";
import { STATES } from "../data/formOptions";
import CountryPhoneInput from "../components/forms/CountryPhoneInput";
import { matchState, usePincodeLookup } from "../hooks/usePincodeLookup";
import {
  errorText,
  useSubmitBrandFormMutation,
} from "../store/api/franchisexApi";

// Industry and service choices aligned with Career Lab Consulting's live Services section.
const PRIMARY_INDUSTRIES = [
  "Consulting",
  "Engineering",
  "App Development",
  "Blockchain",
  "Security",
  "Operations",
  "Talent",
];

const SECONDARY_INDUSTRIES = {
  Consulting: [
    "AI & Digital Transformation Consulting",
    "AI Strategy Consulting",
  ],
  Engineering: [
    "AI & Agentic Systems Engineering",
    "RAG Engineering",
    "LangChain Development",
    "LLMOps & Monitoring",
  ],
  "App Development": ["Intelligent Application Development"],
  Blockchain: ["Blockchain & Web3 Services"],
  Security: ["Quality, Security & Compliance"],
  Operations: ["Managed AI & Tech Operations"],
  Talent: ["Talent & Dedicated Teams"],
};
const REGIONS = [
  "All India",
  "North India",
  "South India",
  "East India",
  "West India",
  "Central India",
];
const ENTITY_TYPES = ["Proprietor", "Private Limited", "Public Limited"];
const CURRENT_YEAR = new Date().getFullYear();

const INITIAL = {
  entityType: "",
  brandName: "",
  legalName: "",
  primaryIndustry: "",
  secondaryIndustry: "",
  description: "",
  businessSince: "",
  franchisingSince: "",
  companyOutlets: "",
  franchiseOutlets: "",
  regions: [],
  founder: "",
  contactName: "",
  email: "",
  mobile: "",
  officePhone: "",
  website: "",
  address: "",
  city: "",
  state: "",
  country: "India",
  pin: "",
  totalInvestment: "",
  franchiseFee: "",
  royalty: "",
  areaRequired: "",
  outletModel: "",
  expectedBreakeven: "",
  workingCapital: "",
  training: true,
  siteSelection: false,
  marketing: false,
  operations: false,
  launchSupport: false,
  otherSupport: "",
  setupTimeline: "",
  additionalInfo: "",
  consent: false,
};

function Field({
  label,
  name,
  value,
  onChange,
  required = false,
  placeholder = "",
  type = "text",
  options,
  full = false,
  hint,
  min,
  max,
  ...props
}) {
  const common = {
    id: name,
    name,
    value,
    onChange: (e) => onChange(name, e.target.value),
    required,
    placeholder,
    ...props,
  };
  return (
    <label className={`brand-field${full ? " full" : ""}`} htmlFor={name}>
      <span>
        {label}
        {required && <b> *</b>}
      </span>
      {options ? (
        <select {...common}>
          <option value="">— Select —</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : type === "textarea" ? (
        <textarea {...common} rows={4} />
      ) : (
        <input {...common} type={type} min={min} max={max} />
      )}
      {hint && <small>{hint}</small>}
    </label>
  );
}

function StepHeader({ current }) {
  const steps = [
    { title: "Company & Contact", icon: Building2 },
    { title: "Investment Details", icon: CircleDollarSign },
    { title: "Support & Setup", icon: ClipboardCheck },
  ];
  return (
    <div className="brand-steps" aria-label="Brand registration progress">
      {steps.map(({ title, icon: Icon }, index) => {
        const number = index + 1;
        const state =
          number < current ? "complete" : number === current ? "active" : "";
        return (
          <div className={`brand-step ${state}`} key={title}>
            <span className="brand-step-icon">
              {number < current ? <Check size={17} /> : <Icon size={17} />}
            </span>
            <span className="brand-step-copy">
              <b>{number}</b>
              <strong>{title}</strong>
            </span>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Entity / brand registration form.
 * - Standalone page (/list-your-brand): full page header + form.
 * - `embedded` (Franchise page, "Entity" tab): just the form, no page header.
 */
export default function ListYourBrand({ embedded = false }) {
  const rootRef = useRef(null);
  const [step, setStep] = useState(1);
  const [data, setData] = useState(INITIAL);
  const [submitted, setSubmitted] = useState(false);
  const [submitBrandForm] = useSubmitBrandFormMutation();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const update = (key, value) =>
    setData((previous) => ({ ...previous, [key]: value }));
  // PIN code first: it fills City, State and Country automatically.
  const { status: pinStatus, handlePin } = usePincodeLookup();
  const onPin = (_name, value) =>
    handlePin(value, ({ pin, city, state, country }) =>
      setData((prev) => ({
        ...prev,
        pin,
        ...(city !== undefined && { city }),
        ...(state !== undefined && { state: matchState(state, STATES) || state }),
        ...(country !== undefined && { country }),
      })),
    );
  const stateOptions =
    data.state && !STATES.includes(data.state) ? [...STATES, data.state] : STATES;
  const countryOptions =
    data.country && data.country !== "India" ? ["India", data.country] : ["India"];
  const updatePrimaryIndustry = (key, value) => {
    setData((previous) => ({
      ...previous,
      primaryIndustry: value,
      secondaryIndustry: "",
    }));
  };
  const toggleRegion = (region) =>
    update(
      "regions",
      data.regions.includes(region)
        ? data.regions.filter((item) => item !== region)
        : [...data.regions, region],
    );
  const toggleSupport = (key) => update(key, !data[key]);

  // Embedded in the Franchise page: bring the form back into view instead of
  // jumping to the top of the whole page.
  const scrollToTop = () => {
    if (embedded && rootRef.current)
      rootRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const next = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setStep((value) => Math.min(3, value + 1));
    scrollToTop();
  };
  const back = () => {
    setStep((value) => Math.max(1, value - 1));
    scrollToTop();
  };
  const submit = async (event) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity() || submitting) return;
    setSubmitting(true);
    setError("");
    try {
      await submitBrandForm(data).unwrap(); // POST /forms/brand
      setSubmitted(true);
      scrollToTop();
    } catch (err) {
      setError(errorText(err));
      // Required fields (entityType, brandName, email, mobile) are on step 1.
      if (
        err.errors &&
        ["entityType", "brandName", "email", "mobile"].some(
          (k) => err.errors[k],
        )
      ) {
        setStep(1);
      }
      scrollToTop();
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        className={`brand-page${embedded ? " brand-page-embedded" : ""}`}
        ref={rootRef}
      >
        <div className="brand-success wrap">
          <span className="brand-success-icon">
            <CheckCircle2 size={36} />
          </span>
          <p className="brand-kicker">REGISTRATION RECEIVED</p>
          <h1>Thank you, {data.brandName}.</h1>
          <p>
            Your brand registration has been submitted. The Career Lab
            Consulting team will review it and get in touch with you shortly.
          </p>
          <Link className="btn" to="/">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`brand-page${embedded ? " brand-page-embedded" : ""}`}
      ref={rootRef}
    >
      {!embedded && (
      <div className="brand-page-head">
        <div className="wrap">
          <div className="brand-title-row">
            <div>
              <p className="brand-kicker">
                <Store size={15} /> FRANCHISOR REGISTRATION
              </p>
              <h1>List Your Franchise Brand</h1>
              <p className="brand-intro">
                Introduce your business to entrepreneurs looking for their next
                opportunity. Share your brand details to begin.
              </p>
            </div>
            <div className="brand-trust">
              <ShieldCheck size={20} />
              <span>
                <strong>Grow with Career Lab</strong>
                <small>Connect with prospective franchise partners</small>
              </span>
            </div>
          </div>
        </div>
      </div>
      )}

      <div className="brand-form-wrap wrap">
        <StepHeader current={step} />
        <form className="brand-form-card" onSubmit={step === 3 ? submit : next}>
          {error && (
            <p className="form-api-error" role="alert">
              {error}
            </p>
          )}
          {step === 1 && (
            <>
              <div className="brand-section-heading">
                <span>
                  <Building2 size={19} />
                </span>
                <div>
                  <h2>Company & Contact</h2>
                  <p>
                    Tell us about your brand, its history and the right person
                    to contact.
                  </p>
                </div>
              </div>
              <section className="brand-form-section">
                <h3>Brand Identity</h3>
                <div className="brand-fields">
                  <Field
                    label="Entity Type"
                    name="entityType"
                    value={data.entityType}
                    onChange={update}
                    required
                    options={ENTITY_TYPES}
                    full
                    hint="Select how your business is legally registered."
                  />
                  <Field
                    label="Brand Name"
                    name="brandName"
                    value={data.brandName}
                    onChange={update}
                    required
                    minLength={2}
                    maxLength={100}
                    placeholder="e.g. Your Brand Name"
                  />
                  <Field
                    label="Legal Company Name"
                    name="legalName"
                    value={data.legalName}
                    onChange={update}
                    required
                    minLength={2}
                    maxLength={150}
                    placeholder="Registered company name"
                  />
                  <Field
                    label="Primary Industry"
                    name="primaryIndustry"
                    value={data.primaryIndustry}
                    onChange={updatePrimaryIndustry}
                    required
                    options={PRIMARY_INDUSTRIES}
                    hint="Choose the main service category that best describes your brand."
                  />
                  <Field
                    label="Secondary Industry / Service (optional)"
                    name="secondaryIndustry"
                    value={data.secondaryIndustry}
                    onChange={update}
                    options={SECONDARY_INDUSTRIES[data.primaryIndustry] || []}
                    disabled={!data.primaryIndustry}
                    hint={
                      data.primaryIndustry
                        ? "Choose a service within your primary category."
                        : "Select a primary industry first."
                    }
                  />
                  <Field
                    label="Brand Profile / Description"
                    name="description"
                    value={data.description}
                    onChange={update}
                    full
                    type="textarea"
                    placeholder="Tell prospective franchisees about your brand, unique selling points, and what sets you apart…"
                  />
                </div>
              </section>
              <section className="brand-form-section">
                <h3>Business History</h3>
                <div className="brand-fields brand-fields-4">
                  <Field
                    label="Business Since"
                    name="businessSince"
                    value={data.businessSince}
                    onChange={update}
                    type="number"
                    min="1900"
                    max={CURRENT_YEAR}
                    placeholder="Year"
                  />
                  <Field
                    label="Franchising Since"
                    name="franchisingSince"
                    value={data.franchisingSince}
                    onChange={update}
                    type="number"
                    min="1900"
                    max={CURRENT_YEAR}
                    placeholder="Year"
                  />
                  <Field
                    label="Company Outlets"
                    name="companyOutlets"
                    value={data.companyOutlets}
                    onChange={update}
                    type="number"
                    min="0"
                    placeholder="e.g. 25"
                  />
                  <Field
                    label="Franchise Outlets"
                    name="franchiseOutlets"
                    value={data.franchiseOutlets}
                    onChange={update}
                    type="number"
                    min="0"
                    placeholder="e.g. 100"
                  />
                </div>
                <div className="brand-region-block">
                  <span className="brand-label">Expansion Regions</span>
                  <div className="brand-check-grid">
                    {REGIONS.map((region) => (
                      <label className="brand-check" key={region}>
                        <input
                          type="checkbox"
                          checked={data.regions.includes(region)}
                          onChange={() => toggleRegion(region)}
                        />
                        <span>{region}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </section>
              <section className="brand-form-section">
                <h3>Contact Details</h3>
                <div className="brand-fields">
                  <Field
                    label="CEO / Founder"
                    name="founder"
                    value={data.founder}
                    onChange={update}
                    placeholder="Full name"
                  />
                  <Field
                    label="Contact / Manager Name"
                    name="contactName"
                    value={data.contactName}
                    onChange={update}
                    required
                    minLength={2}
                    maxLength={80}
                    placeholder="Who should we contact?"
                  />
                  <Field
                    label="Email Address"
                    name="email"
                    value={data.email}
                    onChange={update}
                    required
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    maxLength={254}
                    pattern="[^\s@]+@[^\s@]+\.[^\s@]+"
                    title="Enter a valid email address, such as name@example.com."
                    placeholder="contact@yourbrand.com"
                    hint="This will be your login username"
                  />
                  <label className="brand-field">
                    <span>
                      Mobile <b>*</b>
                    </span>
                    <CountryPhoneInput
                      required
                      value={data.mobile}
                      onChange={(value) => update("mobile", value)}
                      placeholder="Mobile number"
                    />
                  </label>
                  <label className="brand-field">
                    <span>Office Phone</span>
                    <CountryPhoneInput
                      value={data.officePhone}
                      onChange={(value) => update("officePhone", value)}
                      placeholder="Office phone"
                    />
                  </label>
                  <Field
                    label="Website"
                    name="website"
                    value={data.website}
                    onChange={update}
                    type="url"
                    placeholder="https://www.yourbrand.com"
                  />
                  <Field
                    label="Office Address"
                    name="address"
                    value={data.address}
                    onChange={update}
                    full
                    placeholder="Street / Building"
                  />
                  <Field
                    label="PIN Code"
                    name="pin"
                    value={data.pin}
                    onChange={onPin}
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    autoComplete="postal-code"
                    placeholder="6-digit PIN"
                    pattern="[1-9][0-9]{5}"
                    title="Enter a valid 6-digit PIN code"
                    hint={pinStatus.text || "City, state and country fill in from your PIN code."}
                  />
                  <Field
                    label="City"
                    name="city"
                    value={data.city}
                    onChange={update}
                    required
                    placeholder="Enter city"
                  />
                  <Field
                    label="State"
                    name="state"
                    value={data.state}
                    onChange={update}
                    required
                    options={stateOptions}
                  />
                  <Field
                    label="Country"
                    name="country"
                    value={data.country}
                    onChange={update}
                    options={countryOptions}
                  />
                </div>
              </section>
            </>
          )}

          {step === 2 && (
            <>
              <div className="brand-section-heading">
                <span>
                  <CircleDollarSign size={19} />
                </span>
                <div>
                  <h2>Investment Details</h2>
                  <p>
                    Help prospective partners understand the investment and
                    outlet model.
                  </p>
                </div>
              </div>
              <section className="brand-form-section">
                <h3>Franchise Investment</h3>
                <div className="brand-fields">
                  <Field
                    label="Total Investment Required"
                    name="totalInvestment"
                    value={data.totalInvestment}
                    onChange={update}
                    required
                    options={[
                      "Below ₹5 lakh",
                      "₹5–10 lakh",
                      "₹10–20 lakh",
                      "₹20–50 lakh",
                      "₹50 lakh–₹1 crore",
                      "Above ₹1 crore",
                      "Depends on location / model",
                    ]}
                  />
                  <Field
                    label="Franchise / Brand Fee"
                    name="franchiseFee"
                    value={data.franchiseFee}
                    onChange={update}
                    placeholder="e.g. ₹5,00,000"
                  />
                  <Field
                    label="Royalty / Revenue Share"
                    name="royalty"
                    value={data.royalty}
                    onChange={update}
                    placeholder="e.g. 6% of monthly sales"
                  />
                  <Field
                    label="Working Capital Requirement"
                    name="workingCapital"
                    value={data.workingCapital}
                    onChange={update}
                    placeholder="e.g. ₹2,00,000"
                  />
                  <Field
                    label="Outlet Area Required"
                    name="areaRequired"
                    value={data.areaRequired}
                    onChange={update}
                    placeholder="e.g. 500–800 sq. ft."
                  />
                  <Field
                    label="Outlet / Franchise Model"
                    name="outletModel"
                    value={data.outletModel}
                    onChange={update}
                    options={[
                      "FOFO (Franchise Owned, Franchise Operated)",
                      "FOCO (Franchise Owned, Company Operated)",
                      "COCO (Company Owned, Company Operated)",
                      "Master Franchise",
                      "Distributor / Dealership",
                      "Other",
                    ]}
                  />
                  <Field
                    label="Expected Break-even Period"
                    name="expectedBreakeven"
                    value={data.expectedBreakeven}
                    onChange={update}
                    placeholder="e.g. 18–24 months"
                  />
                </div>
                <p className="brand-form-note">
                  <ShieldCheck size={16} /> Provide indicative figures only.
                  Final commercial terms can be discussed directly with
                  qualified applicants.
                </p>
              </section>
            </>
          )}

          {step === 3 && (
            <>
              <div className="brand-section-heading">
                <span>
                  <ClipboardCheck size={19} />
                </span>
                <div>
                  <h2>Support & Setup</h2>
                  <p>
                    Describe the assistance your brand provides to franchise
                    partners.
                  </p>
                </div>
              </div>
              <section className="brand-form-section">
                <h3>Franchise Partner Support</h3>
                <div className="brand-check-grid brand-check-grid-2">
                  {[
                    ["training", "Initial and ongoing training"],
                    ["siteSelection", "Site selection assistance"],
                    ["marketing", "Marketing and promotional support"],
                    ["operations", "Operations and management guidance"],
                    ["launchSupport", "Pre-opening and launch support"],
                  ].map(([key, label]) => (
                    <label className="brand-check" key={key}>
                      <input
                        type="checkbox"
                        checked={data[key]}
                        onChange={() => toggleSupport(key)}
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
                <div className="brand-fields brand-fields-spaced">
                  <Field
                    label="Other Support / Resources"
                    name="otherSupport"
                    value={data.otherSupport}
                    onChange={update}
                    full
                    type="textarea"
                    placeholder="Describe any additional support, technology, supply chain or resources you provide…"
                  />
                  <Field
                    label="Typical Setup Timeline"
                    name="setupTimeline"
                    value={data.setupTimeline}
                    onChange={update}
                    options={[
                      "Under 1 month",
                      "1–3 months",
                      "3–6 months",
                      "6+ months",
                      "Depends on location / approvals",
                    ]}
                  />
                  <Field
                    label="Additional Information"
                    name="additionalInfo"
                    value={data.additionalInfo}
                    onChange={update}
                    full
                    type="textarea"
                    placeholder="Anything else prospective franchise partners should know?"
                  />
                </div>
              </section>
              <label className="brand-consent">
                <input
                  type="checkbox"
                  checked={data.consent}
                  onChange={(e) => update("consent", e.target.checked)}
                  required
                />
                <span>
                  I confirm that the information provided is accurate and agree
                  to be contacted by Career Lab Consulting regarding this brand
                  registration.
                </span>
              </label>
            </>
          )}

          <div className="brand-form-actions">
            {step > 1 ? (
              <button type="button" className="btn ghost" onClick={back}>
                <ArrowLeft size={17} /> Previous
              </button>
            ) : (
              <span className="brand-required-note">* Required fields</span>
            )}
            <button type="submit" className="btn" disabled={submitting}>
              {step < 3 ? (
                <>
                  Next: {step === 1 ? "Investment Details" : "Support & Setup"}{" "}
                  <ArrowRight size={17} />
                </>
              ) : (
                <>
                  {submitting ? "Submitting..." : "Submit Brand Details"}{" "}
                  <CheckCircle2 size={17} />
                </>
              )}
            </button>
          </div>
        </form>
        <p className="brand-privacy">
          <ShieldCheck size={15} /> Your details are intended for franchise
          registration and follow-up by our team.
        </p>
      </div>
    </div>
  );
}
