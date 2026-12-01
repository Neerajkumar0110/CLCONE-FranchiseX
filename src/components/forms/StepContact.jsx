import Field from "./Field";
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

  return (
    <form onSubmit={submit}>
      <h3>Contact &amp; Personal Information</h3>
      <div className="fgrid">
        <Field label="First Name" required>
          <input required {...bind("firstName")} />
        </Field>
        <Field label="Last Name" required>
          <input required {...bind("lastName")} />
        </Field>
        <Field label="Email Address" required>
          <input required type="email" {...bind("email")} />
        </Field>
        <Field label="Mobile / Contact" required>
          <input
            required
            type="tel"
            pattern="[0-9+\s-]{10,15}"
            title="Enter a valid mobile number"
            {...bind("mobile")}
          />
        </Field>
        <Field label="WhatsApp / Alternate Number">
          <input type="tel" {...bind("whatsapp")} />
        </Field>
        <Field label="Address">
          <input {...bind("address")} />
        </Field>
        <Field label="City" required>
          <input required {...bind("city")} />
        </Field>
        <Field label="State" required>
          <select required {...bind("state")}>
            <option value="">-- Select --</option>
            {STATES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
        <Field label="Country">
          <input {...bind("country")} />
        </Field>
        <Field label="PIN Code">
          <input
            inputMode="numeric"
            pattern="[0-9]{6}"
            title="6-digit PIN code"
            {...bind("pin")}
          />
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
