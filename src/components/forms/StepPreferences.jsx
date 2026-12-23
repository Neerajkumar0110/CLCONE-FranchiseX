import Field from "./Field";
import MultiSelectDropdown from "./MultiSelectDropdown";
import { INDUSTRIES } from "../../data/industries";
import {
  INVESTMENT_RANGES,
  FRANCHISE_TYPES,
  TIMELINES,
  FUNDING,
  STATES,
} from "../../data/formOptions";
export default function StepPreferences({
  data,
  onChange,
  onBack,
  onSubmit,
  submitting = false,
}) {
  const bind = (k) => ({
    value: data[k],
    onChange: (e) => onChange(k, e.target.value),
  });

  // franchiseType stays a "A, B" string so the API payload is unchanged.
  const selectedTypes = data.franchiseType
    ? data.franchiseType.split(",").map((t) => t.trim()).filter(Boolean)
    : [];

  const toggleSector = (key) => {
    const list = data.sectors.includes(key)
      ? data.sectors.filter((s) => s !== key)
      : [...data.sectors, key];
    onChange("sectors", list);
  };

  const submit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={submit}>
      <h3>Investment &amp; Franchise Preferences</h3>
      <div className="fgrid">
        <Field label="Investment Range" required>
          <select required {...bind("investment")}>
            <option value="">-- Select --</option>
            {INVESTMENT_RANGES.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </Field>
        {/* Not wrapped in <Field>: a <label> around the checkbox list would re-click the trigger and close it. */}
        <div className="fld">
          <span>Franchise Type</span>
          <MultiSelectDropdown
            options={FRANCHISE_TYPES}
            value={selectedTypes}
            onChange={(list) => onChange("franchiseType", list.join(", "))}
            placeholder="-- Select one or more --"
          />
        </div>
        <Field label="Preferred State">
          <select {...bind("preferredState")}>
            <option value="">-- Any --</option>
            {STATES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
        <Field label="Preferred City">
          <input {...bind("preferredCity")} />
        </Field>
        <Field label="When do you plan to start?">
          <select {...bind("timeline")}>
            <option value="">-- Select --</option>
            {TIMELINES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
        <Field label="Source of Funds">
          <select {...bind("funding")}>
            <option value="">-- Select --</option>
            {FUNDING.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        </Field>
      </div>

      <h3>Preferred Sectors</h3>
      <p className="hint">Check all that interest you</p>
      <div className="fgrid">
        {INDUSTRIES.map((i) => (
          <label key={i.key} className="chk">
            <input
              type="checkbox"
              checked={data.sectors.includes(i.key)}
              onChange={() => toggleSector(i.key)}
            />{" "}
            {i.name}
          </label>
        ))}
      </div>

      <h3>Anything else we should know?</h3>
      <Field label="Additional Notes" full>
        <textarea
          {...bind("notes")}
          placeholder="Goals, questions or specific brands you are interested in…"
        />
      </Field>

      <div className="chks" style={{ marginTop: 18 }}>
        <label className="chk">
          <input
            type="checkbox"
            required
            checked={data.consent}
            onChange={(e) => onChange("consent", e.target.checked)}
          />
          I agree to be contacted by Career Lab Consulting and franchise brands
          about suitable opportunities.
        </label>
      </div>

      <div className="actions">
        <button className="btn ghost" type="button" onClick={onBack}>
          ← Back
        </button>
        <button className="btn" type="submit" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit Profile"}
        </button>
      </div>
    </form>
  );
}
