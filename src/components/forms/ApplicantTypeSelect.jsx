import { Building2, Check, UserRound } from "lucide-react";

const OPTIONS = [
  {
    value: "single",
    title: "Individual",
    text: "I'm applying personally as an individual investor.",
    icon: UserRound,
  },
  {
    value: "entity",
    title: "Entity",
    text: "I'm applying on behalf of a company or business.",
    icon: Building2,
  },
];

/**
<<<<<<< Updated upstream
 * Required first question on the Become a Franchisee page.
 * Individual ("single") -> stays on this page and opens the franchisee form.
 * Entity  -> parent smoothly switches to the List Your Business form.
=======
 * Applicant question at the top of the Franchise page.
 * Individual ("single") is selected by default and shows the individual form.
 * Entity shows the entity (brand) form in its place.
>>>>>>> Stashed changes
 */
export default function ApplicantTypeSelect({ value, onSelect }) {
  return (
    <div className="fcard applicant-type-card">
      <h3 id="applicant-type-label">
        Are you applying as an Individual or an Entity? <b>*</b>
      </h3>
      <div
        className="applicant-type-options"
        role="radiogroup"
        aria-labelledby="applicant-type-label"
        aria-required="true"
      >
        {OPTIONS.map(({ value: optionValue, title, text, icon: Icon }) => {
          const selected = value === optionValue;
          return (
            <label
              key={optionValue}
              className={`applicant-type-option${selected ? " is-selected" : ""}`}
            >
              <input
                type="radio"
                name="applicantType"
                value={optionValue}
                checked={selected}
                required
                onChange={() => onSelect(optionValue)}
              />
              <span className="applicant-type-icon">
                {selected ? <Check size={18} /> : <Icon size={18} />}
              </span>
              <span className="applicant-type-copy">
                <strong>{title}</strong>
                <small>{text}</small>
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}
