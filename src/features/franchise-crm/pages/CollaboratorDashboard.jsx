// Collaborator dashboard — GET /dashboard/collaborator, PATCH /me (profile)
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useGetDashboardQuery, useGetStateDistrictsQuery, useGetStatesQuery } from "../../../store/api/crmApi";
import { useAuth } from "../../../store/hooks";
import { Badge, Empty, ErrorBox, Kpi, Loading, Page, day, dayY, inr, monthLabel, num, signed, useToast } from "../kit";
import { errorText, useGetMyReferralLinkQuery } from "../../../store/api/franchisexApi";

const TYPES = [
  ["business", "Business owner", "I run my own institute or shop"],
  ["freelancer", "Freelancer / professional", "Trainer, counsellor, consultant"],
  ["partner", "Existing partner", "Already works with CLC"],
];

export function ReferralLinkCard() {
  // GET /me/referral-link creates the personal link on first use
  const { data: link, error } = useGetMyReferralLinkQuery();
  const toast = useToast();
  if (error) return <ErrorBox error={error} />;
  const url = link ? `${window.location.origin}/referral/${link.code}` : "";
  return (
    <section className="cr-cd">
      <div className="cr-ch"><h2>Your referral link</h2></div>
      {link ? (
        <>
          <div style={{ display: "flex", gap: "8px" }}>
            <label htmlFor="lnk" className="cr-sr">Referral link</label>
            <input id="lnk" className="cr-inp cr-ro cr-mask" value={url} readOnly onFocus={(e) => e.target.select()} />
            <button
              type="button"
              className="cr-btn cr-p"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(url);
                  toast.show("Link copied.");
                } catch {
                  toast.error("Copy failed. Select the link and copy it.");
                }
              }}
            >
              Copy
            </button>
          </div>
          <p className="cr-hint">{num(link.clicks)} visit{Number(link.clicks) === 1 ? "" : "s"} through this link.</p>
        </>
      ) : (
        <Loading rows={1} />
      )}
      {toast.node}
    </section>
  );
}

export function PayoutsCard({ d }) {
  return (
    <section className="cr-cd" id="payouts">
      <div className="cr-ch"><h2>Payouts</h2><span>{d.payoutBank ? `${d.payoutBank.bankName} ${d.payoutBank.account}` : "No payout bank yet"}</span></div>
      {d.payouts.map((p) => {
        const [y, m] = p.month.split("-");
        const label = new Date(Number(y), Number(m) - 1, 1).toLocaleString("en-IN", { month: "short", year: "numeric" });
        const shortLabel = monthLabel(label);
        return (
          <div className="cr-kv2" key={p.month}>
            <span>{shortLabel} · {p.count} admission{p.count === 1 ? "" : "s"}</span>
            <b style={{ color: p.due ? "#b54708" : "#0b7a55" }}>{p.due ? `${inr(p.due)} due ${day(p.dueOn)}` : `${inr(p.paid)} paid`}</b>
          </div>
        );
      })}
      {!d.payouts.length && <Empty>No payouts yet. You earn {inr(d.perAdmission)} for every admission.</Empty>}
    </section>
  );
}

