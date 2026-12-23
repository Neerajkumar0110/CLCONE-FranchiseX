// Referral Tracking / Candidates / My Admissions — GET /candidates (scoped by role)
import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { useGetCandidateQuery, useGetCandidatesQuery, useGetStateDistrictsQuery, useGetStatesQuery } from "../../../store/api/crmApi";
import { useAuth } from "../../../store/hooks";
import { Badge, Empty, ErrorBox, Head, MoreLink, Page, Pager, PayBadge, day, num, query, useDownload, useToast } from "../kit";
import { isAdminRole, roleOf } from "../roles";

const CHIP_ON = { background: "#0f766e", borderColor: "#0f766e", color: "#fff" };
const FLOW = ["New Referral", "Under Review", "Documents Pending", "Verification Pending", "Approved", "Admission in Progress", "Admitted", "Payment Pending", "Payment Completed"];
const TYPES = [["", "All referral types"], ["franchisor", "Franchisor"], ["franchisee", "Franchisee"], ["collaborator", "Collaborator"], ["admin", "CLC team"]];
// referrer / franchisee / franchisor come from "Referrals" links on the partner screens
const FIELDS = ["q", "stage", "type", "state", "district", "division", "since", "sort", "referrer", "franchisee", "franchisor"];

function Timeline({ id }) {
  const { data: c, isFetching } = useGetCandidateQuery(id);
  if (!c) return <section className="cr-cd" aria-busy="true"><div className="cr-ch"><h2>Timeline</h2><span>Loading…</span></div></section>;
  const reached = new Set(c.timeline.map((t) => t.stage));
  if (c.payStatus) reached.add("Payment Pending");
  if (c.payStatus === "Payment Completed") reached.add("Payment Completed");
  const nowStage = c.payStatus || c.stage;
  const days = Math.max(0, Math.floor((Date.now() - new Date(c.stageAt).getTime()) / 86400000));
  const at = (s) => c.timeline.filter((t) => t.stage === s).at(-1)?.at;
  const stuck = c.stage !== "Admitted" && c.stage !== "Rejected" && days >= 7;
  const events = c.timeline.slice(-3).reverse();
  return (
    <section className="cr-cd" aria-busy={isFetching}>
      <div className="cr-ch">
        <h2>Timeline · {c.name} <span className="cr-mask" style={{ fontWeight: 500, color: "#5b6b79", fontSize: "13px" }}>{c.code}</span></h2>
        <MoreLink to={`/account/candidate/${c.id}`}>Open candidate →</MoreLink>
      </div>
      <div style={{ overflowX: "auto" }}>
        <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(10, minmax(96px, 1fr))", minWidth: "1000px" }}>
          {FLOW.map((s, i) => {
            const done = reached.has(s) && s !== nowStage;
            const now = s === nowStage;
            const circle = now
              ? { background: "#fff", color: c.stage === "Documents Pending" ? "#b42318" : "#0f766e", border: `2px solid ${c.stage === "Documents Pending" ? "#b42318" : "#0f766e"}`, boxShadow: `0 0 0 4px ${c.stage === "Documents Pending" ? "#fdecea" : "#ccebe6"}` }
              : done
                ? { background: "#0f766e", color: "#fff" }
                : { background: "#f1f5f9", border: "2px solid #cfd8e1", color: "#5b6b79" };
            return (
              <li key={s} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", textAlign: "center", fontSize: "11.5px", color: done || now ? "#0f1e2b" : "#5b6b79" }}>
                <i style={{ width: "28px", height: "28px", borderRadius: "50%", display: "grid", placeItems: "center", fontStyle: "normal", fontWeight: 700, ...circle }}>{done ? "✓" : i + 1}</i>
                {done || now ? <b style={now && c.stage === "Documents Pending" ? { color: "#b42318" } : undefined}>{s}</b> : s}
                {(done || now) && <span style={{ color: "#5b6b79" }}>{now ? `Now · ${days} day${days === 1 ? "" : "s"}` : day(at(s))}</span>}
              </li>
            );
          })}
          <li style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", textAlign: "center", fontSize: "11.5px", color: c.stage === "Rejected" ? "#b42318" : "#5b6b79" }}>
            <i style={{ width: "28px", height: "28px", borderRadius: "50%", background: c.stage === "Rejected" ? "#b42318" : "#fff", color: c.stage === "Rejected" ? "#fff" : undefined, border: c.stage === "Rejected" ? 0 : "2px dashed #cfd8e1", display: "grid", placeItems: "center", fontStyle: "normal", fontWeight: 700 }}>✕</i>
            {c.stage === "Rejected" ? <b>Rejected</b> : "Rejected"}
            <span>{c.stage === "Rejected" ? c.rejectReason : "(only if it fails)"}</span>
          </li>
        </ol>
      </div>
      <div className="cr-g3" style={{ marginTop: "16px", gap: "14px" }}>
        {events.map((e, i) => (
          <div key={i} style={{ padding: "12px", borderRadius: "10px", background: "#f8fafc" }}>
            <b style={{ fontSize: "13px" }}>{day(e.at)} · {e.stage}</b>
            <span className="cr-sm2">{[e.by, e.note].filter(Boolean).join(": ") || "—"}</span>
          </div>
        ))}
        {stuck && (
          <div style={{ padding: "12px", borderRadius: "10px", background: "#fdecea" }}>
            <b style={{ fontSize: "13px", color: "#b42318" }}>Stuck {days} days</b>
            <span className="cr-sm2" style={{ color: "#7a271a" }}>No change in “{c.stage}” for {days} days.</span>
          </div>
        )}
      </div>
    </section>
  );
}

