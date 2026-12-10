import { useState } from "react";
import { NavLink } from "react-router-dom";

// Sidebar from the approved design (Nav.dc.html), same items, same order.
export const NETWORK = [
  ["dashboard", "Franchise Dashboard", "M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z"],
  ["franchisor", "Franchisor Management", "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18ZM6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2M10 6h4M10 10h4M10 14h4M10 18h4"],
  ["franchisee", "Franchisee Management", "M3 9l1.5-5h15L21 9M4 9v11h16V9M3 9h18M9 20v-6h6v6"],
  ["collaborator", "Collaborator Management", "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"],
  ["student-referral", "Student Referral", "M22 10 12 5 2 10l10 5 10-5ZM6 12v5c3 3 9 3 12 0v-5"],
  [null, "B2C Internship & Training", "M2 7h20v14H2zM16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"],
  ["districts", "District & State", "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0ZM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6"],
];
export const REFERRALS = [
  ["referral-form", "Referral Registration", "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8M19 8v6M22 11h-6"],
  ["candidate", "Candidate Management", "M9 2h6v4H9zM16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M12 11h4M12 16h4M8 11h.01M8 16h.01"],
  ["tracking", "Referral Tracking", "M22 12h-4l-3 9L9 3l-3 9H2"],
  ["documents", "Documents & Verification", "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M9 15l2 2 4-4"],
  ["fees", "Fees & EMI", "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"],
  ["reports", "Reports & Analytics", "M12 16v5M16 14v7M20 10v11M22 3l-8.6 8.6a.5.5 0 0 1-.7 0L9.4 8.4a.5.5 0 0 0-.7 0L2 15M4 18v3M8 14v7"],
];

const base = { display: "flex", alignItems: "center", gap: "10px", minHeight: "38px", padding: "0 10px", borderRadius: "9px", fontSize: "13.5px", fontWeight: 500, textDecoration: "none" };
const on = { ...base, background: "rgba(14,116,144,.32)", color: "#ffffff", fontWeight: 600, boxShadow: "inset 3px 0 0 #2dd4bf" };
const off = { ...base, color: "#cbd5e1" };
const group = { fontSize: "10px", fontWeight: 700, letterSpacing: ".16em", color: "#8193a8" };

function Icon({ d }) {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "0 0 auto" }}>
      <path d={d} />
    </svg>
  );
}

function Item({ slug, label, d, onPick }) {
  const text = <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{label}</span>;
  // B2C Internship & Training has no screen of its own in the design;
  // it is chosen through the Division field on the referral form and filters.
  if (!slug)
    return (
      <span style={{ ...off, cursor: "default" }} title="Chosen through the Division field on the referral form and filters">
        <Icon d={d} />
        {text}
      </span>
    );
  return (
    <NavLink to={`/account/${slug}`} onClick={onPick} style={({ isActive }) => (isActive ? on : off)}>
      <Icon d={d} />
      {text}
    </NavLink>
  );
}

export default function CrmNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <div className={`cr-navwrap${open ? " cr-open" : ""}`}>
      <nav aria-label="CLC CRM menu" style={{ width: "100%", minHeight: "100vh", boxSizing: "border-box", background: "#020617", borderRight: "1px solid #1e293b", padding: "16px 12px 24px", display: "flex", flexDirection: "column", gap: "2px", fontFamily: "Inter, system-ui, sans-serif", color: "#cbd5e1" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "4px 8px 16px", marginBottom: "8px", borderBottom: "1px solid #1e293b" }}>
          <span style={{ width: "34px", height: "34px", borderRadius: "9px", background: "#0e7490", display: "grid", placeItems: "center", color: "#ffffff", fontFamily: "'Space Grotesk', Inter, sans-serif", fontWeight: 700, fontSize: "15px" }}>C1</span>
          <span style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Space Grotesk', Inter, sans-serif", fontWeight: 700, fontSize: "16px", color: "#ffffff" }}>CLC One</span>
            <span style={{ fontSize: "11px", color: "#94a3b8" }}>Career Lab Consulting</span>
          </span>
          <button type="button" className="cr-navtoggle" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
        <div className="cr-navlinks">
          <span style={{ ...group, padding: "10px 10px 6px" }}>FRANCHISE NETWORK</span>
          {NETWORK.map(([slug, label, d]) => (
            <Item key={label} slug={slug} label={label} d={d} onPick={close} />
          ))}
          <span style={{ ...group, padding: "16px 10px 6px" }}>REFERRALS &amp; ADMISSIONS</span>
          {REFERRALS.map(([slug, label, d]) => (
            <Item key={label} slug={slug} label={label} d={d} onPick={close} />
          ))}
          <div style={{ marginTop: "20px", padding: "12px", borderRadius: "12px", background: "#0b1220", border: "1px solid #1e293b", display: "flex", flexDirection: "column", gap: "6px" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", fontWeight: 700, color: "#ffffff" }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#2dd4bf" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1zM9 12l2 2 4-4" />
              </svg>
              Role-based view
            </span>
            <span style={{ fontSize: "11.5px", lineHeight: 1.5, color: "#94a3b8" }}>
              Each screen shows only the records your role may see. Aadhaar, PAN and bank numbers stay masked.
            </span>
          </div>
        </div>
      </nav>
    </div>
  );
}
