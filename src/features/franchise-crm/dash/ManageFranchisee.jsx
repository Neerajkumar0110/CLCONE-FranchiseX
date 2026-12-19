// Slide-in drawer: a franchisor manages one franchisee of their state.
// Sends only changed fields (server allows: partnerStatus, enabled, fullName,
// businessName, phone, district, linkToMe). Role / account type stay admin-only.
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Building2, Link2, Mail, MapPin, Phone, ShieldCheck, UserRound, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useGetStateDistrictsQuery, useUpdatePartnerMutation } from "../../../store/api/crmApi";
import { dayY, inrShort, num } from "../kit";
import { Avatar, STATUS_COLORS, ago } from "./parts";

const STATUSES = ["Onboarding", "Active", "Inactive"];

export default function ManageFranchisee({ p, districts, onClose, toast }) {
  const start = {
    businessName: p.businessName ?? (p.name !== p.fullName ? p.name : ""),
    fullName: p.fullName || "",
    phone: p.phone || "",
    district: p.district || "",
    partnerStatus: p.status || "Onboarding",
    enabled: p.enabled !== false,
  };
  const [f, setF] = useState(start);
  const [closing, setClosing] = useState(false);
  const [update, { isLoading }] = useUpdatePartnerMutation();
  const { data: geo } = useGetStateDistrictsQuery(p.state, { skip: Boolean(districts?.length) || !p.state });
  const list = districts?.length ? districts : geo || [];
  const stats = p.stats || p;

  const close = () => {
    setClosing(true);
    setTimeout(onClose, 220);
  };
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  });

  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value }));
  const changed = Object.keys(start).filter((k) => f[k] !== start[k]);

  const save = async (extra = {}) => {
    const body = { id: p.id, ...extra };
    for (const k of changed) body[k] = typeof f[k] === "string" ? f[k].trim() : f[k];
    if (Object.keys(body).length === 1) return close();
    if (body.fullName === "") return toast.error("Owner name cannot be empty.");
    if (body.enabled === false && !window.confirm(`Turn off sign-in for ${p.name}? They are signed out at once.`)) return undefined;
    try {
      await update(body).unwrap();
      toast.show(extra.linkToMe ? `${p.name} now works under you.` : "Saved.");
      close();
    } catch (e) {
      toast.error(e);
    }
    return undefined;
  };

  const st = f.enabled ? f.partnerStatus : "Disabled";
  // <main> (around the whole CRM) has a transform, which traps position:fixed — render into <body>.
  const host = document.body;
  return createPortal(
    <div className={`dx-drawer-wrap${closing ? " out" : ""}`} role="presentation" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <aside className="dx-drawer" role="dialog" aria-modal="true" aria-label={`Manage ${p.name}`}>
        <header className="dx-dr-head">
          <Avatar name={p.name} size={54} />
          <div>
            <h3>{p.name}</h3>
            <span className="dx-dr-sub">
              <i style={{ background: STATUS_COLORS[st] }} />
              {st} · {ago(p.lastLoginAt)}
            </span>
          </div>
          <button type="button" className="dx-x" aria-label="Close" onClick={close}><X size={18} /></button>
        </header>

        <div className="dx-dr-body">
          <div className="dx-dr-stats">
            <div><b>{num(stats.referred)}</b><span>Referred</span></div>
            <div><b>{num(stats.admitted)}</b><span>Admitted</span></div>
            <div><b>{stats.collected === null ? "—" : inrShort(stats.collected)}</b><span>Collected</span></div>
          </div>

          <div className="dx-dr-meta">
            <span><Mail size={14} />{p.email}</span>
            <span><MapPin size={14} />{[p.district, p.state].filter(Boolean).join(", ") || "No district"}</span>
            <span><ShieldCheck size={14} />Joined {dayY(p.joinedAt)}</span>
          </div>

          {!p.linked && (
            <div className="dx-link-box">
              <Link2 size={18} />
              <div>
                <b>Not linked to you yet</b>
                <span>Link this franchisee so their referrals count under you.</span>
              </div>
              <button type="button" className="dx-btn dx-gold" disabled={isLoading} onClick={() => save({ linkToMe: true })}>Link to me</button>
            </div>
          )}

          <div className="dx-fld">
            <label htmlFor="mf-b"><Building2 size={14} />Business name</label>
            <input id="mf-b" value={f.businessName} onChange={set("businessName")} placeholder="e.g. CLC Kanpur Centre" maxLength={120} />
          </div>
          <div className="dx-fld">
            <label htmlFor="mf-o"><UserRound size={14} />Owner name</label>
            <input id="mf-o" value={f.fullName} onChange={set("fullName")} maxLength={120} />
          </div>
          <div className="dx-fld2">
            <div className="dx-fld">
              <label htmlFor="mf-p"><Phone size={14} />Phone</label>
              <input id="mf-p" value={f.phone} onChange={set("phone")} inputMode="tel" maxLength={15} placeholder="10-digit mobile" />
            </div>
            <div className="dx-fld">
              <label htmlFor="mf-d"><MapPin size={14} />District</label>
              <select id="mf-d" value={f.district} onChange={set("district")}>
                <option value="">Not set</option>
                {f.district && !list.includes(f.district) && <option>{f.district}</option>}
                {list.map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>
          </div>

          <div className="dx-fld">
            <span className="dx-fl">Status</span>
            <div className="dx-seg-ctl" role="radiogroup" aria-label="Status">
              {STATUSES.map((s) => (
                <button key={s} type="button" role="radio" aria-checked={f.partnerStatus === s} className={f.partnerStatus === s ? "on" : ""} style={{ "--sc": STATUS_COLORS[s] }} onClick={() => setF((v) => ({ ...v, partnerStatus: s }))}>
                  <i />{s}
                </button>
              ))}
            </div>
          </div>

          <button type="button" className={`dx-toggle${f.enabled ? " on" : ""}`} role="switch" aria-checked={f.enabled} onClick={() => setF((v) => ({ ...v, enabled: !v.enabled }))}>
            <span className="dx-sw"><i /></span>
            <span>
              <b>{f.enabled ? "Sign-in allowed" : "Sign-in turned off"}</b>
              <small>{f.enabled ? "They can log in to their dashboard." : "They are signed out and cannot log in."}</small>
            </span>
          </button>

          <Link className="dx-dr-link" to={`/account/tracking?franchisee=${p.id}`}>View this franchisee's candidates →</Link>
        </div>

        <footer className="dx-dr-foot">
          <span>{changed.length ? `${changed.length} change${changed.length === 1 ? "" : "s"} not saved` : "No changes"}</span>
          <button type="button" className="dx-btn" onClick={close}>Cancel</button>
          <button type="button" className="dx-btn dx-pri" disabled={isLoading || !changed.length} onClick={() => save()}>{isLoading ? "Saving…" : "Save changes"}</button>
        </footer>
      </aside>
    </div>,
    host
  );
}
