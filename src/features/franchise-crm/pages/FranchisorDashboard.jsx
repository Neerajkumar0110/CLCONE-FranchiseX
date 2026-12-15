// Franchisor dashboard — GET /dashboard/franchisor (state overview + own detail)
import { useState } from "react";
import { Link } from "react-router-dom";
import { useGetDashboardQuery } from "../../../store/api/crmApi";
import { Badge, Empty, ErrorBox, HBars, Kpi, Loading, MoreLink, Page, inrShort, num, signed } from "../kit";

const MINE = { background: "#f3fbf8" };

export default function FranchisorDashboard() {
  const [state, setState] = useState("");
  const [who, setWho] = useState("");
  const { data: d, error, refetch } = useGetDashboardQuery({ role: "franchisor", state });
  const k = d?.kpis;
  const rows = d ? (who === "Unassigned" ? [] : d.allocation.filter((a) => !who || a.id === who)) : [];
  const showUnassigned = d && d.unassigned.length && (!who || who === "Unassigned");

  return (
    <Page crumb="Franchisor Dashboard">
      <div className="cr-hrow">
        <div>
          <h1 className="cr-ttl">{d?.state ? `${d.state} — state overview` : "State overview"}</h1>
          <p className="cr-sub">
            {k
              ? k.myDistricts
                ? `You manage ${num(k.myDistricts)} of ${num(k.districtsInState)} districts. ${d.sole ? "You are the only franchisor here, so you see every district." : `The state has ${num(k.franchisorsInState)} franchisors, so you see the state totals and your own detail.`}`
                : "No district is assigned to you yet. CLC will assign your districts."
              : "Loading…"}
          </p>
        </div>
        <div className="cr-acts">
          {d?.states?.length > 1 && (
            <>
              <label htmlFor="fst" className="cr-sr">State</label>
              <select id="fst" className="cr-sel" value={state || d.state} onChange={(e) => setState(e.target.value)}>
                {d.states.map((s) => <option key={s}>{s}</option>)}
              </select>
            </>
          )}
          <Link to="/account/districts" className="cr-btn">District allocation</Link>
          <Link to="/account/referral-form" className="cr-btn cr-p">Refer a candidate</Link>
        </div>
      </div>

      <div style={{ display: "flex", gap: "12px", alignItems: "flex-start", padding: "12px 14px", borderRadius: "12px", background: "#e8eefd", border: "1px solid #b9c8f6", fontSize: "13px", color: "#1e3a8a" }}>
        <span><b>How visibility works:</b> a franchisor who is alone in a state sees every district of that state. Where a state has several franchisors, each sees state totals and the allocation map, but franchisee and money detail only for their own districts.</span>
      </div>

      <ErrorBox error={error} onRetry={refetch} />
      {!d && !error && <Loading rows={6} />}
      {k && (
        <div className="cr-k">
          <Kpi label="Districts in state" value={num(k.districtsInState)} note={`${num(k.assignedInState)} assigned · ${num(k.unassignedInState)} open`} tone="n" />
          <Kpi label="Franchisors in state" value={num(k.franchisorsInState)} note={`You: ${num(k.myDistricts)} districts`} tone="n" />
          <Kpi label="Your franchisees" value={num(k.myFranchisees)} note={`${signed(k.myFranchiseesThisMonth)} this month`} />
          <Kpi label="Candidates referred (you)" value={num(k.referredMe)} note={`State: ${num(k.referredState)}`} tone="n" />
          <Kpi label="Admissions (you)" value={num(k.admissionsMe)} note={`State: ${num(k.admissionsState)}`} tone="n" />
          <Kpi label="Your revenue" value={inrShort(k.revenue)} note={`${inrShort(k.pending)} pending`} tone="w" />
        </div>
      )}

      {d && (
        <>
          <section className="cr-cd">
            <div className="cr-ch">
              <h2>Who manages which district</h2>
              <div className="cr-acts">
                <label htmlFor="fx" className="cr-sr">Filter franchisor</label>
                <select id="fx" className="cr-sel" value={who} onChange={(e) => setWho(e.target.value)}>
                  <option value="">All franchisors</option>
                  {d.allocation.map((a) => <option key={a.id} value={a.id}>{a.name}{a.mine ? " (you)" : ""}</option>)}
                  <option value="Unassigned">Unassigned</option>
                </select>
                <MoreLink to="/account/districts">Open allocation →</MoreLink>
              </div>
            </div>
            <div className="cr-tw">
              <table className="cr-tbl">
                <thead><tr><th scope="col" style={{ width: "22%" }}>Franchisor</th><th scope="col" style={{ width: "34%" }}>Districts</th><th scope="col" style={{ width: "11%" }} className="cr-num">Franchisees</th><th scope="col" style={{ width: "11%" }} className="cr-num">Referred</th><th scope="col" style={{ width: "10%" }} className="cr-num">Admitted</th><th scope="col" style={{ width: "12%" }} className="cr-num">Revenue</th></tr></thead>
                <tbody>
                  {rows.map((a) => {
                    const s = a.mine ? MINE : undefined;
                    return (
                      <tr key={a.id}>
                        <td style={s}><b>{a.name}</b>{a.mine && <span className="cr-sm2">You</span>}</td>
                        <td style={s}>{a.districts.join(", ")}</td>
                        <td className="cr-num" style={s}>{num(a.franchisees)}</td>
                        <td className="cr-num" style={s}>{num(a.referred)}</td>
                        <td className="cr-num" style={s}>{num(a.admitted)}</td>
                        <td className="cr-num" style={s}>{a.revenue === null ? <span className="cr-lock">Hidden</span> : <b>{inrShort(a.revenue)}</b>}</td>
                      </tr>
                    );
                  })}
                  {showUnassigned ? (
                    <tr>
                      <td><b style={{ color: "#b54708" }}>Unassigned</b></td>
                      <td>{d.unassigned.slice(0, 7).join(", ")}{d.unassigned.length > 7 ? ` + ${d.unassigned.length - 7} more` : ""}</td>
                      <td className="cr-num">—</td><td className="cr-num">—</td><td className="cr-num">—</td><td className="cr-num">—</td>
                    </tr>
                  ) : null}
                  {!rows.length && !showUnassigned && <Empty cols={6}>No records match these filters.</Empty>}
                </tbody>
              </table>
            </div>
          </section>

          <div className="cr-gx">
            <section className="cr-cd">
              <div className="cr-ch"><h2>Your franchisees</h2><MoreLink to="/account/partners/franchisee">All {num(d.franchisees.length)} →</MoreLink></div>
              <div className="cr-tw">
                <table className="cr-tbl" style={{ minWidth: "620px" }}>
                  <thead><tr><th scope="col" style={{ width: "30%" }}>Franchisee</th><th scope="col" style={{ width: "16%" }}>District</th><th scope="col" style={{ width: "13%" }} className="cr-num">Referred</th><th scope="col" style={{ width: "13%" }} className="cr-num">Admitted</th><th scope="col" style={{ width: "14%" }} className="cr-num">Collected</th><th scope="col" style={{ width: "14%" }}>Status</th></tr></thead>
                  <tbody>
                    {d.franchisees.slice(0, 6).map((f) => (
                      <tr key={f.id}><td><b>{f.name}</b><span className="cr-sm2">{f.owner}</span></td><td>{f.district || "—"}</td><td className="cr-num">{num(f.referred)}</td><td className="cr-num">{num(f.admitted)}</td><td className="cr-num">{inrShort(f.collected)}</td><td><Badge>{f.status}</Badge></td></tr>
                    ))}
                    {!d.franchisees.length && <Empty cols={6}>No franchisee yet. Franchisees who sign up in your districts appear here.</Empty>}
                  </tbody>
                </table>
              </div>
            </section>
            <section className="cr-cd" aria-label="Admissions by your districts">
              <div className="cr-ch"><h2>Your districts</h2><span>Admissions</span></div>
              <HBars rows={d.myDistricts.map((x) => ({ label: x.district, value: x.admissions }))} empty="No district assigned yet." />
              {d.myDistricts.filter((x) => !x.hasFranchisee).length > 0 && (
                <p style={{ margin: "10px 0 0", fontSize: "12px", color: "#5b6b79" }}>
                  {d.myDistricts.filter((x) => !x.hasFranchisee).map((x) => x.district).join(", ")} {d.myDistricts.filter((x) => !x.hasFranchisee).length === 1 ? "has" : "have"} no franchisee yet. Add one to start referrals there.
                </p>
              )}
            </section>
          </div>
        </>
      )}
    </Page>
  );
}
