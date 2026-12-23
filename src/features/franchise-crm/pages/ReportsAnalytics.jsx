// Reports & Analytics — GET /reports/summary?period&state (scoped by role) + CSV exports
import { useState } from "react";
import { useGetReportQuery, useGetStatesQuery } from "../../../store/api/crmApi";
import { useAuth } from "../../../store/hooks";
import { Empty, ErrorBox, Head, HBars, Loading, Page, monthLabel, num, query, useDownload, useToast } from "../kit";
import { isAdminRole, roleOf } from "../roles";

const COLORS = { franchisee: "#0b4f49", franchisor: "#1f857b", collaborator: "#5fb3aa", admin: "#94a3b8" };
const NAMES = { franchisee: "Franchisees", franchisor: "Franchisors", collaborator: "Collaborators", admin: "CLC team" };

export default function ReportsAnalytics() {
  const { user } = useAuth();
  const role = roleOf(user);
  const [f, setF] = useState({ period: "6m", state: "" });
  const { data: states } = useGetStatesQuery(undefined, { skip: !isAdminRole(role) });
  const { data: r, error, isFetching, refetch } = useGetReportQuery(f);
  const toast = useToast();
  const dl = useDownload(toast);
  // a franchisee only sees its own source (plus any other source that really has referrals)
  const sources = (r?.sources || []).filter((s) => role !== "franchisee" || s.type === "franchisee" || s.n > 0);
  const peak = r ? Math.max(1, ...r.monthly.map((m) => m.referrals)) : 1;
  const last = r?.monthly.at(-1);
  const saved = [
    ["Monthly admissions by district", "/reports/export/admissions-by-district", true],
    ["Outstanding fees & EMI ageing", "/reports/export/fees-ageing", role !== "collaborator"],
    ["Referral payouts (collaborators)", "/reports/export/payouts", isAdminRole(role)],
    ["Documents pending > 3 days", "/reports/export/documents-pending", true],
    ["All referrals (current filters)", `/candidates/export.csv${query({ state: f.state })}`, true],
  ].filter((x) => x[2]);

  return (
    <Page crumb="Reports & Analytics">
      <Head title="Reports & Analytics" sub={`Numbers follow your role: ${r?.scopeNote?.toLowerCase() || "your records"}.`}>
        <label htmlFor="r1" className="cr-sr">Period</label>
        <select id="r1" className="cr-sel" value={f.period} onChange={(e) => setF((v) => ({ ...v, period: e.target.value }))}>
          <option value="6m">Last 6 months</option>
          <option value="30d">Last 30 days</option>
          <option value="quarter">This quarter</option>
          <option value="year">This year</option>
        </select>
        {isAdminRole(role) && (
          <>
            <label htmlFor="r2" className="cr-sr">State</label>
            <select id="r2" className="cr-sel" value={f.state} onChange={(e) => setF((v) => ({ ...v, state: e.target.value }))}>
              <option value="">All states</option>
              {(states || []).map((s) => <option key={s.state}>{s.state}</option>)}
            </select>
          </>
        )}
        <button type="button" className="cr-btn cr-p" disabled={dl.busy} onClick={() => dl.run(`/candidates/export.csv${query({ state: f.state })}`, "referrals.csv")}>{dl.busy ? "Downloading…" : "Download report"}</button>
      </Head>
      <ErrorBox error={error} onRetry={refetch} />
      {!r && !error && <Loading rows={8} />}
      {r && (
        <>
          <div className="cr-g2" aria-busy={isFetching}>
            <section className="cr-cd" aria-label="Referrals and admissions per month">
              <div className="cr-ch">
                <h2>Referrals vs admissions</h2>
                <span style={{ display: "flex", gap: "14px" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}><i style={{ width: "10px", height: "10px", borderRadius: "2px", background: "#9fd3cc" }} />Referrals</span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}><i style={{ width: "10px", height: "10px", borderRadius: "2px", background: "#0b4f49" }} />Admissions</span>
                </span>
              </div>
              <div className="cr-bars" style={{ gap: "18px" }}>
                {r.monthly.map((m) => (
                  <div key={m.month} className="cr-bar" style={{ flexDirection: "row", alignItems: "flex-end", gap: "3px" }}>
                    <i style={{ width: "45%", height: `${Math.max(2, (m.referrals / peak) * 100)}%`, background: "#9fd3cc" }} title={`${monthLabel(m.month)}: ${m.referrals} referrals`} />
                    <i style={{ width: "45%", height: `${Math.max(2, (m.admissions / peak) * 100)}%`, background: "#0b4f49" }} title={`${monthLabel(m.month)}: ${m.admissions} admissions`} />
                  </div>
                ))}
              </div>
              <div className="cr-xl" style={{ gap: "18px" }}>{r.monthly.map((m) => <span key={m.month}>{monthLabel(m.month)}</span>)}</div>
              {last && <p style={{ margin: "10px 0 0", fontSize: "12px", color: "#5b6b79" }}>{monthLabel(last.month)}: {num(last.referrals)} referral{last.referrals === 1 ? "" : "s"}, {num(last.admissions)} admission{last.admissions === 1 ? "" : "s"}{last.referrals ? ` (${Math.round((last.admissions / last.referrals) * 1000) / 10}%)` : ""}. Hover a bar for its value.</p>}
            </section>
            <section className="cr-cd" aria-label="Referrals by source">
              <div className="cr-ch"><h2>Where referrals come from</h2><span>{num(r.total)} referral{r.total === 1 ? "" : "s"} · {r.period.label}</span></div>
              <div style={{ display: "flex", height: "26px", borderRadius: "6px", overflow: "hidden", gap: "2px", background: "#eef2f6" }}>
                {r.sources.filter((s) => s.n).map((s) => <span key={s.type} style={{ width: `${s.pct}%`, background: COLORS[s.type] }} title={`${NAMES[s.type]} ${s.n}`} />)}
              </div>
              <div className="cr-g2" style={{ gap: "10px 18px", marginTop: "14px", fontSize: "13px" }}>
                {sources.map((s) => (
                  <span key={s.type} style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ display: "inline-flex", gap: "8px", alignItems: "center" }}><i style={{ width: "10px", height: "10px", borderRadius: "2px", background: COLORS[s.type] }} />{NAMES[s.type]}</span>
                    <b>{num(s.n)} · {s.pct}%</b>
                  </span>
                ))}
              </div>
              {r.divisions.map((d) => <div key={d.division} className="cr-kv2" style={d.division === "B2C Internship" ? { marginTop: "12px" } : undefined}><span>{d.division}</span><b>{num(d.referrals)} referral{d.referrals === 1 ? "" : "s"} · {num(d.admitted)} admitted</b></div>)}
            </section>
          </div>
          <div className="cr-g2">
            {role !== "franchisee" && (
              <section className="cr-cd" aria-label="Franchisor performance">
                <div className="cr-ch"><h2>Franchisor performance</h2><span>Admissions</span></div>
                <HBars rows={r.franchisors.map((x) => ({ label: x.name, value: x.admissions }))} labelWidth="170px" empty="No franchisor referrals in this period." />
              </section>
            )}
            <section className="cr-cd" aria-label="Franchisee performance">
              <div className="cr-ch"><h2>{role === "franchisee" ? "My franchise" : "Top franchisees"}</h2><span>Admissions · conversion</span></div>
              <HBars rows={r.franchisees.map((x) => ({ label: x.name, value: x.admissions, display: `${x.admissions} · ${x.conversion}%` }))} labelWidth="170px" valueWidth="92px" empty="No franchisee referrals in this period." />
            </section>
          </div>
          <div className="cr-g3">
            <section className="cr-cd">
              <div className="cr-ch"><h2>Saved reports</h2><span>CSV (opens in Excel)</span></div>
              {saved.map(([label, path]) => <div key={label} className="cr-kv2"><span>{label}</span><button type="button" className="cr-btn cr-sm" disabled={dl.busy} onClick={() => dl.run(path, "report.csv")}>CSV</button></div>)}
            </section>
            <section className="cr-cd" aria-label="District conversion" style={{ gridColumn: "span 2" }}>
              <div className="cr-ch"><h2>District conversion</h2><span>{r.period.label}</span></div>
              <div className="cr-tw">
                <table className="cr-tbl">
                  <thead><tr><th scope="col">District</th><th scope="col">State</th><th scope="col" className="cr-num">Referrals</th><th scope="col" className="cr-num">Admissions</th><th scope="col" className="cr-num">Conversion</th></tr></thead>
                  <tbody>
                    {r.districts.map((d) => <tr key={`${d.state}-${d.district}`}><td><b>{d.district}</b></td><td>{d.state}</td><td className="cr-num">{num(d.referrals)}</td><td className="cr-num">{num(d.admissions)}</td><td className="cr-num">{d.conversion}%</td></tr>)}
                    {!r.districts.length && <Empty cols={5}>No referrals in this period.</Empty>}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </>
      )}
      {toast.node}
    </Page>
  );
}
