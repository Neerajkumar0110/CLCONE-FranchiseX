// Earnings / My Incentives / Payment History — GET /earnings (own referrals only)
import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useGetEarningsQuery } from "../../../store/api/crmApi";
import { useAuth } from "../../../store/hooks";
import { Badge, Empty, ErrorBox, Head, Kpi, Loading, Page, day, inr, num, useDownload, useToast } from "../kit";
import { PayoutsCard } from "./CollaboratorDashboard";
import { roleOf } from "../roles";

export default function Earnings() {
  const { data: d, error, refetch } = useGetEarningsQuery();
  const { user } = useAuth();
  const role = roleOf(user);
  const { pathname } = useLocation();
  const history = pathname.endsWith("/payouts");
  const toast = useToast();
  const dl = useDownload(toast);
  useEffect(() => {
    if (history && d) document.getElementById("payouts")?.scrollIntoView({ block: "start" });
  }, [history, d]);
  const earned = d ? d.items.filter((c) => c.incentive?.status) : [];
  return (
    <Page crumb={history ? "Payment History" : role === "student" ? "My Incentives" : "Earnings"}>
      <Head title={history ? "Payment history" : role === "student" ? "My incentives" : "Earnings"} sub={d?.rule}>
        <button type="button" className="cr-btn" disabled={dl.busy} onClick={() => dl.run("/reports/export/payouts", "payouts.csv")}>{dl.busy ? "Downloading…" : "Download CSV"}</button>
        <Link to="/account/referral-form" className="cr-btn cr-p">{role === "student" ? "Refer a Student" : "Refer a candidate"}</Link>
      </Head>
      <ErrorBox error={error} onRetry={refetch} />
      {!d && !error && <Loading rows={4} />}
      {d && (
        <>
          <div className="cr-k4">
            <Kpi label="Earned to date" value={inr(d.totals.earned)} note={`${inr(d.perAdmission)} per admission`} tone="n" />
            <Kpi label="Paid to you" value={inr(d.totals.paid)} note={`${num(earned.filter((c) => c.incentive.status === "Paid").length)} payouts`} />
            <Kpi label="Pending payout" value={inr(d.totals.pending)} note={d.totals.nextPayout ? `Pays on ${day(d.totals.nextPayout)}` : "Nothing pending"} tone="w" />
            <Kpi label="Referrals" value={num(d.items.length)} note={`${num(earned.length)} earning`} tone="n" />
          </div>
          <div className="cr-gx">
            <section className="cr-cd">
              <div className="cr-ch"><h2>Incentive per referral</h2><span>Only your own referrals</span></div>
              <div className="cr-tw">
                <table className="cr-tbl" style={{ minWidth: "620px" }}>
                  <thead><tr><th scope="col" style={{ width: "30%" }}>Candidate</th><th scope="col" style={{ width: "26%" }}>Program</th><th scope="col" style={{ width: "20%" }}>Status</th><th scope="col" style={{ width: "24%" }} className="cr-num">Incentive</th></tr></thead>
                  <tbody>
                    {d.items.map((c) => (
                      <tr key={c.id}>
                        <td><Link to={`/account/candidate/${c.id}`}><b>{c.name}</b></Link><span className="cr-sm2">{c.code} · {day(c.createdAt)}</span></td>
                        <td>{c.program}</td>
                        <td><Badge>{c.stage}</Badge></td>
                        <td className="cr-num">{c.incentive?.status ? <><b>{inr(c.incentive.amount)}</b><span className="cr-sm2">{c.incentive.status === "Paid" ? `Paid ${day(c.incentive.paidAt)}` : `Due ${day(c.incentive.dueOn)}`}</span></> : <span style={{ color: "#5b6b79" }}>{c.stage === "Rejected" ? "—" : "Not earned yet"}</span>}</td>
                      </tr>
                    ))}
                    {!d.items.length && <Empty cols={4}>No referrals yet.</Empty>}
                  </tbody>
                </table>
              </div>
            </section>
            <PayoutsCard d={{ ...d, role }} />
          </div>
        </>
      )}
      {toast.node}
    </Page>
  );
}
