import { useEffect, useId, useMemo, useRef, useState } from "react";

const optionStyle = { textAlign: "left", minHeight: "36px", padding: "0 10px", border: "0", borderRadius: "8px", font: "inherit", fontSize: "13px", cursor: "pointer" };

/**
 * Searchable dropdown in the design's look (Referral form → Internship technology).
 * Click or Enter/Space opens it, type to filter, arrows move, Enter picks, Esc closes.
 */
export default function SearchSelect({ id, label, options, value, onChange, placeholder = "Search…" }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const box = useRef(null);
  const search = useRef(null);
  const listId = useId();

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? options.filter((o) => o.toLowerCase().includes(q)) : options;
  }, [options, query]);

  useEffect(() => {
    if (!open) return undefined;
    setActive(Math.max(0, shown.indexOf(value)));
    search.current?.focus();
    const away = (e) => box.current && !box.current.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", away);
    return () => document.removeEventListener("mousedown", away);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const pick = (o) => {
    onChange(o);
    setOpen(false);
    setQuery("");
    document.getElementById(id)?.focus();
  };
  const onKey = (e) => {
    if (e.key === "Escape") { setOpen(false); document.getElementById(id)?.focus(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); setActive((i) => Math.min(shown.length - 1, i + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((i) => Math.max(0, i - 1)); }
    else if (e.key === "Enter" && shown[active]) { e.preventDefault(); pick(shown[active]); }
  };

  return (
    <div ref={box} style={{ position: "relative" }}>
      <label className="cr-lbl" htmlFor={id}>{label}</label>
      <button
        id={id}
        type="button"
        className="cr-inp"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); } }}
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between", textAlign: "left", cursor: "pointer", ...(open ? { borderColor: "#0f766e", boxShadow: "0 0 0 3px #ccebe6" } : {}) }}
      >
        <span>{value}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={open ? "#0f766e" : "#5b6b79"} strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d={open ? "m18 15-6-6-6 6" : "m6 9 6 6 6-6"} />
        </svg>
      </button>
      {open && (
        <div onKeyDown={onKey} style={{ position: "absolute", left: 0, right: 0, top: "100%", zIndex: 30, marginTop: "6px", border: "1px solid #cfd8e1", borderRadius: "12px", background: "#fff", boxShadow: "0 16px 40px rgba(11,34,48,.12)", padding: "6px", display: "flex", flexDirection: "column" }}>
          <label htmlFor={`${id}-q`} className="cr-sr">{placeholder}</label>
          <input
            ref={search}
            id={`${id}-q`}
            className="cr-inp"
            placeholder={placeholder}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActive(0); }}
            autoComplete="off"
            aria-controls={listId}
            style={{ minHeight: "36px", marginBottom: "4px" }}
          />
          <div id={listId} role="listbox" aria-label={label} style={{ display: "flex", flexDirection: "column", maxHeight: "260px", overflowY: "auto" }}>
            {shown.map((o, i) => {
              const sel = o === value;
              return (
                <button
                  key={o}
                  type="button"
                  role="option"
                  aria-selected={sel}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => pick(o)}
                  style={{ ...optionStyle, background: sel ? "#e6f4f2" : i === active ? "#f1f5f9" : "transparent", color: sel ? "#0b5f58" : "#0f1e2b", fontWeight: sel ? 700 : 400 }}
                >
                  {sel ? `✓ ${o}` : o}
                </button>
              );
            })}
            {!shown.length && <span style={{ padding: "10px", fontSize: "13px", color: "#5b6b79" }}>No technology matches “{query}”.</span>}
          </div>
        </div>
      )}
    </div>
  );
}
