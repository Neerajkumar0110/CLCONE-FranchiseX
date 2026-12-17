import { useCallback, useEffect, useRef, useState } from "react";
import { API_ROOT } from "../store/api/franchisexApi";

// One PIN code -> city / state / country lookup shared by every form.
//   1) India Post public directory  https://api.postalpincode.in/pincode/<pin>
//   2) fallback: the FranchiseX backend  GET /pincode/<pin>  (same data)
// Forms call `handlePin(value, onFill)`; `onFill({ pin, city, state, country })`
// runs once the lookup succeeds. The user can still edit every filled field.

const PIN_OK = /^[1-9][0-9]{5}$/;
const IDLE = { state: "idle", text: "" };

const clean = (v) => {
  const s = String(v ?? "").trim();
  return !s || /^na$/i.test(s) ? "" : s;
};

async function fromIndiaPost(pin, signal) {
  const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`, { signal });
  if (!res.ok) throw new Error("India Post lookup failed");
  const body = await res.json();
  const entry = Array.isArray(body) ? body[0] : null;
  const offices = entry?.Status === "Success" ? entry.PostOffice || [] : [];
  if (!offices.length) return null; // PIN not found
  const o = offices[0];
  return {
    city: clean(o.District) || clean(o.Block) || clean(o.Division),
    state: clean(o.State),
    country: clean(o.Country) || "India",
  };
}

async function fromBackend(pin, signal) {
  const res = await fetch(`${API_ROOT}/pincode/${pin}`, { signal, credentials: "include" });
  if (!res.ok) throw new Error("Backend lookup failed");
  const body = await res.json();
  const r = body?.result || body;
  if (!r || !(r.city || r.district || r.state)) return null;
  return {
    city: clean(r.city) || clean(r.district),
    state: clean(r.state),
    country: clean(r.country) || "India",
  };
}

/** "Jammu & Kashmir" / "jammu and kashmir" -> the matching entry of `list`. */
export function matchState(name, list = []) {
  const norm = (s) =>
    String(s || "").toLowerCase().replace(/&/g, "and").replace(/[^a-z]+/g, " ").trim();
  const n = norm(name);
  if (!n) return "";
  return list.find((s) => norm(s) === n) || "";
}

export function usePincodeLookup() {
  const [status, setStatus] = useState(IDLE);
  const run = useRef(0);
  const ctrl = useRef(null);

  useEffect(() => () => ctrl.current?.abort(), []);

  const reset = useCallback(() => {
    run.current += 1;
    ctrl.current?.abort();
    setStatus(IDLE);
  }, []);

  const handlePin = useCallback(
    async (value, onFill) => {
      const pin = String(value || "").replace(/\D/g, "").slice(0, 6);
      onFill?.({ pin });
      run.current += 1;
      const id = run.current;
      ctrl.current?.abort();
      if (pin.length < 6) {
        setStatus(IDLE);
        return pin;
      }
      if (!PIN_OK.test(pin)) {
        setStatus({ state: "error", text: "Enter a valid 6-digit PIN code." });
        return pin;
      }
      const controller = new AbortController();
      ctrl.current = controller;
      setStatus({ state: "loading", text: "Finding city, state and country…" });
      let found = null;
      let failed = false;
      for (const source of [fromIndiaPost, fromBackend]) {
        try {
          found = await source(pin, controller.signal);
          failed = false;
          break;
        } catch (e) {
          if (e?.name === "AbortError") return pin;
          failed = true;
        }
      }
      if (id !== run.current) return pin; // a newer PIN was typed meanwhile
      if (found) {
        onFill?.({ pin, ...found });
        setStatus({
          state: "ok",
          text: [found.city, found.state, found.country].filter(Boolean).join(", "),
        });
      } else if (failed) {
        setStatus({ state: "error", text: "Could not look up this PIN code. Enter the details manually." });
      } else {
        setStatus({ state: "error", text: "PIN code not found. Check it or enter the details manually." });
      }
      return pin;
    },
    [],
  );

  return { status, handlePin, reset };
}

export function PinStatus({ status, id }) {
  if (!status?.text) return null;
  return (
    <small
      id={id}
      className={`pin-lookup-status pin-${status.state}`}
      aria-live="polite"
    >
      {status.text}
    </small>
  );
}