export default function ReferralTracking() {
  const { pathname } = useLocation();
  const admissions = pathname.endsWith("/admissions");
  const compact = pathname.endsWith("/candidates") || admissions;
  const { user } = useAuth();
  const role = roleOf(user);
  const [params, setParams] = useSearchParams();
  const f = useMemo(() => Object.fromEntries(FIELDS.map((k) => [k, params.get(k) || ""])), [params]);
  if (admissions && !f.stage) f.stage = "Admitted";
  // only blame the filters when the user has actually set one
  const filtered = FIELDS.some((k) => k !== "sort" && params.get(k));
  const emptyText = filtered ? "No records match these filters." : admissions ? "No records yet. Admitted candidates appear here." : "No records yet. Refer your first candidate.";
  const page = Number(params.get("page")) || 1;
  const setF = (patch) => {
    const next = new URLSearchParams(params);
    for (const [k, v] of Object.entries(patch)) v ? next.set(k, v) : next.delete(k);
    if (!("page" in patch)) next.delete("page");
    setParams(next, { replace: true });
  };
  const [q, setQ] = useState(f.q);
  useEffect(() => setQ(f.q), [f.q]);
  useEffect(() => {
    const t = setTimeout(() => q !== f.q && setF({ q }), 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);
  const { data: states } = useGetStatesQuery(undefined, { skip: !isAdminRole(role) });
  const { data: districts } = useGetStateDistrictsQuery(f.state, { skip: !f.state });
  const { data, error, isFetching, refetch } = useGetCandidatesQuery({ ...f, page, limit: 20 });
  const [sel, setSel] = useState("");
  const selected = sel && data?.items.some((c) => c.id === sel) ? sel : data?.items[0]?.id;
  const toast = useToast();
  const dl = useDownload(toast);
  const counts = data?.counts || {};
  const chips = [["", `All · ${num(counts.all || 0)}`], ...[...(data?.stages || []), ...(data?.payStatuses || [])].map((s) => [s, `${s} · ${num(counts[s] || 0)}`])];
  const title = admissions ? "My Admissions" : compact ? (isAdminRole(role) || role === "franchisor" ? "Candidate Management" : "My Candidates") : isAdminRole(role) || role === "franchisor" ? "Referral Tracking" : "My Referrals";
  const stateOptions = isAdminRole(role) ? (states || []).map((s) => s.state) : [...new Set((data?.items || []).map((c) => c.state).filter(Boolean))];

  return (
    <Page crumb={title}>
      <Head title={title} sub={admissions ? "Candidates who took admission." : compact ? "Every candidate you may see, with documents and payment status." : "Every submitted candidate, who referred them and where they are now."}>
        <label htmlFor="tq" className="cr-sr">Search</label>
        <input id="tq" className="cr-inp" style={{ minWidth: "220px" }} placeholder="Name, ID, email, district…" value={q} onChange={(e) => setQ(e.target.value)} />
        <button type="button" className="cr-btn" disabled={dl.busy} onClick={() => dl.run(`/candidates/export.csv${query(f)}`, "referrals.csv")}>{dl.busy ? "Exporting…" : "Export CSV"}</button>
        <Link to="/account/referral-form" className="cr-btn cr-p">Refer a candidate</Link>
      </Head>

      {!admissions && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }} aria-label="Filter by status">
          {chips.map(([v, label]) => (
            <button key={v || "all"} type="button" className="cr-btn cr-sm" aria-pressed={f.stage === v} onClick={() => setF({ stage: v })} style={f.stage === v ? CHIP_ON : undefined}>
              {label}
            </button>
          ))}
        </div>
      )}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}>
        {(isAdminRole(role) || role === "franchisor") && (
          <>
            <label htmlFor="t1" className="cr-sr">Referral type</label>
            <select id="t1" className="cr-sel" value={f.type} onChange={(e) => setF({ type: e.target.value })}>{TYPES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
          </>
        )}
        <label htmlFor="t2" className="cr-sr">State</label>
        <select id="t2" className="cr-sel" value={f.state} onChange={(e) => setF({ state: e.target.value, district: "" })}>
          <option value="">All states</option>
          {[...new Set([...stateOptions, f.state].filter(Boolean))].map((s) => <option key={s}>{s}</option>)}
        </select>
        <label htmlFor="t3" className="cr-sr">District</label>
        <select id="t3" className="cr-sel" value={f.district} onChange={(e) => setF({ district: e.target.value })} disabled={!f.state}>
          <option value="">{f.state ? "All districts" : "Pick a state first"}</option>
          {(districts || []).map((d) => <option key={d}>{d}</option>)}
        </select>
        <label htmlFor="t4" className="cr-sr">Division</label>
        <select id="t4" className="cr-sel" value={f.division} onChange={(e) => setF({ division: e.target.value })}>
          <option value="">B2C Internship + Training</option>
          <option value="B2C Internship">B2C Internship</option>
          <option value="Training">Training</option>
        </select>
        <label htmlFor="t5" className="cr-sr">Submitted</label>
        <select id="t5" className="cr-sel" value={f.since} onChange={(e) => setF({ since: e.target.value })}>
          <option value="">All time</option>
          <option value="30">Last 30 days</option>
          <option value="7">Last 7 days</option>
        </select>
        <label htmlFor="t6" className="cr-sr">Sort</label>
        <select id="t6" className="cr-sel" value={f.sort} onChange={(e) => setF({ sort: e.target.value })}>
          <option value="">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="name">Name A–Z</option>
        </select>
      </div>

      <ErrorBox error={error} onRetry={refetch} />
      <section className="cr-cd" style={{ padding: 0, overflow: "hidden" }}>
        <div className="cr-tw" style={{ border: 0, borderRadius: 0 }}>
          {compact ? (
            <table className="cr-tbl" aria-busy={isFetching}>
              <thead><tr><th scope="col" style={{ width: "13%" }}>Candidate ID</th><th scope="col" style={{ width: "20%" }}>Candidate</th><th scope="col" style={{ width: "20%" }}>Program</th><th scope="col" style={{ width: "12%" }}>Division</th><th scope="col" style={{ width: "13%" }}>Documents</th><th scope="col" style={{ width: "11%" }}>Status</th><th scope="col" style={{ width: "11%" }}>Payment</th></tr></thead>
              <tbody>
                {data?.items.map((c) => {
                  const docs = ["aadhaarFront", "aadhaarBack", "pan"].filter((k) => ["Uploaded", "Verified"].includes(c.docs[k].status)).length;
                  return (
                    <tr key={c.id}>
                      <td className="cr-mask">{c.code}</td>
                      <td><Link to={`/account/candidate/${c.id}`}><b>{c.name}</b></Link><span className="cr-sm2">{c.referrer.name} · {day(c.createdAt)}</span></td>
                      <td>{c.technology} · {c.durationMonths} mo</td>
                      <td>{c.division}</td>
                      <td>{docs}/3 uploaded</td>
                      <td><Badge>{c.stage}</Badge></td>
                      <td><PayBadge c={c} /></td>
                    </tr>
                  );
                })}
                {data && !data.items.length && <Empty cols={7}>{emptyText}</Empty>}
                {!data && !error && <Empty cols={7}>Loading…</Empty>}
              </tbody>
            </table>
          ) : (
            <table className="cr-tbl" style={{ minWidth: "1700px" }} aria-busy={isFetching}>
              <thead><tr>
                <th scope="col" style={{ width: "7%" }}>Candidate ID</th><th scope="col" style={{ width: "8%" }}>Candidate</th><th scope="col" style={{ width: "8%" }}>Referred by</th><th scope="col" style={{ width: "6%" }}>Type</th><th scope="col" style={{ width: "8%" }}>Franchisor</th><th scope="col" style={{ width: "8%" }}>Franchisee</th><th scope="col" style={{ width: "7%" }}>Collaborator</th><th scope="col" style={{ width: "6%" }}>State</th><th scope="col" style={{ width: "6%" }}>District</th><th scope="col" style={{ width: "6%" }}>Division</th><th scope="col" style={{ width: "9%" }}>Program</th><th scope="col" style={{ width: "5%" }}>Submitted</th><th scope="col" style={{ width: "5%" }}>Status</th><th scope="col" style={{ width: "4%" }}>Payment</th>
              </tr></thead>
              <tbody>
                {data?.items.map((c) => {
                  const s = c.id === selected ? { background: "#f3fbf8" } : undefined;
                  return (
                    <tr key={c.id} onClick={() => setSel(c.id)} style={{ cursor: "pointer" }}>
                      <td className="cr-mask" style={s}>{c.code}</td>
                      <td style={s}><Link to={`/account/candidate/${c.id}`} onClick={(e) => e.stopPropagation()}><b>{c.name}</b></Link></td>
                      <td style={s}>{c.referrer.name}</td>
                      <td style={{ ...s, textTransform: "capitalize" }}>{c.referrer.type === "admin" ? "CLC team" : c.referrer.type}</td>
                      <td style={s}>{c.franchisor || "—"}</td>
                      <td style={s}>{c.franchisee || "—"}</td>
                      <td style={s}>{c.collaborator || "—"}</td>
                      <td style={s}>{c.state || "—"}</td>
                      <td style={s}>{c.district || "—"}</td>
                      <td style={s}>{c.division === "Training" ? "Training" : "B2C"}</td>
                      <td style={s}>{c.technology} · {c.durationMonths}m</td>
                      <td style={s}>{day(c.createdAt)}</td>
                      <td style={s}><Badge>{c.stage}</Badge></td>
                      <td style={s}><PayBadge c={c} /></td>
                    </tr>
                  );
                })}
                {data && !data.items.length && <Empty cols={14}>{emptyText}</Empty>}
                {!data && !error && <Empty cols={14}>Loading…</Empty>}
              </tbody>
            </table>
          )}
        </div>
        {data && (
          <div style={{ padding: "0 16px 14px" }}>
            <Pager page={data.page} limit={data.limit} total={data.total} onPage={(p) => setF({ page: String(p) })} note={compact ? undefined : "scroll sideways for all columns"} />
          </div>
        )}
      </section>
      {!compact && selected && <Timeline id={selected} />}
      {toast.node}
    </Page>
  );
}
