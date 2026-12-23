import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Crown, MapPin, Store, UserRound, Check, Loader2 } from "lucide-react";
import "./stateMap.css";

// Sign-up: India map that flies to the visitor's state (from their PIN code) and
// shows whether that state already has a franchisor.

const norm = (s) =>
  String(s || "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z]/g, "");

// names India Post / our forms use that differ from the map's names
const ALIASES = {
  ladakh: "jk",
  jammukashmir: "jk",
  nctofdelhi: "dl",
  newdelhi: "dl",
  orissa: "or",
  pondicherry: "py",
  uttaranchal: "ut",
  andamannicobar: "an",
  andamanandnicobar: "an",
  dadraandnagarhavelianddamananddiu: "dn",
  thedadraandnagarhavelianddamananddiu: "dn",
};

export function stateIdFor(name, states) {
  const n = norm(name);
  if (!n || !states) return null;
  if (ALIASES[n]) return ALIASES[n];
  const hit = states.find((s) => norm(s.name) === n);
  return hit ? hit.id : null;
}

// map data is ~170 KB, so it loads only when the sign-up map is first needed
let mapPromise = null;
const loadMap = () => {
  if (!mapPromise) mapPromise = import("../../data/indiaMap.js");
  return mapPromise;
};

export function IndiaMap({ stateName, franchisors = [], loading }) {
  const [data, setData] = useState(null);
  const [hover, setHover] = useState("");
  const [focus, setFocus] = useState(null); // { cx, cy, s, tx, ty }
  const selRef = useRef(null);

  useEffect(() => {
    let alive = true;
    loadMap().then((m) => alive && setData({ viewBox: m.INDIA_VIEWBOX, states: m.INDIA_STATES }));
    return () => {
      alive = false;
    };
  }, []);

  const selId = useMemo(() => stateIdFor(stateName, data?.states), [stateName, data]);
  const sel = data?.states.find((s) => s.id === selId) || null;

  // fly the camera to the selected state (zoom more for small states)
  useLayoutEffect(() => {
    if (!data) return;
    const el = selRef.current;
    if (!sel || !el) {
      setFocus(null);
      return;
    }
    const b = el.getBBox();
    const cx = b.x + b.width / 2;
    const cy = b.y + b.height / 2;
    // Full map stays visible (no zoom / crop); the state is only highlighted.
    setFocus({ cx, cy, s: 1, tx: 0, ty: 0 });
  }, [sel, data]);

  if (!data) {
    return (
      <div className="sm-map sm-map-loading">
        <Loader2 className="sm-spin" size={26} />
      </div>
    );
  }

  const hasFr = franchisors.length > 0;
  const k = focus ? 1 / focus.s : 1; // keeps pins / rings the same size while zoomed

  return (
    <div className={`sm-map${sel ? " has-sel" : ""}${hasFr ? " has-fr" : ""}`}>
      <div className="sm-scan" aria-hidden="true" />
      <svg viewBox={data.viewBox} className="sm-svg" role="img" aria-label={sel ? `Map of India, ${sel.name} highlighted` : "Map of India"}>
        <defs>
          <linearGradient id="smSelFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={hasFr ? "#ffd166" : "#65d5ff"} />
            <stop offset="1" stopColor={hasFr ? "#ff9f43" : "#7a5cff"} />
          </linearGradient>
          <filter id="smGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g
          className="sm-cam"
          style={focus ? { transform: `translate(${focus.tx}px, ${focus.ty}px) scale(${focus.s})` } : undefined}
        >
          {data.states.map((s, i) => (
            <path
              key={s.id}
              d={s.path}
              pathLength="1"
              className={`sm-st${s.id === selId ? " is-sel" : ""}`}
              style={{ "--i": i }}
              onMouseEnter={() => setHover(s.name)}
              onMouseLeave={() => setHover("")}
            />
          ))}
          {sel && (
            <g key={sel.id} className="sm-lift">
              <path ref={selRef} d={sel.path} className="sm-sel" fill="url(#smSelFill)" filter="url(#smGlow)" />
              {focus && (
                <g transform={`translate(${focus.cx} ${focus.cy}) scale(${k})`}>
                  <circle className="sm-ring r1" r="16" />
                  <circle className="sm-ring r2" r="16" />
                  <circle className="sm-ring r3" r="16" />
                  {hasFr ? (
                    <g className="sm-pin">
                      <path d="M0 0 C-7 -9 -13 -15 -13 -23 A13 13 0 1 1 13 -23 C13 -15 7 -9 0 0Z" />
                      <circle cy="-23" r="6.5" className="sm-pin-dot" />
                    </g>
                  ) : (
                    <circle className="sm-dot" r="5" />
                  )}
                </g>
              )}
            </g>
          )}
        </g>
      </svg>

      <div className="sm-tag" aria-live="polite">
        <MapPin size={14} />
        {sel ? sel.name : stateName || "India"}
        {loading && <Loader2 className="sm-spin" size={13} />}
      </div>
      {hover && hover !== sel?.name && <div className="sm-hover">{hover}</div>}
      <span className="sm-credit">Map: svg-maps (CC BY 4.0)</span>
    </div>
  );
}

// Franchisor list, or "Do you want to become the Franchisor?" — used beside the
// map (desktop) and inside the form (mobile).
export function StateMatchCard({ stateName, status, franchisors = [], joinAs, onChoose, locked, popup = false, className = "" }) {
  // popup (desktop, beside the map): the "how do you want to join" tile opens as a popup
  // over the map and closes once an option is chosen, so the map stays fully visible.
  const [pickerOpen, setPickerOpen] = useState(true);
  useEffect(() => setPickerOpen(true), [stateName, status]);
  if (!stateName) return null;
  const choose = (key) => {
    onChoose?.(key);
    setPickerOpen(false);
  };
  // The "Become the Franchisor / Join as a Franchisee" tiles. `pick` is called with the chosen key.
  const choicesUi = (pick) => (
    <>
      <h4 className="sm-q">
        You can be the <span>first Franchisor</span> in {stateName}.
        <small>Choose how you want to join:</small>
      </h4>
      <div className="sm-choice" role="radiogroup" aria-label={`How do you want to join in ${stateName}?`}>
        {[
          {
            key: "franchisor",
            Icon: Crown,
            title: "Become the Franchisor",
            text: `Lead ${stateName}. New franchisees here join under you.`,
            tag: "1 per state",
          },
          {
            key: "franchisee",
            Icon: UserRound,
            title: "Join as a Franchisee",
            text: `Run your own franchise unit in ${stateName}.`,
          },
        ].map((o) => {
          const on = joinAs === o.key;
          return (
            <button
              key={o.key}
              type="button"
              role="radio"
              aria-checked={on}
              className={`sm-opt ${o.key}${on ? " on" : ""}`}
              onClick={() => pick(o.key)}
            >
              <span className="sm-opt-ic">
                <o.Icon size={20} />
              </span>
              <span className="sm-opt-t">
                <strong>
                  {o.title}
                  {o.tag && <em>{o.tag}</em>}
                </strong>
                <small>{o.text}</small>
              </span>
              <span className="sm-opt-radio" aria-hidden="true">
                {on && <Check size={13} strokeWidth={3.5} />}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
  const one = franchisors.length === 1 ? franchisors[0] : null;
  const asLabel = joinAs === "franchisor" ? "Franchisor" : "Franchisee";

  // Desktop (beside the map): compact card under the map + the choice tiles as a popup that
  // closes as soon as an option is chosen, so the whole map stays visible.
  if (popup && status === "none" && !locked) {
    return (
      <>
        <div className={`sm-card is-none sm-card-compact ${className}`.trim()}>
          <p className="sm-card-eyebrow">
            <Store size={14} /> NO FRANCHISOR IN {stateName.toUpperCase()} YET
          </p>
          <p className="sm-result">
            {joinAs ? <Check size={15} /> : <Crown size={15} />}
            <span>
              {joinAs ? (
                <>You&apos;ll register as a <b>{asLabel}</b>{joinAs === "franchisor" ? ` for ${stateName}` : ""}.</>
              ) : (
                <>Choose how you want to join {stateName}.</>
              )}
            </span>
            <button type="button" className="sm-change" onClick={() => setPickerOpen(true)}>
              {joinAs ? "Change" : "Choose"}
            </button>
          </p>
        </div>
        {pickerOpen && (
          <div className="sm-pop-backdrop" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && setPickerOpen(false)}>
            <div className="sm-pop" role="dialog" aria-modal="true" aria-label={`How do you want to join in ${stateName}?`}>
              <button type="button" className="sm-pop-close" onClick={() => setPickerOpen(false)} aria-label="Close">
                ×
              </button>
              {choicesUi(choose)}
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <div className={`sm-card is-${status} ${className}`.trim()} key={`${stateName}-${status}`}>
      {status === "loading" && (
        <p className="sm-card-load">
          <Loader2 className="sm-spin" size={16} /> Checking franchisors in {stateName}…
        </p>
      )}

      {status === "has" && (
        <>
          <p className="sm-card-eyebrow">
            <Crown size={14} /> FRANCHISOR IN {stateName.toUpperCase()}
          </p>
          <ul className="sm-fr-list">
            {franchisors.slice(0, 4).map((f, i) => (
              <li key={`${f.name}-${i}`} style={{ "--i": i }}>
                <span className="sm-fr-av">{(f.name || "?").trim().charAt(0).toUpperCase()}</span>
                <span className="sm-fr-t">
                  <strong>{f.name}</strong>
                  <small>{f.districts?.length ? f.districts.slice(0, 3).join(" · ") + (f.districts.length > 3 ? ` +${f.districts.length - 3}` : "") : stateName}</small>
                </span>
              </li>
            ))}
          </ul>
          {franchisors.length > 4 && <p className="sm-more">+{franchisors.length - 4} more</p>}
          <p className="sm-result">
            <UserRound size={15} />
            <span>You&apos;ll join as a <b>Franchisee</b>
            {one ? (
              <>
                {" "}
                with <b>{one.name}</b>
              </>
            ) : (
              <> in {stateName}</>
            )}
            .</span>
          </p>
        </>
      )}

      {status === "none" && (
        <>
          <p className="sm-card-eyebrow">
            <Store size={14} /> NO FRANCHISOR IN {stateName.toUpperCase()} YET
          </p>
          {locked ? (
            <p className="sm-result">
              <Check size={15} />
              <span>Registering as a <b>{joinAs === "franchisor" ? "Franchisor" : "Franchisee"}</b>.</span>
            </p>
          ) : (
            <>
              {choicesUi(onChoose)}
              {joinAs && (
                <p className="sm-result">
                  <Check size={15} />
                  <span>You&apos;ll register as a <b>{joinAs === "franchisor" ? "Franchisor" : "Franchisee"}</b>
                  {joinAs === "franchisor" ? ` for ${stateName}` : ""}.</span>
                </p>
              )}
            </>
          )}
        </>
      )}

      {status === "error" && (
        <p className="sm-result">
          <UserRound size={15} />
          <span>We couldn&apos;t check {stateName} right now. You&apos;ll join as a <b>Franchisee</b>; our team can change it later.</span>
        </p>
      )}
    </div>
  );
}
