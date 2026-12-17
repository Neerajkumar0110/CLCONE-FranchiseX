import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

/**
 * Dropdown where the user can tick several options (used for Franchise Type
 * on the Register form). `value` is an array of the selected option strings.
 */
export default function MultiSelectDropdown({
  id,
  options,
  value,
  onChange,
  placeholder = "Select",
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) =>
      ref.current && !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const toggle = (opt) =>
    onChange(
      value.includes(opt) ? value.filter((v) => v !== opt) : [...value, opt],
    );

  return (
    <div className="msd" ref={ref}>
      <button
        id={id}
        type="button"
        className={`msd-trigger ${value.length ? "has-value" : ""}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="msd-text">
          {value.length ? value.join(", ") : placeholder}
        </span>
        <ChevronDown size={16} className={open ? "msd-chev open" : "msd-chev"} />
      </button>
      {open && (
        <ul className="msd-menu" role="listbox" aria-multiselectable="true">
          {options.map((opt) => {
            const on = value.includes(opt);
            return (
              <li
                key={opt}
                role="option"
                aria-selected={on}
                className={on ? "on" : ""}
                onClick={() => toggle(opt)}
              >
                <span className="msd-box">{on && <Check size={12} />}</span>
                {opt}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
