// Earnings / Payment History — GET /earnings (own referrals only)
import { Link, useLocation } from "react-router-dom";
import { useGetEarningsQuery } from "../../../store/api/crmApi";
import { useAuth } from "../../../store/hooks";
import { Badge, Empty, ErrorBox, Head, Kpi, Loading, Page, day, dayY, inr, num, useDownload, useToast } from "../kit";
import { PayoutsCard } from "./CollaboratorDashboard";
import { roleOf } from "../roles";

/** CSV of exactly the rows on screen. Cells starting with = + - @ are escaped for Excel. */
function downloadHistory(rows) {
  const cell = (v) => {
    const s = String(v ?? "");
    return `"${(/^[=+\-@]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`;
  };
  const lines = [["Date", "Candidate", "Candidate ID", "Reference", "Status", "Amount (INR)"], ...rows.map((c) => [dayY(c.incentive.paidAt), c.name, c.code, c.incentive.reference || "", c.incentive.status, c.incentive.amount])];
  const blob = new Blob(["\ufeff" + lines.map((l) => l.map(cell).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "payment-history.csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

export default function Earnings() {
  const { data: d, error, refetch } = useGetEarningsQuery();
  const { user } = useAuth();
  const role = roleOf(user);
  const { pathname } = useLocation();
  const history = pathname.endsWith("/payouts");
  const toast = useToast();
  const dl = useDownload(toast);
  const earned = d ? d.items.filter((c) => c.incentive?.status) : [];
  const paid = earned.filter((c) => c.incentive.status === "Paid").sort((a, b) => new Date(b.incentive.paidAt) - new Date(a.incentive.paidAt));
  return (
    <Page crumb={history ? "Payment History" : "Earnings"}>
      <Head title={history ? "Payment history" : "Earnings"} sub={d?.rule}>
        <button type="button" className="cr-btn" onClick={() => (history ? downloadHistory(paid) : dl.run("/reports/export/payouts", "payouts.csv"))} disabled={dl.busy || (history && !d)}>{dl.busy ? "Downloading…" : "Download CSV"}</button>
        <Link to="/account/referral-form" className="cr-btn cr-p">Refer a candidate</Link>
      </Head>
      <ErrorBox error={error} onRetry={refetch} />
      {!d && !error && <Loading rows={4} />}
      {d && history && (
        <section className="cr-cd">
          <div className="cr-ch"><h2>Payments received</h2><span>{num(paid.length)} payment{paid.length === 1 ? "" : "s"} · {inr(d.totals.paid)}</span></div>
          <div className="cr-tw">
            <table className="cr-tbl" style={{ minWidth: "640px" }}>
              <thead><tr><th scope="col">Date</th><th scope="col">Candidate</th><th scope="col">Reference</th><th scope="col">Status</th><th scope="col" className="cr-num">Amount</th></tr></thead>
              <tbody>
                {paid.map((c) => (
                  <tr key={c.id}>
                    <td>{dayY(c.incentive.paidAt)}</td>
                    <td><Link to={`/account/candidate/${c.id}`}><b>{c.name}</b></Link><span className="cr-sm2">{c.code}</span></td>
                    <td className="cr-mask">{c.incentive.reference || "—"}</td>
                    <td><Badge>{c.incentive.status}</Badge></td>
                    <td className="cr-num"><b>{inr(c.incentive.amount)}</b></td>
                  </tr>
                ))}
                {!paid.length && <Empty cols={5}>No payments yet. Payouts appear here once CLC pays them.</Empty>}
              </tbody>
            </table>
          </div>
        </section>
      )}
      {d && !history && (
        <>
          <div className="cr-k4">
            <Kpi label="Earned to date" value={inr(d.totals.earned)} note={`${inr(d.perAdmission)} per admission`} tone="n" />
            <Kpi label="Paid to you" value={inr(d.totals.paid)} note={`${num(paid.length)} payout${paid.length === 1 ? "" : "s"}`} />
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
