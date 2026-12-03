import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const COUNTRY_CODES = [
  ["India", "+91"],
  ["United States", "+1"],
  ["United Kingdom", "+44"],
  ["Canada", "+1"],
  ["Australia", "+61"],
  ["United Arab Emirates", "+971"],
  ["Saudi Arabia", "+966"],
  ["Singapore", "+65"],
  ["Pakistan", "+92"],
  ["Bangladesh", "+880"],
  ["Nepal", "+977"],
  ["Sri Lanka", "+94"],
  ["Germany", "+49"],
  ["France", "+33"],
  ["Italy", "+39"],
  ["Spain", "+34"],
  ["South Africa", "+27"],
  ["New Zealand", "+64"],
  ["Japan", "+81"],
  ["China", "+86"],
  ["Malaysia", "+60"],
  ["Indonesia", "+62"],
  ["Brazil", "+55"],
  ["Mexico", "+52"],
  ["Nigeria", "+234"],
  ["Kenya", "+254"],
];

function parsePhone(value = "") {
  const trimmed = String(value).trim();
  const match = [...COUNTRY_CODES]
    .sort((a, b) => b[1].length - a[1].length)
    .find(([, code]) => trimmed.startsWith(code));
  if (match)
    return { code: match[1], number: trimmed.slice(match[1].length).trim() };
  return { code: "+91", number: trimmed.replace(/^\+?91\s*/, "") };
}

export default function CountryPhoneInput({
  value,
  onChange,
  name,
  defaultValue = "",
  placeholder = "Phone number",
  required = false,
  className = "",
}) {
  const initial = parsePhone(value ?? defaultValue);
  const [countryCode, setCountryCode] = useState(initial.code);
  const [number, setNumber] = useState(
    initial.number.replace(/\D/g, "").slice(0, 15),
  );
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const menuRef = useRef(null);
  const lastExternalValue = useRef(value);

  // Only sync from external values when the component is controlled. Uncontrolled
  // forms (such as Contact) should not reset their own input after each keystroke.
  useEffect(() => {
    if (value === undefined || value === lastExternalValue.current) return;
    lastExternalValue.current = value;
    const parsed = parsePhone(value ?? defaultValue);
    setCountryCode(parsed.code);
    setNumber(parsed.number.replace(/\D/g, "").slice(0, 15));
  }, [value, defaultValue]);

  useEffect(() => {
    if (!isOpen) return;
    const handleOutside = (event) => {
      if (!menuRef.current?.contains(event.target)) setIsOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [isOpen]);

  const emit = (code, national) => {
    const digits = String(national).replace(/\D/g, "").slice(0, 15);
    const full = digits ? `${code} ${digits}` : "";
    onChange?.(full);
  };
  const filteredCountries = COUNTRY_CODES.filter(([country, code]) =>
    `${country} ${code}`.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className={`country-phone-field ${className}`.trim()}>
      <div
        className={`country-code-picker ${isOpen ? "is-open" : ""}`}
        ref={menuRef}
      >
        <button
          type="button"
          className="country-code-trigger"
          aria-label="Select country calling code"
          aria-expanded={isOpen}
          onClick={() => {
            setIsOpen((open) => !open);
            setQuery("");
          }}
        >
          <span className="country-code-value">{countryCode}</span>
          <ChevronDown
            className="country-code-chevron"
            aria-hidden="true"
            size={15}
          />
        </button>
        {isOpen && (
          <div
            className="country-code-menu"
            role="listbox"
            aria-label="Country and calling code"
          >
            <input
              className="country-code-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search country or code"
              aria-label="Search country"
              autoFocus
            />
            <div className="country-code-options">
              {filteredCountries.map(([country, code], index) => (
                <button
                  type="button"
                  role="option"
                  aria-selected={countryCode === code}
                  key={`${country}-${code}-${index}`}
                  onClick={() => {
                    setCountryCode(code);
                    emit(code, number);
                    setIsOpen(false);
                  }}
                >
                  <span>{country}</span>
                  <span>{code}</span>
                </button>
              ))}
              {filteredCountries.length === 0 && (
                <div className="country-code-empty">No country found</div>
              )}
            </div>
          </div>
        )}
      </div>
      <input
        aria-label="Phone number"
        type="tel"
        inputMode="numeric"
        autoComplete="tel-national"
        value={number}
        onChange={(e) => {
          const next = e.target.value.replace(/\D/g, "").slice(0, 15);
          setNumber(next);
          emit(countryCode, next);
        }}
        placeholder={placeholder}
        required={required}
        maxLength={15}
        minLength={required ? (countryCode === "+91" ? 10 : 7) : undefined}
        pattern={countryCode === "+91" ? "[6-9][0-9]{9}" : "[0-9]{7,15}"}
        title={
          countryCode === "+91"
            ? "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9."
            : "Enter a valid phone number with 7 to 15 digits."
        }
      />
      {name && (
        <input
          type="hidden"
          name={name}
          value={number.trim() ? `${countryCode} ${number.trim()}` : ""}
        />
      )}
    </div>
  );
}
