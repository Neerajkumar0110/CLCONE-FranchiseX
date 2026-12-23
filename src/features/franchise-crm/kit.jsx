// Shared building blocks for the CRM screens (same look as the approved design:
// cr-* classes from crm.css). Every screen gets real data through store/api/crmApi.js.
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useGetNotificationsQuery, useMarkNotificationReadMutation, downloadFile } from "../../store/api/crmApi";
import { errorText } from "../../store/api/franchisexApi";
import { useAuth } from "../../store/hooks";
import { store } from "../../store";
import UserMenu from "./components/UserMenu";
import { ROLE_LABEL, roleOf } from "./roles";

// ── formatting ───────────────────────────────────────────────────────────────
export const inr = (n) => `₹${Math.round(Number(n) || 0).toLocaleString("en-IN")}`;
/** ₹4.93 Cr / ₹52.4 L / ₹6,556 */
export function inrShort(n) {
  const v = Number(n) || 0;
  if (Math.abs(v) >= 1e7) return `₹${(v / 1e7).toFixed(2)} Cr`;
  if (Math.abs(v) >= 1e5) return `₹${(v / 1e5).toFixed(v >= 1e6 ? 1 : 2)} L`;
  return inr(v);
}
export const num = (n) => (Number(n) || 0).toLocaleString("en-IN");
export const pct = (a, b) => (b ? Math.round((a / b) * 1000) / 10 : 0);
/** en-IN writes "Sept"; every other month has 3 letters, so use "Sep". */
export const monthLabel = (s) => String(s ?? "").replace(/\bSept\b/g, "Sep");
export const day = (d) => (d ? monthLabel(new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short" })) : "—");
export const dayY = (d) => (d ? monthLabel(new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })) : "—");
export const dateTime = (d) => (d ? monthLabel(new Date(d).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })) : "—");
/** Today as YYYY-MM-DD in the user's own time zone (toISOString gives the UTC date). */
export const todayISO = (offsetDays = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
/** "18 × ₹6,556", or "17 × ₹6,556 + ₹6,548" when rounding changes the last instalment. */
export const emiSplit = (total, emi, tenure) => {
  const n = Number(tenure) || 0;
  const each = Math.round(Number(emi) || 0);
  const last = Math.round(Number(total) || 0) - each * (n - 1);
  if (n < 2 || last === each || last <= 0 || Math.abs(last - each) > n) return `${n} × ${inr(each)}`;
  return `${n - 1} × ${inr(each)} + ${inr(last)}`;
};
export const initials = (name = "") =>
  name
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("") || "?";
export const signed = (n) => (n > 0 ? `+${num(n)}` : num(n));

// ── badges ───────────────────────────────────────────────────────────────────
const STAGE_CLASS = {
  "New Referral": "cr-s-new",
  "Under Review": "cr-s-pro",
  "Documents Pending": "cr-s-doc",
  "Verification Pending": "cr-s-rev",
  Approved: "cr-s-ok",
  "Admission in Progress": "cr-s-pro",
  Admitted: "cr-s-ok",
  Rejected: "cr-s-gr",
  "Payment Pending": "cr-s-rev",
  "Payment Completed": "cr-s-ok",
  Active: "cr-s-ok",
  Onboarding: "cr-s-rev",
  Inactive: "cr-s-gr",
  Assigned: "cr-s-ok",
  Unassigned: "cr-s-rev",
  Paid: "cr-s-ok",
  Due: "cr-s-rev",
  Overdue: "cr-s-doc",
  Upcoming: "cr-s-gr",
  "Pending payout": "cr-s-rev",
};
export function Badge({ children, kind, style }) {
  const cls = STAGE_CLASS[kind || children] || "cr-s-gr";
  return (
    <span className={`cr-bdg ${cls}`} style={style}>
      {children}
    </span>
  );
}
const DOC_LABEL = { Missing: ["Missing", "cr-s-doc"], Uploaded: ["To check", "cr-s-pro"], Verified: ["Verified", "cr-s-ok"], Rejected: ["Rejected", "cr-s-doc"] };
export function DocBadge({ status, bank }) {
  if (bank && status === "Missing") return <span className="cr-bdg cr-s-gr">Not added</span>;
  if (bank && status === "Uploaded") return <span className="cr-bdg cr-s-pro">To check</span>;
  const [label, cls] = DOC_LABEL[status] || DOC_LABEL.Missing;
  return <span className={`cr-bdg ${cls}`}>{label}</span>;
}
/** Payment cell: "EMI 2 / 24", "Payment Completed", "—" */
export function PayBadge({ c }) {
  if (c.payStatus === "Payment Completed") return <Badge>Payment Completed</Badge>;
  if (c.stage === "Admitted" && c.fees?.tenure) return <span className="cr-bdg cr-s-pro">EMI {c.paidCount || 0} / {c.fees.tenure}</span>;
  if (c.payStatus) return <Badge>{c.payStatus}</Badge>;
  return <span className="cr-bdg cr-s-gr">Not started</span>;
}

// ── states ───────────────────────────────────────────────────────────────────
export function Loading({ label = "Loading…", rows = 4 }) {
  return (
    <div role="status" aria-busy="true" aria-label={label} style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "6px 0" }}>
      {Array.from({ length: rows }).map((_, i) => (
        <span key={i} style={{ display: "block", height: "14px", width: `${80 - i * 9}%`, borderRadius: "6px", background: "#eef2f6" }} />
      ))}
    </div>
  );
}
export function ErrorBox({ error, onRetry }) {
  if (!error) return null;
  return (
    <div role="alert" style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center", justifyContent: "space-between", padding: "12px 14px", borderRadius: "12px", background: "#fdecea", border: "1px solid #f5b5ae", color: "#7a271a", fontSize: "13px" }}>
      <span>{typeof error === "string" ? error : errorText(error)}</span>
      {onRetry && (
        <button type="button" className="cr-btn cr-sm" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
export function Empty({ children, cols }) {
  if (cols)
    return (
      <tr>
        <td colSpan={cols} style={{ padding: "22px 12px", textAlign: "center", color: "#5b6b79" }}>
          {children}
        </td>
      </tr>
    );
  return <p style={{ margin: 0, padding: "14px 0", fontSize: "13px", color: "#5b6b79" }}>{children}</p>;
}

// ── toast ────────────────────────────────────────────────────────────────────
export function useToast() {
  const [toast, setToast] = useState(null);
  const timer = useRef(null);
  const show = (text, opts = {}) => {
    clearTimeout(timer.current);
    setToast({ text, ...opts });
    timer.current = setTimeout(() => setToast(null), opts.ms || 5000);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  const node = toast ? (
    <div role="status" style={{ position: "fixed", right: "20px", bottom: "20px", zIndex: 60, display: "flex", alignItems: "center", gap: "10px", padding: "12px 16px", borderRadius: "12px", background: toast.error ? "#7a271a" : "#0b2230", color: "#ffffff", fontSize: "13px", boxShadow: "0 16px 40px rgba(11,34,48,.3)", maxWidth: "min(460px, calc(100vw - 40px))" }}>
      <span>{toast.text}</span>
      {toast.action && (
        <button
          type="button"
          onClick={() => {
            toast.action.run();
            setToast(null);
          }}
          style={{ background: "none", border: 0, color: "#5eead4", font: "inherit", fontWeight: 700, cursor: "pointer", padding: 0 }}
        >
          {toast.action.label}
        </button>
      )}
      <button type="button" aria-label="Close" onClick={() => setToast(null)} style={{ background: "none", border: 0, color: "#94a3b8", cursor: "pointer", font: "inherit" }}>
        ✕
      </button>
    </div>
  ) : null;
  return { show, node, error: (e) => show(typeof e === "string" ? e : errorText(e), { error: true, ms: 7000 }) };
}

// ── modal ────────────────────────────────────────────────────────────────────
export function Modal({ title, children, onClose, width = 460 }) {
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [onClose]);
  return (
    <div role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()} style={{ position: "fixed", inset: 0, zIndex: 50, background: "rgba(11,34,48,.45)", display: "grid", placeItems: "center", padding: "16px" }}>
      <div role="dialog" aria-modal="true" aria-label={title} style={{ width: `min(${width}px, 100%)`, maxHeight: "calc(100vh - 32px)", overflowY: "auto", padding: "20px", borderRadius: "16px", background: "#ffffff", border: "1px solid #cfd8e1", boxShadow: "0 24px 60px rgba(11,34,48,.3)", display: "flex", flexDirection: "column", gap: "12px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", alignItems: "center" }}>
          <h3 style={{ margin: 0, fontFamily: "'Space Grotesk', Inter, sans-serif", fontSize: "17px" }}>{title}</h3>
          <button type="button" className="cr-btn cr-sm" aria-label="Close" onClick={onClose}>
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ── charts ───────────────────────────────────────────────────────────────────
/** Vertical bars: [{ month, value }]. Last bar darker (current month). */
export function Bars({ data, height, format = num, label = "value" }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <>
      <div className="cr-bars" style={height ? { height } : undefined}>
        {data.map((d, i) => (
          <div className="cr-bar" key={d.key || d.month}>
            <span>{format(d.value)}</span>
            <i style={{ height: `${Math.max(2, (d.value / max) * 100)}%`, ...(i === data.length - 1 ? { background: "#0b5f58" } : {}) }} title={`${monthLabel(d.month)}: ${format(d.value)} ${label}`} />
          </div>
        ))}
      </div>
      <div className="cr-xl">
        {data.map((d) => (
          <span key={d.key || d.month}>{monthLabel(d.month)}</span>
        ))}
      </div>
    </>
  );
}
/** Horizontal bars: [{ label, value, display? }] */
export function HBars({ rows, colors, labelWidth, valueWidth, empty = "No data yet." }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  if (!rows.length) return <Empty>{empty}</Empty>;
  return rows.map((r, i) => (
    <div className="cr-hb" key={r.label + i} style={labelWidth ? { gridTemplateColumns: `${labelWidth} minmax(0,1fr) ${valueWidth || "52px"}` } : undefined}>
      <span title={r.label}>{r.label}</span>
      <i style={{ width: `${(r.value / max) * 100}%`, ...(colors ? { background: colors[i % colors.length] } : {}) }} />
      <b>{r.display ?? num(r.value)}</b>
    </div>
  ));
}
export function Kpi({ label, value, note, tone }) {
  return (
    <div className="cr-kp">
      <span className="cr-kl">{label}</span>
      <span className="cr-kv">{value}</span>
      {note !== undefined && note !== null && note !== "" && <span className={`cr-kd${tone ? ` cr-${tone}` : ""}`}>{note}</span>}
    </div>
  );
}

// ── pagination ───────────────────────────────────────────────────────────────
export function Pager({ page, limit, total, onPage, note }) {
  const pages = Math.max(1, Math.ceil(total / limit));
  const from = total ? (page - 1) * limit + 1 : 0;
  const to = Math.min(total, page * limit);
  const list = useMemo(() => {
    const s = new Set([1, pages, page - 1, page, page + 1].filter((p) => p >= 1 && p <= pages));
    return [...s].sort((a, b) => a - b);
  }, [page, pages]);
  return (
    <div className="cr-pgn">
      <span>
        Showing {num(from)}–{num(to)} of {num(total)}
        {note ? ` · ${note}` : ""}
      </span>
      {pages > 1 && (
        <div style={{ display: "flex", gap: "6px" }}>
          <button type="button" className="cr-pgb" aria-label="Previous page" disabled={page <= 1} onClick={() => onPage(page - 1)}>
            ‹
          </button>
          {list.map((p, i) => (
            <span key={p} style={{ display: "contents" }}>
              {i > 0 && p - list[i - 1] > 1 && <span className="cr-pgb" aria-hidden="true">…</span>}
              <button type="button" className={`cr-pgb${p === page ? " cr-on" : ""}`} aria-current={p === page ? "page" : undefined} onClick={() => onPage(p)}>
                {p}
              </button>
            </span>
          ))}
          <button type="button" className="cr-pgb" aria-label="Next page" disabled={page >= pages} onClick={() => onPage(page + 1)}>
            ›
          </button>
        </div>
      )}
    </div>
  );
}

// ── downloads ────────────────────────────────────────────────────────────────
export function useDownload(toast) {
  const [busy, setBusy] = useState(false);
  const run = async (path, name) => {
    setBusy(true);
    try {
      const file = await downloadFile(store, path, name);
      toast?.show(`Downloaded ${file}`);
    } catch (e) {
      toast?.error(e.message);
    } finally {
      setBusy(false);
    }
  };
  return { busy, run };
}
/**
 * Open a document from a short-lived signed link. The tab is opened at the click
 * (so pop-up blockers allow it) and pointed at the link once the API answers.
 */
export async function openSignedDocument(getUrl, toast) {
  const w = window.open("about:blank", "_blank");
  try {
    const url = await getUrl();
    if (w) {
      w.opener = null;
      w.location.href = url;
    } else window.location.assign(url);
  } catch (e) {
    if (w) w.close();
    toast?.error(e);
  }
}
export const query = (params) => {
  const p = Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== "");
  return p.length ? `?${new URLSearchParams(p).toString()}` : "";
};

// ── notifications bell ───────────────────────────────────────────────────────
function Bell() {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const navigate = useNavigate();
  const { data } = useGetNotificationsQuery({ limit: 8 }, { pollingInterval: 60000, refetchOnFocus: true });
  const [mark] = useMarkNotificationReadMutation();
  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => box.current && !box.current.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", away);
    return () => document.removeEventListener("mousedown", away);
  }, [open]);
  const unread = data?.unread || 0;
  return (
    <div ref={box} style={{ position: "relative" }}>
      <button type="button" className="cr-ib" aria-label={unread ? `Notifications, ${unread} new` : "Notifications"} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
        </svg>
        {unread > 0 && <span className="cr-dotn" />}
      </button>
      {open && (
        <div role="menu" style={{ position: "absolute", right: 0, top: "calc(100% + 8px)", zIndex: 40, width: "min(340px, calc(100vw - 32px))", padding: "8px", borderRadius: "14px", background: "#fff", border: "1px solid #cfd8e1", boxShadow: "0 16px 40px rgba(11,34,48,.16)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 8px 8px" }}>
            <b style={{ fontSize: "13.5px" }}>Notifications</b>
            {unread > 0 && (
              <button type="button" className="cr-btn cr-sm" onClick={() => mark("all")}>
                Mark all read
              </button>
            )}
          </div>
          {!data?.items?.length && <Empty>No notifications yet.</Empty>}
          {data?.items?.map((n) => (
            <button
              key={n.id}
              type="button"
              role="menuitem"
              onClick={() => {
                if (!n.read) mark(n.id);
                setOpen(false);
                if (n.link) navigate(n.link);
              }}
              style={{ display: "flex", flexDirection: "column", gap: "2px", width: "100%", textAlign: "left", padding: "9px 10px", border: 0, borderRadius: "10px", background: n.read ? "transparent" : "#f3fbf8", font: "inherit", cursor: "pointer" }}
            >
              <b style={{ fontSize: "13px", color: "#0f1e2b" }}>{n.title}</b>
              {n.body && <span style={{ fontSize: "12px", color: "#3e4c59" }}>{n.body}</span>}
              <span style={{ fontSize: "11px", color: "#5b6b79" }}>{dateTime(n.createdAt)}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ── top bar of every screen ──────────────────────────────────────────────────
export function scopeChip(user) {
  const r = roleOf(user);
  if (r === "superadmin" || r === "admin") return `${ROLE_LABEL[r]} · All India`;
  const area = [user?.district, user?.state].filter(Boolean).join(", ");
  const who = user?.businessName || "";
  return [ROLE_LABEL[r], who || area].filter(Boolean).join(" · ");
}
export function TopBar({ crumb, search = true }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  return (
    <header className="cr-tb">
      <nav className="cr-bc" aria-label="Breadcrumb">
        Franchise &amp; Referral / <b>{crumb}</b>
      </nav>
      {search && (
        <form
          className="cr-srch"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            navigate(`/account/tracking${query({ q: q.trim() })}`);
          }}
        >
          <svg style={{ position: "absolute", left: "11px", top: "11px" }} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5b6b79" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <label htmlFor="cr-search" className="cr-sr">
            Search candidates
          </label>
          <input id="cr-search" placeholder="Search candidate ID, name, email…" value={q} onChange={(e) => setQ(e.target.value)} />
        </form>
      )}
      <span className="cr-role">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        </svg>
        {scopeChip(user)}
      </span>
      <Bell />
      <UserMenu />
    </header>
  );
}

/** Standard page frame: top bar + main. */
export function Page({ crumb, children, maxWidth, search }) {
  return (
    <div className="cr-mn">
      <TopBar crumb={crumb} search={search} />
      <main className="cr-pg" style={maxWidth ? { maxWidth } : undefined}>
        {children}
      </main>
    </div>
  );
}

export function Head({ title, sub, children, inline }) {
  return (
    <div className={inline ? "cr-hrow cr-hrow-inline" : "cr-hrow"}>
      <div>
        <h1 className="cr-ttl">{title}</h1>
        {sub && <p className="cr-sub">{sub}</p>}
      </div>
      {children && <div className="cr-acts">{children}</div>}
    </div>
  );
}

export const linkStyle = { fontSize: "12.5px", fontWeight: 700 };
export function MoreLink({ to, children }) {
  return (
    <Link to={to} style={linkStyle}>
      {children}
    </Link>
  );
}
