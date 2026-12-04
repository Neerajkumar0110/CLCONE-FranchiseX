import { Check } from "lucide-react";
const STEPS = ["Contact & Experience", "Preferences & Investment"];

export default function Stepper({ current }) {
  return (
    <div className="steps">
      {STEPS.map((label, index) => (
        <div key={label} className="step-group">
          <div
            className={`step ${current === index + 1 ? "on" : ""} ${current > index + 1 ? "done" : ""}`}
          >
            <i>{current > index + 1 ? <Check size={16} /> : index + 1}</i>
            {label}
          </div>
          {index === 0 && <div className="bar" />}
        </div>
      ))}
    </div>
  );
}
