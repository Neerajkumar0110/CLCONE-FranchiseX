import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserRound, ArrowRight } from "lucide-react";
import { CONSULTATION_OPTIONS } from "../../data/consultationOptions";
import CountryPhoneInput from "../forms/CountryPhoneInput";
import { PinStatus, usePincodeLookup } from "../../hooks/usePincodeLookup";
import {
  errorText,
  useSubmitConsultationFormMutation,
} from "../../store/api/franchisexApi";

export default function Consultation() {
  const navigate = useNavigate();
  const [submitConsultationForm] = useSubmitConsultationFormMutation();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  // PIN code first: it fills City, State and Country automatically.
  const { status: pinStatus, handlePin } = usePincodeLookup();
  const [loc, setLoc] = useState({ pincode: "", city: "", state: "", country: "India" });
  const onPin = (value) =>
    handlePin(value, ({ pin, city, state, country }) =>
      setLoc((prev) => ({
        ...prev,
        pincode: pin,
        ...(city !== undefined && { city }),
        ...(state !== undefined && { state }),
        ...(country !== undefined && { country }),
      })),
    );
  const setLocField = (key) => (e) =>
    setLoc((prev) => ({ ...prev, [key]: e.target.value }));

  useEffect(() => {
    if (!submitted) return undefined;
    const redirectTimer = window.setTimeout(
      () => navigate("/", { replace: true }),
      5000,
    );
    return () => window.clearTimeout(redirectTimer);
  }, [submitted, navigate]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;
    // Anyone can send it (no sign-in needed). When signed in, the token goes
    // along automatically and the request is linked to the account.
    const form = new FormData(event.currentTarget);
    const payload = {
      name: String(form.get("name") || "").trim(),
      email: String(form.get("email") || "").trim(),
      phone: String(form.get("phone") || "").trim(),
      pincode: String(form.get("pincode") || "").trim(),
      city: String(form.get("city") || "").trim(),
      state: String(form.get("state") || "").trim(),
      country: String(form.get("country") || "").trim(),
      address: String(form.get("address") || "").trim(),
      interest: String(form.get("interest") || ""),
      message: "",
    };
    setSubmitting(true);
    setError("");
    try {
      await submitConsultationForm(payload).unwrap(); // POST /forms/consultation
      setSubmitted(true);
    } catch (err) {
      setError(errorText(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="ct-form-card" id="contact" data-reveal="right">
      <span className="ct-form-orb" aria-hidden="true" />
      <div className="ct-form-head">
        <span className="ct-form-icon">
          <UserRound size={21} />
        </span>
        <div>
          <p>LET'S CONNECT</p>
          <h3>Book Your Free Consultation</h3>
        </div>
      </div>
      {submitted ? (
        <div className="ct-success" role="status" aria-live="polite">
          <svg className="ct-success-tick" viewBox="0 0 52 52" aria-hidden="true">
            <circle cx="26" cy="26" r="24" pathLength="1" />
            <path d="M15 27l7 7 15-16" pathLength="1" />
          </svg>
          <h3>Your request has been submitted successfully!</h3>
          <p>
            Thank you for contacting Career Lab Consulting. We appreciate your
            interest.
          </p>
          <p className="ct-success-redirect">
            Redirecting you to the Home page in 5 seconds...
          </p>
        </div>
      ) : (
            <form onSubmit={handleSubmit} className="ct-form">
              <div className="contact-field-grid">
                <label>
                  <span>Full name</span>
                  <input
                    name="name"
                    required
                    placeholder="Enter your full name"
                    autoComplete="name"
                  />
                </label>
                <label>
                  <span>Email address</span>
                  <input
                    name="email"
                    required
                    type="email"
                    inputMode="email"
                    maxLength={254}
                    pattern="[^\s@]+@[^\s@]+\.[^\s@]+"
                    title="Enter a valid email address, such as name@example.com."
                    placeholder="Enter your email"
                    autoComplete="email"
                  />
                </label>
                <label>
                  <span>Phone number</span>
                  <CountryPhoneInput
                    name="phone"
                    required
                    placeholder="Enter your phone number"
                  />
                </label>
                <label>
                  <span>PIN code</span>
                  <input
                    name="pincode"
                    required
                    inputMode="numeric"
                    pattern="[0-9]{6}"
                    maxLength={6}
                    title="Enter a 6-digit PIN code"
                    placeholder="6-digit PIN code"
                    autoComplete="postal-code"
                    value={loc.pincode}
                    onChange={(e) => onPin(e.target.value)}
                  />
                  <PinStatus status={pinStatus} />
                </label>
                <label>
                  <span>City</span>
                  <input
                    name="city"
                    required
                    maxLength={80}
                    placeholder="City"
                    autoComplete="address-level2"
                    value={loc.city}
                    onChange={setLocField("city")}
                  />
                </label>
                <label>
                  <span>State</span>
                  <input
                    name="state"
                    required
                    maxLength={80}
                    placeholder="State"
                    autoComplete="address-level1"
                    value={loc.state}
                    onChange={setLocField("state")}
                  />
                </label>
                <label>
                  <span>Country</span>
                  <input
                    name="country"
                    required
                    maxLength={80}
                    placeholder="Country"
                    autoComplete="country-name"
                    value={loc.country}
                    onChange={setLocField("country")}
                  />
                </label>
                <label className="contact-address-field">
                  <span>Address</span>
                  <textarea
                    name="address"
                    required
                    rows={3}
                    placeholder="House / street, area, city"
                    autoComplete="street-address"
                  />
                </label>
                <label className="contact-interest-field">
                  <span>I'm interested in</span>
                  <select
                    name="interest"
                    defaultValue={CONSULTATION_OPTIONS[0]}
                  >
                    {CONSULTATION_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <p className="contact-terms-acknowledgement">
                By clicking “Submit”, I acknowledge receipt of the Career Lab
                Consulting{" "}
                <a
                  href="https://www.careerlabconsulting.com/terms-of-service"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Terms of Service
                </a>{" "}
                and{" "}
                <a
                  href="https://www.careerlabconsulting.com/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Privacy Policy
                </a>
                .
              </p>
              {error && (
                <p className="form-api-error" role="alert">
                  {error}
                </p>
              )}
              <button
                className="btn contact-submit-btn"
                type="submit"
                disabled={submitting}
              >
                {submitting ? "Submitting..." : "Submit"}{" "}
                <ArrowRight size={17} />
              </button>
              <p className="contact-form-footnote">
                Your details help us guide you to the right opportunity.
              </p>
            </form>
      )}
    </div>
  );
}
