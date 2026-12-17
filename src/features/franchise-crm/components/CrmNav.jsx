import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../../../store/hooks";
import { menuFor, roleOf } from "../roles";

// Sidebar in the approved design's look; the items come from the signed-in
// user's role (roles.js), so nobody sees a tab they cannot use.
const base = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  minHeight: "38px",
  padding: "0 10px",
  borderRadius: "9px",
  fontSize: "13.5px",
  fontWeight: 500,
  textDecoration: "none",
};
const on = {
  ...base,
  background: "rgba(14,116,144,.32)",
  color: "#ffffff",
  fontWeight: 600,
  boxShadow: "inset 3px 0 0 #2dd4bf",
};
const off = { ...base, color: "#cbd5e1" };
const group = {
  fontSize: "10px",
  fontWeight: 700,
  letterSpacing: ".16em",
  color: "#8193a8",
};

function Icon({ d }) {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flex: "0 0 auto" }}
    >
      <path d={d} />
    </svg>
  );
}

export default function CrmNav() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const { pathname } = useLocation();
  const menu = menuFor(roleOf(user));
  // /account/candidate/:id belongs to "Candidates"; /account/fees/:id to "Fees"
  const activeFor = (slug) => {
    const p = pathname.replace(/^\/account\/?/, "");
    if (slug === "candidates" && p.startsWith("candidate/")) return true;
    return p === slug || p.startsWith(`${slug}/`);
  };
  return (
    <div className={`cr-navwrap${open ? " cr-open" : ""}`}>
      <nav
        aria-label="CLC CRM menu"
        style={{
          width: "100%",
          minHeight: "100vh",
          boxSizing: "border-box",
          background: "#020617",
          borderRight: "1px solid #1e293b",
          padding: "16px 12px 24px",
          display: "flex",
          flexDirection: "column",
          gap: "2px",
          fontFamily: "Inter, system-ui, sans-serif",
          color: "#cbd5e1",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "4px 8px 16px",
            marginBottom: "8px",
            borderBottom: "1px solid #1e293b",
          }}
        >
          <span
            style={{
              width: "34px",
              height: "34px",
              borderRadius: "9px",
              background: "#0e7490",
              display: "grid",
              placeItems: "center",
              color: "#ffffff",
              fontFamily: "'Space Grotesk', Inter, sans-serif",
              fontWeight: 700,
              fontSize: "15px",
            }}
          >
            C1
          </span>
          <span style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontFamily: "'Space Grotesk', Inter, sans-serif",
                fontWeight: 700,
                fontSize: "16px",
                color: "#ffffff",
              }}
            >
              CLC One
            </span>
            <span style={{ fontSize: "11px", color: "#94a3b8" }}>
              Career Lab Consulting
            </span>
          </span>
          <button
            type="button"
            className="cr-navtoggle"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
        <div className="cr-navlinks">
          {menu.map(([title, items], gi) => (
            <div key={title} style={{ display: "contents" }}>
              <span
                style={{
                  ...group,
                  padding: gi ? "16px 10px 6px" : "10px 10px 6px",
                }}
              >
                {title}
              </span>
              {items.map(([slug, label, d]) => (
                <NavLink
                  key={slug}
                  to={`/account/${slug}`}
                  onClick={() => setOpen(false)}
                  style={() => (activeFor(slug) ? on : off)}
                  aria-current={activeFor(slug) ? "page" : undefined}
                >
                  <Icon d={d} />
                  <span
                    style={{
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {label}
                  </span>
                </NavLink>
              ))}
            </div>
          ))}
          <div
            style={{
              marginTop: "20px",
              padding: "12px",
              borderRadius: "12px",
              background: "#0b1220",
              border: "1px solid #1e293b",
              display: "flex",
              flexDirection: "column",
              gap: "6px",
            }}
          >
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "12px",
                fontWeight: 700,
                color: "#ffffff",
              }}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#2dd4bf"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1zM9 12l2 2 4-4" />
              </svg>
              Role-based view
            </span>
            <span
              style={{ fontSize: "11.5px", lineHeight: 1.5, color: "#94a3b8" }}
            >
              Each screen shows only the records your role may see. Aadhaar, PAN
              and bank numbers stay masked.
            </span>
          </div>
        </div>
      </nav>
    </div>
  );
}
