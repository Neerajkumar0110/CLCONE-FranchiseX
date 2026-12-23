// Franchise Dashboard (Admin / Super Admin) — GET /dashboard/admin?state&division
import { useState } from "react";
import { Link } from "react-router-dom";
import { useGetDashboardQuery, useGetStatesQuery } from "../../../store/api/crmApi";
import { monthLabel, Badge, Bars, Empty, ErrorBox, Head, HBars, Kpi, Loading, MoreLink, Page, inrShort, num, pct, query, signed, useDownload, useToast } from "../kit";

const FUNNEL = ["#5fb3aa", "#3f9a91", "#1f857b", "#0f766e", "#0b4f49"];

export default function MainDashboard() {
  const [f, setF] = useState({ state: "", division: "" });
  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value }));
  const { data: states } = useGetStatesQuery();
  const { data: d, error, isFetching, refetch } = useGetDashboardQuery({ role: "admin", ...f });
  const toast = useToast();
  const dl = useDownload(toast);
  const k = d?.kpis;
  const delta = k ? k.referralsThisMonth - k.referralsLastMonth : 0;
  const dropAt = d ? d.funnel.slice(1).reduce((best, s, i) => (d.funnel[i].value - s.value > best.n ? { n: d.funnel[i].value - s.value, at: `${d.funnel[i].label} → ${s.label}` } : best), { n: -1, at: "" }) : null;

  return (
    <Page crumb="Franchise Dashboard">
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "14px" }}>
        <div>
          <h1 className="cr-ttl">Franchise Dashboard</h1>
          <p className="cr-sub">Referrals, admissions and fees {f.state ? `in ${f.state}` : "across every state"}. Live figures.</p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}>
          <label htmlFor="st" style={{ fontSize: "12px", fontWeight: 600, color: "#5b6b79" }}>State</label>
          <select id="st" className="cr-sel" value={f.state} onChange={set("state")}>
            <option value="">All states</option>
            {(states || []).map((s) => (
              <option key={s.state} value={s.state}>{s.state}</option>
            ))}
          </select>
          <label htmlFor="dv" style={{ fontSize: "12px", fontWeight: 600, color: "#5b6b79" }}>Division</label>
          <select id="dv" className="cr-sel" value={f.division} onChange={set("division")}>
            <option value="">B2C Internship + Training</option>
            <option value="B2C Internship">B2C Internship</option>
            <option value="Training">Training</option>
          </select>
          <button type="button" className="cr-btn" disabled={dl.busy} onClick={() => dl.run(`/candidates/export.csv${query(f)}`, "referrals.csv")}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" /></svg>
            {dl.busy ? "Exporting…" : "Export"}
          </button>
          <Link to="/account/referral-form" className="cr-btn cr-p">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8M19 8v6M22 11h-6" /></svg>
            Refer a candidate
          </Link>
        </div>
      </div>

      <ErrorBox error={error} onRetry={refetch} />
      {!d && !error && <Loading rows={6} />}
      {k && (
        <div className="cr-k" aria-busy={isFetching}>
          <Kpi label="Total referrals" value={num(k.referrals)} note={`${signed(delta)} vs last month`} />
          <Kpi label="Total candidates" value={num(k.candidates)} note={`${pct(k.candidates, k.referrals)}% of referrals`} tone="n" />
          <Kpi label="New referrals today" value={num(k.newToday)} note={`${signed(k.newToday - k.newYesterday)} vs yesterday`} />
          <Kpi label="Total admissions" value={num(k.admissions)} note={`${k.conversion}% conversion`} tone="n" />
          <Kpi label="Pending verification" value={num(k.pendingVerification)} note={`${num(k.verificationOld)} older than 3 days`} tone="w" />
          <Kpi label="Documents pending" value={num(k.documentsPending)} note={`PAN missing in ${num(k.panMissing)}`} tone="r" />
          <Kpi label="Total fees" value={inrShort(k.totalFees)} note={`${num(k.admissions)} admissions`} tone="n" />
          <Kpi label="Fees collected" value={inrShort(k.collected)} note={`${pct(k.collected, k.totalFees)}% of total`} />
          <Kpi label="Outstanding fees" value={inrShort(k.outstanding)} note={`${inrShort(k.dueThisMonth)} due this month`} tone="w" />
          <Kpi label="Active franchisors" value={num(k.activeFranchisors)} note={`in ${num(k.franchisorStates)} states · ${num(k.franchisors)} accounts`} tone="n" />
          <Kpi label="Active franchisees" value={num(k.franchisees)} note={`${signed(k.franchiseesThisMonth)} this month`} />
          <Kpi label="Active collaborators" value={num(k.collaborators)} note="Referring partners" tone="n" />
        </div>
      )}

      {d && (
        <>
          <div className="cr-g3">
            <section className="cr-cd" aria-label="Monthly referrals chart">
              <div className="cr-ch"><h2>Monthly referrals</h2><span>{monthLabel(d.monthly[0]?.month)} – {monthLabel(d.monthly.at(-1)?.month)}</span></div>
              <Bars data={d.monthly} label="referrals" />
            </section>
            <section className="cr-cd" aria-label="District-wise admissions chart">
              <div className="cr-ch"><h2>District-wise performance</h2><span>Admissions</span></div>
              <HBars rows={d.districts.map((x) => ({ label: `${x.district}${x.state ? `, ${x.state}` : ""}`, value: x.admissions }))} empty="No referrals yet." />
            </section>
            <section className="cr-cd" aria-label="Admission conversion funnel">
              <div className="cr-ch"><h2>Admission conversion</h2><span>All referrals</span></div>
              <HBars rows={d.funnel.map((s) => ({ label: s.label, value: s.value }))} colors={FUNNEL} />
              {dropAt?.n > 0 && <p style={{ margin: "10px 0 0", fontSize: "12px", color: "#5b6b79" }}>Biggest drop: {dropAt.at}.</p>}
            </section>
          </div>

          <div className="cr-g2">
            <section className="cr-cd">
              <div className="cr-ch"><h2>Franchisor performance</h2><MoreLink to="/account/partners/franchisor">All franchisors →</MoreLink></div>
              <div className="cr-tw">
                <table className="cr-tbl" style={{ minWidth: "600px" }}>
                  <thead><tr><th scope="col" style={{ width: "30%" }}>Franchisor</th><th scope="col" style={{ width: "16%" }}>State</th><th scope="col" style={{ width: "12%" }} className="cr-num">Districts</th><th scope="col" style={{ width: "14%" }} className="cr-num">Referrals</th><th scope="col" style={{ width: "13%" }} className="cr-num">Admits</th><th scope="col" style={{ width: "15%" }} className="cr-num">Collected</th></tr></thead>
                  <tbody>
                    {d.franchisors.map((r) => (
                      <tr key={r.id}><td><b>{r.name}</b></td><td>{r.state || "—"}</td><td className="cr-num">{num(r.districts)}</td><td className="cr-num">{num(r.referrals)}</td><td className="cr-num">{num(r.admits)}</td><td className="cr-num">{inrShort(r.collected)}</td></tr>
                    ))}
                    {!d.franchisors.length && <Empty cols={6}>No franchisor referrals yet.</Empty>}
                  </tbody>
                </table>
              </div>
            </section>
            <section className="cr-cd" aria-label="Fees collection chart">
              <div className="cr-ch"><h2>Fees collection</h2><span>Collected per month</span></div>
              <Bars data={d.collectedMonthly} height="150px" format={inrShort} label="collected" />
              <div style={{ display: "flex", flexWrap: "wrap", gap: "18px", marginTop: "14px", fontSize: "12.5px" }}>
                <span><b style={{ color: "#0b7a55" }}>{inrShort(k.collected)}</b> collected</span>
                <span><b style={{ color: "#b54708" }}>{inrShort(k.outstanding)}</b> outstanding</span>
                <span><b>{num(k.emisDueThisMonth)}</b> EMIs due this month</span>
              </div>
            </section>
          </div>

          <section className="cr-cd">
            <div className="cr-ch"><h2>Latest referrals</h2><MoreLink to={`/account/tracking${query(f)}`}>Open tracking →</MoreLink></div>
            <div className="cr-tw">
              <table className="cr-tbl">
                <thead><tr><th scope="col" style={{ width: "13%" }}>Candidate ID</th><th scope="col" style={{ width: "18%" }}>Candidate</th><th scope="col" style={{ width: "17%" }}>Referred by</th><th scope="col" style={{ width: "14%" }}>District</th><th scope="col" style={{ width: "20%" }}>Program</th><th scope="col" style={{ width: "18%" }}>Status</th></tr></thead>
                <tbody>
                  {d.latest.map((c) => (
                    <tr key={c.id}>
                      <td className="cr-mask">{c.code}</td>
                      <td><Link to={`/account/candidate/${c.id}`}><b>{c.name}</b></Link></td>
                      <td>{c.referrer.name}<span style={{ display: "block", fontSize: "11.5px", color: "#5b6b79", textTransform: "capitalize" }}>{c.referrer.type}</span></td>
                      <td>{[c.district, c.state].filter(Boolean).join(", ") || "—"}</td>
                      <td>{c.technology} · {c.durationMonths} mo</td>
                      <td><Badge>{c.stage}</Badge></td>
                    </tr>
                  ))}
                  {!d.latest.length && <Empty cols={6}>No referrals yet. Use “Refer a candidate” to add the first one.</Empty>}
                </tbody>
              </table>
            </div>
            <div className="cr-pgn"><span>Latest {d.latest.length} of {num(k.referrals)}</span><MoreLink to="/account/tracking">See all →</MoreLink></div>
          </section>
        </>
      )}
      {toast.node}
    </Page>
  );
}
