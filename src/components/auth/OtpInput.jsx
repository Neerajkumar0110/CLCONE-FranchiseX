import { useEffect, useRef } from "react";

/**
 * Six separate boxes for the OTP. Auto-advances, supports Backspace, arrow keys and paste.
 * value: string of up to `length` digits, onChange(newString).
 */
export default function OtpInput({
  value,
  onChange,
  length = 6,
  disabled = false,
}) {
  const refs = useRef([]);
  const digits = Array.from({ length }, (_, i) => value[i] || "");

  useEffect(() => {
    refs.current[0]?.focus();
  }, []);

  const focusAt = (i) =>
    refs.current[Math.max(0, Math.min(length - 1, i))]?.focus();

  const setDigit = (i, digit) => {
    const next = digits.slice();
    next[i] = digit;
    onChange(next.join("").slice(0, length));
  };

  const handleChange = (i, event) => {
    const typed = event.target.value.replace(/\D/g, "");
    if (!typed) return;
    if (typed.length > 1) {
      // browser autofill / fast typing: spread across the boxes
      const next = digits.slice();
      typed
        .slice(0, length - i)
        .split("")
        .forEach((d, k) => (next[i + k] = d));
      onChange(next.join(""));
      focusAt(i + typed.length);
      return;
    }
    setDigit(i, typed);
    if (i < length - 1) focusAt(i + 1);
  };

  const handleKeyDown = (i, event) => {
    if (event.key === "Backspace") {
      event.preventDefault();
      if (digits[i]) setDigit(i, "");
      else if (i > 0) {
        setDigit(i - 1, "");
        focusAt(i - 1);
      }
    } else if (event.key === "ArrowLeft") focusAt(i - 1);
    else if (event.key === "ArrowRight") focusAt(i + 1);
  };

  const handlePaste = (event) => {
    const pasted = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, length);
    if (!pasted) return;
    event.preventDefault();
    onChange(pasted);
    focusAt(pasted.length >= length ? length - 1 : pasted.length);
  };

  return (
    <div
      className="otp-boxes"
      role="group"
      aria-label="6-digit verification code"
      onPaste={handlePaste}
    >
      {digits.map((digit, i) => (
        <input
          key={i}
          ref={(el) => (refs.current[i] = el)}
          className="otp-box"
          type="text"
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          maxLength={length}
          value={digit}
          disabled={disabled}
          aria-label={`Digit ${i + 1}`}
          onChange={(e) => handleChange(i, e)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onFocus={(e) => e.target.select()}
        />
      ))}
    </div>
  );
}
