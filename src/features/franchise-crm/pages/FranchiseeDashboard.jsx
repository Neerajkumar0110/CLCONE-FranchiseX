// Franchisee dashboard — GET /dashboard/franchisee + GET /candidates (own records only)
import { useState } from "react";
import { Link } from "react-router-dom";
import { INTERN_TECHNOLOGIES } from "../../../data/internshipOptions";
import { useGetCandidatesQuery, useGetDashboardQuery, useGetFormOptionsQuery, useSendFeeRemindersMutation } from "../../../store/api/crmApi";
import { Badge, Bars, Empty, ErrorBox, Kpi, Loading, MoreLink, Page, Pager, PayBadge, day, inr, inrShort, num, signed, useToast } from "../kit";

export default function FranchiseeDashboard() {
  const { data: d, error, refetch } = useGetDashboardQuery({ role: "franchisee" });
  const { data: opts } = useGetFormOptionsQuery();
  const [f, setF] = useState({ stage: "", program: "", page: 1 });
  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value, page: 1 }));
  const { data: list, isFetching } = useGetCandidatesQuery({ stage: f.stage, technology: f.program, page: f.page, limit: 5 });
  const [remind, { isLoading: reminding }] = useSendFeeRemindersMutation();
  const toast = useToast();
  const k = d?.kpis;
  const best = d ? Math.max(0, ...d.monthly.map((m) => m.value)) : 0;

  return (
    <Page crumb="Franchisee Dashboard">
      <div className="cr-hrow">
        <div>
          <h1 className="cr-ttl">{d?.profile.name || "My franchise"}</h1>
          <p className="cr-sub">
            {d ? [d.profile.district && `${d.profile.district} district`, d.profile.franchisor ? `under ${d.profile.franchisor}` : "franchisor not assigned yet", `owner ${d.profile.owner}`].filter(Boolean).join(" · ") : "Loading…"}
          </p>
        </div>
        <div className="cr-acts">
          <span className="cr-lock" style={{ padding: "8px 12px", borderRadius: "10px", background: "#fff", border: "1px solid #e2e8f0" }}>Only your franchise's records are shown</span>
          <Link to="/account/referral-form" className="cr-btn cr-p">Refer a candidate</Link>
        </div>
      </div>

      <ErrorBox error={error} onRetry={refetch} />
      {!d && !error && <Loading rows={6} />}
      {k && (
        <div className="cr-k">
          <Kpi label="My referrals" value={num(k.referrals)} note={`${signed(k.referralsThisMonth)} this month`} />
          <Kpi label="My candidates" value={num(k.candidates)} note={`Documents done: ${num(k.docsDone)}`} tone="n" />
          <Kpi label="Admissions" value={num(k.admissions)} note={`${k.conversion}% conversion`} tone="n" />
          <Kpi label="Fees collected" value={inrShort(k.collected)} note={`of ${inrShort(k.totalFees)}`} />
          <Kpi label="Pending EMI" value={inrShort(k.pendingEmi)} note={`${num(k.emisDueThisMonth)} EMIs due this month`} tone="w" />
          <Kpi label="My revenue" value={k.commissionRate ? inrShort(k.revenue) : "—"} note={k.commissionRate ? `${k.commissionRate}% of fees collected` : "Commission rate not set by CLC yet"} tone="n" />
        </div>
      )}

      {d && (
        <div className="cr-g2">
          <section className="cr-cd" aria-label="My monthly referrals chart">
            <div className="cr-ch"><h2>My referrals per month</h2><span>This month in dark</span></div>
            <Bars data={d.monthly} label="referrals" />
            <p style={{ margin: "12px 0 0", fontSize: "12px", color: "#5b6b79" }}>
              {num(d.monthly.reduce((a, m) => a + m.value, 0))} referrals in 6 months{best ? ` · best month: ${d.monthly.filter((m) => m.value === best).map((m) => m.month).join(" and ")} (${best})` : ""}.
            </p>
          </section>
          <section className="cr-cd">
            <div className="cr-ch"><h2>EMIs due this week</h2><MoreLink to="/account/fees">All dues →</MoreLink></div>
            {d.dues.map((r) => {
              const late = r.status === "Overdue";
              return (
                <div className="cr-kv2" key={r.id}>
                  <span><Link to={`/account/fees/${r.candidate.id}`}><b style={{ color: late ? "#b42318" : "#0f1e2b" }}>{r.candidate.name}</b></Link> · EMI {r.no} of {r.of}{late ? ` · ${r.label}` : ""}</span>
                  <b style={late ? { color: "#b42318" } : undefined}>{inr(r.amount)} · {day(r.dueDate)}</b>
                </div>
              );
            })}
            {!d.dues.length && <Empty>No EMI is due this week.</Empty>}
            {d.dues.length > 0 && (
              <button
                type="button"
                className="cr-btn"
                style={{ marginTop: "12px" }}
                disabled={reminding}
                onClick={async () => {
                  try {
                    const r = await remind({ ids: d.dues.map((x) => x.id) }).unwrap();
                    toast.show(`Reminders sent for ${r.instalments} EMI${r.instalments === 1 ? "" : "s"}.`);
                  } catch (e) {
                    toast.error(e);
                  }
                }}
              >
                {reminding ? "Sending…" : `Send reminders (${d.dues.length})`}
              </button>
            )}
          </section>
        </div>
      )}

      <section className="cr-cd">
        <div className="cr-ch">
          <h2>My candidates</h2>
          <div className="cr-acts">
            <label htmlFor="fq" className="cr-sr">Status</label>
            <select id="fq" className="cr-sel" value={f.stage} onChange={set("stage")}>
              <option value="">All statuses</option>
              {(list?.stages || []).map((s) => <option key={s}>{s}</option>)}
              <option>Payment Pending</option>
              <option>Payment Completed</option>
            </select>
            <label htmlFor="fp" className="cr-sr">Program</label>
            <select id="fp" className="cr-sel" value={f.program} onChange={set("program")}>
              <option value="">All programs</option>
              {INTERN_TECHNOLOGIES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
        </div>
        <div className="cr-tw">
          <table className="cr-tbl" aria-busy={isFetching}>
            <thead><tr><th scope="col" style={{ width: "14%" }}>Candidate ID</th><th scope="col" style={{ width: "20%" }}>Candidate</th><th scope="col" style={{ width: "22%" }}>Program</th><th scope="col" style={{ width: "12%" }}>Division</th><th scope="col" style={{ width: "16%" }}>Status</th><th scope="col" style={{ width: "16%" }}>Payment</th></tr></thead>
            <tbody>
              {list?.items.map((c) => (
                <tr key={c.id}>
                  <td className="cr-mask">{c.code}</td>
                  <td><Link to={`/account/candidate/${c.id}`}><b>{c.name}</b></Link><span className="cr-sm2">Referred {day(c.createdAt)}</span></td>
                  <td>{c.technology} · {c.durationMonths} mo</td>
                  <td>{c.division}</td>
                  <td><Badge>{c.stage}</Badge></td>
                  <td><PayBadge c={c} /></td>
                </tr>
              ))}
              {list && !list.items.length && <Empty cols={6}>{f.stage || f.program ? "No records match these filters." : "No candidates yet. Refer your first candidate."}</Empty>}
              {!list && <Empty cols={6}>Loading…</Empty>}
            </tbody>
          </table>
        </div>
        {list && <Pager page={list.page} limit={list.limit} total={list.total} onPage={(p) => setF((v) => ({ ...v, page: p }))} />}
      </section>
      {toast.node}
    </Page>
  );
}
