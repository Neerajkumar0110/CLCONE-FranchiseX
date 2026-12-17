import Field from "./Field";
import CountryPhoneInput from "./CountryPhoneInput";
import { PinStatus, matchState, usePincodeLookup } from "../../hooks/usePincodeLookup";
import { QUALIFICATIONS, OCCUPATIONS, STATES } from "../../data/formOptions";
const EXPERIENCE_INDUSTRIES = [
  "Retail",
  "FMCG",
  "Food & Beverage",
  "Hospitality",
  "Healthcare",
  "Education",
  "Technology / IT",
  "Manufacturing",
  "Real Estate",
  "Automobile",
  "Banking & Finance",
  "E-commerce",
  "Consulting",
  "Travel & Tourism",
  "Logistics",
  "Other",
];

export default function StepContact({ data, onChange, onNext }) {
  const bind = (k) => ({
    value: data[k],
    onChange: (e) => onChange(k, e.target.value),
  });
  const check = (k) => ({
    checked: data[k],
    onChange: (e) => onChange(k, e.target.checked),
  });

  const submit = (e) => {
    e.preventDefault();
    onNext();
  };

  // PIN code first: it fills City, State and Country automatically.
  const { status: pinStatus, handlePin } = usePincodeLookup();
  const onPin = (value) =>
    handlePin(value, ({ pin, city, state, country }) => {
      onChange("pin", pin);
      if (city !== undefined) onChange("city", city);
      if (state !== undefined) onChange("state", matchState(state, STATES) || state);
      if (country !== undefined) onChange("country", country);
    });
  const stateOptions =
    data.state && !STATES.includes(data.state) ? [...STATES, data.state] : STATES;

  return (
    <form onSubmit={submit}>
      <h3>Contact &amp; Personal Information</h3>
      <div className="fgrid">
        <Field label="First Name" required>
          <input
            required
            minLength={2}
            maxLength={50}
            pattern="[A-Za-z][A-Za-z .'’\-]{1,49}"
            title="Enter a name using letters, spaces, apostrophes, or hyphens (2–50 characters)."
            autoComplete="given-name"
            {...bind("firstName")}
          />
        </Field>
        <Field label="Last Name" required>
          <input
            required
            minLength={2}
            maxLength={50}
            pattern="[A-Za-z][A-Za-z .'’\-]{1,49}"
            title="Enter a name using letters, spaces, apostrophes, or hyphens (2–50 characters)."
            autoComplete="family-name"
            {...bind("lastName")}
          />
        </Field>
        <Field label="Email Address" required>
          <input
            required
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={254}
            pattern="[^\s@]+@[^\s@]+\.[^\s@]+"
            title="Enter a valid email address, such as name@example.com."
            {...bind("email")}
          />
        </Field>
        <Field label="Mobile / Contact" required>
          <CountryPhoneInput
            required
            value={data.mobile}
            onChange={(value) => onChange("mobile", value)}
            placeholder="Mobile number"
          />
        </Field>
        <Field label="WhatsApp / Alternate Number">
          <CountryPhoneInput
            value={data.whatsapp}
            onChange={(value) => onChange("whatsapp", value)}
            placeholder="WhatsApp / alternate number"
          />
        </Field>
        <Field label="Address">
          <input {...bind("address")} />
        </Field>
        <Field label="PIN Code">
          <input
            inputMode="numeric"
            pattern="[1-9][0-9]{5}"
            maxLength={6}
            autoComplete="postal-code"
            placeholder="6-digit PIN code"
            title="6-digit PIN code"
            value={data.pin}
            onChange={(e) => onPin(e.target.value)}
          />
          <PinStatus status={pinStatus} />
        </Field>
        <Field label="City" required>
          <input required minLength={2} maxLength={80} {...bind("city")} />
        </Field>
        <Field label="State" required>
          <select required {...bind("state")}>
            <option value="">-- Select --</option>
            {stateOptions.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
        <Field label="Country">
          <input {...bind("country")} />
        </Field>
      </div>

      <h3>Professional Profile</h3>
      <div className="fgrid">
        <Field label="Qualification">
          <select {...bind("qualification")}>
            <option value="">-- Select --</option>
            {QUALIFICATIONS.map((q) => (
              <option key={q}>{q}</option>
            ))}
          </select>
        </Field>
        <Field label="Occupation">
          <select {...bind("occupation")}>
            <option value="">-- Select --</option>
            {OCCUPATIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field label="Age">
          <input type="number" min="18" max="90" {...bind("age")} />
        </Field>
      </div>

      <h3>Business &amp; Franchise Experience</h3>
      <p className="hint">
        Check all that apply. Relevant details will appear when you select an
        option.
      </p>
      <div className="chks experience-checks">
        <label className="chk">
          <input type="checkbox" {...check("ownedBusiness")} /> I own / have
          owned a business
        </label>
        {data.ownedBusiness && (
          <div className="experience-fields">
            <div className="fgrid">
              <Field label="Business Industry" required>
                <select
                  required
                  value={data.businessIndustry}
                  onChange={(e) => onChange("businessIndustry", e.target.value)}
                >
                  <option value="">-- Select --</option>
                  {EXPERIENCE_INDUSTRIES.map((industry) => (
                    <option key={industry}>{industry}</option>
                  ))}
                </select>
              </Field>
              <Field label="Total Experience (years)" required>
                <input
                  required
                  type="number"
                  min="0"
                  max="80"
                  step="1"
                  placeholder="Years"
                  value={data.businessExperienceYears}
                  onChange={(e) =>
                    onChange("businessExperienceYears", e.target.value)
                  }
                />
              </Field>
            </div>
          </div>
        )}

        <label className="chk">
          <input type="checkbox" {...check("franchiseExperience")} /> I have
          experience running a franchise business
        </label>
        {data.franchiseExperience && (
          <div className="experience-fields">
            <div className="fgrid">
              <Field label="Franchise Industry" required>
                <select
                  required
                  value={data.franchiseIndustry}
                  onChange={(e) =>
                    onChange("franchiseIndustry", e.target.value)
                  }
                >
                  <option value="">-- Select --</option>
                  {EXPERIENCE_INDUSTRIES.map((industry) => (
                    <option key={industry}>{industry}</option>
                  ))}
                </select>
              </Field>
            </div>
          </div>
        )}
      </div>

      <h3>Job Experience</h3>
      <div className="chks experience-checks">
        <label className="chk">
          <input type="checkbox" {...check("hasJob")} /> I have / had a job
        </label>
        {data.hasJob && (
          <div className="experience-fields">
            <div className="fgrid">
              <Field label="Major Job Industry" required>
                <select
                  required
                  value={data.majorJobIndustry}
                  onChange={(e) => onChange("majorJobIndustry", e.target.value)}
                >
                  <option value="">-- Select --</option>
                  {EXPERIENCE_INDUSTRIES.map((industry) => (
                    <option key={industry}>{industry}</option>
                  ))}
                </select>
              </Field>
              <Field label="Total Experience (years)" required>
                <input
                  required
                  type="number"
                  min="0"
                  max="80"
                  step="1"
                  placeholder="Years"
                  value={data.jobExperienceYears}
                  onChange={(e) =>
                    onChange("jobExperienceYears", e.target.value)
                  }
                />
              </Field>
              <Field label="Other Industries Worked In" full>
                <input
                  value={data.otherJobIndustries}
                  onChange={(e) =>
                    onChange("otherJobIndustries", e.target.value)
                  }
                  placeholder="e.g. Retail, FMCG, Hospitality"
                />
              </Field>
            </div>
          </div>
        )}
      </div>

      <div className="actions" style={{ justifyContent: "flex-end" }}>
        <button className="btn" type="submit">
          Continue to Preferences →
        </button>
      </div>
    </form>
  );
}