function ProfileCard({ d }) {
  const { updateProfile } = useAuth();
  const toast = useToast();
  const [edit, setEdit] = useState(false);
  const [busy, setBusy] = useState(false);
  const [f, setF] = useState({});
  const [errors, setErrors] = useState({});
  const p = d.profile;
  useEffect(() => {
    setF({ collabType: p.collabType, businessName: p.name, existingWork: p.existingWork, gstin: p.gstin, state: p.state, district: p.district, bankName: "", holder: "", account: "", ifsc: "" });
  }, [p.collabType, p.name, p.existingWork, p.gstin, p.state, p.district]);
  const { data: states } = useGetStatesQuery(undefined, { skip: !edit });
  const { data: districts } = useGetStateDistrictsQuery(f.state, { skip: !edit || !f.state });
  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value, ...(k === "state" ? { district: "" } : {}) }));
  const save = async () => {
    setBusy(true);
    setErrors({});
    const body = { collabType: f.collabType, businessName: f.businessName, existingWork: f.existingWork, gstin: f.gstin };
    if (f.state !== p.state || f.district !== p.district) Object.assign(body, { state: f.state, district: f.district });
    // any bank field filled: send all four so the server can show what is missing
    if (f.bankName || f.holder || f.account || f.ifsc) {
      const missing = Object.entries({ bankName: "bank name", holder: "account holder", account: "account number", ifsc: "IFSC" }).filter(([k]) => !String(f[k]).trim());
      if (missing.length) {
        setErrors(Object.fromEntries(missing.map(([k, label]) => [`payoutBank.${k}`, `Enter the ${label}.`])));
        setBusy(false);
        return;
      }
      body.payoutBank = { bankName: f.bankName, holder: f.holder, account: f.account, ifsc: f.ifsc };
    }
    try {
      await updateProfile(body);
      setEdit(false);
      toast.show("Profile saved.");
    } catch (e) {
      setErrors(e.errors || {});
      toast.error(e);
    } finally {
      setBusy(false);
    }
  };
  const ro = !edit;
  return (
    <section className="cr-cd">
      <div className="cr-ch">
        <h2>Collaboration profile</h2>
        <div className="cr-acts">
          <Badge kind={p.status}>{p.status === "Active" ? "Verified" : p.status}</Badge>
          {edit ? (
            <>
              <button type="button" className="cr-btn cr-sm" onClick={() => setEdit(false)}>Cancel</button>
              <button type="button" className="cr-btn cr-sm cr-p" disabled={busy} onClick={save}>{busy ? "Saving…" : "Save profile"}</button>
            </>
          ) : (
            <button type="button" className="cr-btn cr-sm" onClick={() => setEdit(true)}>Edit profile</button>
          )}
        </div>
      </div>
      <fieldset style={{ border: 0, padding: 0, margin: "0 0 16px" }} disabled={ro}>
        <legend className="cr-lbl">I collaborate as</legend>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "10px" }}>
          {TYPES.map(([v, title, sub]) => (
            <label key={v} htmlFor={`ct-${v}`} className="cr-rc" style={{ display: "flex", gap: "10px", alignItems: "flex-start", padding: "12px", borderRadius: "12px", cursor: ro ? "default" : "pointer" }}>
              <input id={`ct-${v}`} type="radio" name="ctype" checked={f.collabType === v} onChange={() => setF((x) => ({ ...x, collabType: v }))} style={{ accentColor: "#0f766e", marginTop: "2px" }} />
              <span><b style={{ fontSize: "13.5px" }}>{title}</b><span className="cr-sm2">{sub}</span></span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="cr-f3">
        <div><label className="cr-lbl" htmlFor="bn">Business name</label><input id="bn" className="cr-inp" readOnly={ro} value={f.businessName || ""} onChange={set("businessName")} /></div>
        <div><label className="cr-lbl" htmlFor="cp">Contact person</label><input id="cp" className="cr-inp cr-ro" readOnly value={p.contact} /><div className="cr-hint">Change it in My profile.</div></div>
        {edit ? (
          <div>
            <label className="cr-lbl" htmlFor="ct">State / district</label>
            <div style={{ display: "flex", gap: "6px" }}>
              <select id="ct" className="cr-inp" value={f.state || ""} onChange={set("state")}><option value="">State</option>{(states || []).map((s) => <option key={s.state}>{s.state}</option>)}</select>
              <label htmlFor="ctd" className="cr-sr">District</label>
              <select id="ctd" className="cr-inp" value={f.district || ""} onChange={set("district")}><option value="">District</option>{(districts || []).map((x) => <option key={x}>{x}</option>)}</select>
            </div>
            {errors.district && <div className="cr-hint" style={{ color: "#b42318" }}>{errors.district}</div>}
          </div>
        ) : (
          <div><label className="cr-lbl" htmlFor="ct">City / district</label><input id="ct" className="cr-inp cr-ro" readOnly value={[p.district, p.state].filter(Boolean).join(", ")} /></div>
        )}
        <div><label className="cr-lbl" htmlFor="wk">Your existing work</label><input id="wk" className="cr-inp" readOnly={ro} value={f.existingWork || ""} onChange={set("existingWork")} placeholder="e.g. Coding classes, 120 students" /></div>
        <div><label className="cr-lbl" htmlFor="gs">GSTIN (optional)</label><input id="gs" className="cr-inp" readOnly={ro} value={f.gstin || ""} onChange={set("gstin")} />{errors.gstin && <div className="cr-hint" style={{ color: "#b42318" }}>{errors.gstin}</div>}</div>
        <div><label className="cr-lbl" htmlFor="bk">Payout bank account</label><input id="bk" className="cr-inp cr-ro cr-mask" readOnly value={d.payoutBank ? `${d.payoutBank.bankName} · ${d.payoutBank.account}` : "Not added"} /><div className="cr-hint">Change needs re-verification.</div></div>
      </div>
      {edit && (
        <div className="cr-f3" style={{ marginTop: "14px", paddingTop: "14px", borderTop: "1px solid #eef2f6" }}>
          <div><label className="cr-lbl" htmlFor="pbn">New payout bank name</label><input id="pbn" className="cr-inp" value={f.bankName} onChange={set("bankName")} />{errors["payoutBank.bankName"] && <div className="cr-hint" style={{ color: "#b42318" }}>{errors["payoutBank.bankName"]}</div>}</div>
          <div><label className="cr-lbl" htmlFor="pah">Account holder</label><input id="pah" className="cr-inp" value={f.holder} onChange={set("holder")} />{errors["payoutBank.holder"] && <div className="cr-hint" style={{ color: "#b42318" }}>{errors["payoutBank.holder"]}</div>}</div>
          <div><label className="cr-lbl" htmlFor="pac">Account number</label><input id="pac" className="cr-inp" inputMode="numeric" autoComplete="off" value={f.account} onChange={set("account")} />{errors["payoutBank.account"] && <div className="cr-hint" style={{ color: "#b42318" }}>{errors["payoutBank.account"]}</div>}</div>
          <div><label className="cr-lbl" htmlFor="pif">IFSC</label><input id="pif" className="cr-inp" value={f.ifsc} onChange={set("ifsc")} />{errors["payoutBank.ifsc"] && <div className="cr-hint" style={{ color: "#b42318" }}>{errors["payoutBank.ifsc"]}</div>}</div>
        </div>
      )}
      {toast.node}
    </section>
  );
}

export default function CollaboratorDashboard() {
  const { data: d, error, refetch } = useGetDashboardQuery({ role: "collaborator" });
  const k = d?.kpis;
  return (
    <Page crumb="Collaborator Dashboard">
      <div className="cr-hrow">
        <div>
          <h1 className="cr-ttl">{d?.profile.name || "Collaborator"}</h1>
          <p className="cr-sub">{d ? [d.profile.existingWork, d.profile.district, `collaborating with CLC since ${dayY(d.profile.since)}`, `contact ${d.profile.contact}`].filter(Boolean).join(" · ") : "Loading…"}</p>
        </div>
        <div className="cr-acts"><Link to="/account/referral-form" className="cr-btn cr-p">Refer a candidate</Link></div>
      </div>
      <ErrorBox error={error} onRetry={refetch} />
      {!d && !error && <Loading rows={6} />}
      {k && (
        <div className="cr-k4">
          <Kpi label="My referrals" value={num(k.referrals)} note={`${signed(k.referralsThisMonth)} this month`} />
          <Kpi label="Admitted" value={num(k.admitted)} note={`${k.conversion}% conversion`} tone="n" />
          <Kpi label="Earnings to date" value={inr(k.earned)} note={`${inr(d.perAdmission)} per admission`} tone="n" />
          <Kpi label="Pending payout" value={inr(k.pending)} note={k.nextPayout ? `Paid on ${day(k.nextPayout)}` : "Nothing pending"} tone="w" />
        </div>
      )}
      {d && (
        <>
          <div className="cr-gx">
            <section className="cr-cd">
              <div className="cr-ch"><h2>My referrals</h2><span>Only candidates you referred</span></div>
              <div className="cr-tw">
                <table className="cr-tbl" style={{ minWidth: "640px" }}>
                  <thead><tr><th scope="col" style={{ width: "26%" }}>Candidate</th><th scope="col" style={{ width: "28%" }}>Program</th><th scope="col" style={{ width: "22%" }}>Status</th><th scope="col" style={{ width: "24%" }} className="cr-num">Your earning</th></tr></thead>
                  <tbody>
                    {d.items.slice(0, 8).map((c) => (
                      <tr key={c.id}>
                        <td><Link to={`/account/candidate/${c.id}`}><b>{c.name}</b></Link><span className="cr-sm2">{c.code} · {day(c.createdAt)}</span></td>
                        <td>{c.program ? `${c.program.split(" — ")[0]} · ` : ""}{c.durationMonths} mo</td>
                        <td><Badge>{c.stage}</Badge></td>
                        <td className="cr-num">
                          {c.incentive?.status ? (
                            <>
                              <b>{inr(c.incentive.amount)}</b>
                              <span className="cr-sm2">{c.incentive.status === "Paid" ? `Paid ${day(c.incentive.paidAt)}` : "Pending payout"}</span>
                            </>
                          ) : (
                            <span style={{ color: "#5b6b79" }}>{c.stage === "Rejected" ? "—" : "After admission"}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                    {!d.items.length && <Empty cols={4}>No referrals yet. Refer your first candidate.</Empty>}
                  </tbody>
                </table>
              </div>
            </section>
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <ReferralLinkCard />
              <PayoutsCard d={d} />
            </div>
          </div>
          <ProfileCard d={d} />
        </>
      )}
    </Page>
  );
}

export { errorText };
