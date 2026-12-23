// Franchisee dashboard — GET /dashboard/franchisee + GET /candidates (own records only)
import { useState } from "react";
import { Link } from "react-router-dom";
import { BadgeIndianRupee, BellRing, CalendarClock, Crown, FileCheck2, GraduationCap, Lock, MapPin, Send, Store, Users, Wallet } from "lucide-react";
import { INTERN_TECHNOLOGIES } from "../../../data/internshipOptions";
import { useGetCandidatesQuery, useGetDashboardQuery, useSendFeeRemindersMutation } from "../../../store/api/crmApi";
import { Badge, Empty, ErrorBox, Loading, Page, Pager, PayBadge, day, dayY, inr, inrShort, monthLabel, num, signed, useToast } from "../kit";
import { DualBars, Ring, STATUS_COLORS, Stat } from "../dash/parts";

export default function FranchiseeDashboard() {
  const { data: d, error, refetch } = useGetDashboardQuery({ role: "franchisee" });
  const [f, setF] = useState({ stage: "", program: "", page: 1 });
  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value, page: 1 }));
  const { data: list, isFetching } = useGetCandidatesQuery({ stage: f.stage, technology: f.program, page: f.page, limit: 5 });
  const [remind, { isLoading: reminding }] = useSendFeeRemindersMutation();
  const [reminded, setReminded] = useState(false);
  const toast = useToast();
  const k = d?.kpis;
  const pr = d?.profile;
  const best = d ? Math.max(0, ...d.monthly.map((m) => m.value)) : 0;
  const collectedPct = k?.totalFees ? Math.round((k.collected / k.totalFees) * 100) : 0;

  return (
    <Page crumb="Franchisee Dashboard">
      <div className="dx">
        <ErrorBox error={error} onRetry={refetch} />
        {!d && !error && <Loading rows={6} />}

        {d && (
          <section className="dx-hero fe" aria-label="My franchise">
            <span className="dx-aur a1" /><span className="dx-aur a2" />
            <div className="dx-hero-l">
              <span className="dx-eyebrow fe"><Store size={14} />Franchisee{pr.district ? ` · ${pr.district}` : ""}</span>
              <h1><em>{pr.name}</em></h1>
              <p>
                Owner {pr.owner}
                {pr.state ? ` · ${[pr.district, pr.state].filter(Boolean).join(", ")}` : ""}. Refer candidates, follow their admission and collect fees, all from here.
              </p>
              <div className="dx-chips">
                <span className="dx-chip" style={{ "--i": 0, "--c": "#fcd34d" }}><Crown size={13} />{pr.franchisor ? `Franchisor: ${pr.franchisor}` : "Franchisor not assigned yet"}</span>
                <span className="dx-chip" style={{ "--i": 1, "--c": STATUS_COLORS[pr.status] }}><i />{pr.status}</span>
                {pr.since && <span className="dx-chip" style={{ "--i": 2, "--c": "#93c5fd" }}><i />Since {dayY(pr.since)}</span>}
                <span className="dx-chip" style={{ "--i": 3, "--c": "#a5b4fc" }}><Lock size={12} />Only your records</span>
              </div>
              <div className="dx-acts">
                <Link to="/account/referral-form" className="dx-btn dx-pri"><Send size={15} />Refer a candidate</Link>
                <Link to="/account/fees" className="dx-btn"><Wallet size={15} />Fees &amp; EMI</Link>
              </div>
            </div>
            <div className="dx-hero-ring">
              <Ring pct={k.conversion} label="conversion" size={150} tone="url(#dxRingGrad)" />
              <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
                <defs>
                  <linearGradient id="dxRingGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#5eead4" />
                    <stop offset="1" stopColor="#60a5fa" />
                  </linearGradient>
                </defs>
              </svg>
              <small>{num(k.admissions)} of {num(k.referrals)} referrals got admission</small>
            </div>
          </section>
        )}

        {k && (
          <div className="dx-stats">
            <Stat i={0} icon={Send} label="My referrals" value={k.referrals} note={`${signed(k.referralsThisMonth)} this month`} />
            <Stat i={1} icon={Users} tone="blue" label="Active candidates" value={k.candidates} note={`Documents done: ${num(k.docsDone)}`} />
            <Stat i={2} icon={GraduationCap} tone="violet" label="Admissions" value={k.admissions} note={`${k.conversion}% conversion`} />
            <Stat i={3} icon={BadgeIndianRupee} tone="green" label="Fees collected" value={k.collected} format={inrShort} note={`${collectedPct}% of ${inrShort(k.totalFees)}`} />
            <Stat i={4} icon={CalendarClock} tone="amber" label="Pending EMI" value={k.pendingEmi} format={inrShort} note={`${num(k.emisDueThisMonth)} EMIs due this month`} />
            <Stat i={5} icon={FileCheck2} tone="rose" label="My revenue" value={k.revenue} format={inrShort} raw={k.commissionRate ? undefined : "—"} note={k.commissionRate ? `${k.commissionRate}% of fees collected` : "Commission rate not set by CLC yet"} />
          </div>
        )}

        {d && (
          <div className="dx-row">
            <section className="dx-card" style={{ "--i": 0 }} aria-label="My monthly referrals chart">
              <div className="dx-card-h"><h2>My referrals &amp; admissions</h2><span>Last 6 months</span></div>
              <DualBars a={d.monthly} b={d.monthlyAdm || null} />
              {best > 0 && <p className="dx-note">{num(d.monthly.reduce((a, m) => a + m.value, 0))} referral{d.monthly.reduce((a, m) => a + m.value, 0) === 1 ? "" : "s"} in 6 months · best month: {d.monthly.filter((m) => m.value === best).map((m) => monthLabel(m.month)).join(" and ")} ({best}).</p>}
            </section>
            <section className="dx-card" style={{ "--i": 1 }}>
              <div className="dx-card-h"><h2><BellRing size={18} />EMIs due this week</h2><Link to="/account/fees" className="dx-btn dx-sm">All dues →</Link></div>
              {d.dues.map((r, i) => {
                const late = r.status === "Overdue";
                return (
                  <div className={`dx-due${late ? " late" : ""}`} key={r.id} style={{ "--i": i }}>
                    <div>
                      <Link to={`/account/fees/${r.candidate.id}`}><b>{r.candidate.name}</b></Link>
                      <small>EMI {r.no} of {r.of}{late ? ` · ${r.label}` : ""}</small>
                    </div>
                    <b>{inr(r.amount)}<small>{day(r.dueDate)}</small></b>
                  </div>
                );
              })}
              {!d.dues.length && <div className="dx-empty"><b>All clear</b>No EMI is due this week.</div>}
              {d.dues.length > 0 && (
                <button
                  type="button"
                  className="dx-btn dx-pri"
                  style={{ marginTop: "6px", width: "100%" }}
                  disabled={reminding || reminded}
                  onClick={async () => {
                    try {
                      const r = await remind({ ids: d.dues.map((x) => x.id) }).unwrap();
                      setReminded(true);
                      toast.show(`Reminders sent for ${r.instalments} EMI${r.instalments === 1 ? "" : "s"}.`);
                    } catch (e) {
                      toast.error(e);
                    }
                  }}
                >
                  <BellRing size={15} />{reminding ? "Sending…" : reminded ? "Reminders sent" : `Send reminders (${d.dues.length})`}
                </button>
              )}
            </section>
          </div>
        )}

        <section className="dx-card" style={{ "--i": 2 }}>
          <div className="dx-card-h">
            <h2><Users size={18} />My candidates</h2>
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
        {d && (
          <p className="dx-note" style={{ display: "flex", gap: 6, alignItems: "center", margin: 0 }}>
            <MapPin size={13} />Need a change to your business name, phone or district? {pr.franchisor ? `Ask your franchisor (${pr.franchisor}) or CLC.` : "Contact CLC."}
          </p>
        )}
      </div>
      {toast.node}
    </Page>
  );
}
