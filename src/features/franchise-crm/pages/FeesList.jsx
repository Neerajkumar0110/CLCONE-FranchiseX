// Fees & payments list — GET /fees?show=due|week|overdue|month|paid (scoped by role)
import { useState } from "react";
import { Link } from "react-router-dom";
import { useGetDuesQuery, useSendFeeRemindersMutation } from "../../../store/api/crmApi";
import { Badge, Empty, ErrorBox, Head, Kpi, Page, Pager, dayY, inr, inrShort, num, useDownload, useToast } from "../kit";

const SHOW = [["due", "Due in 7 days + late"], ["week", "Due this week"], ["overdue", "Overdue"], ["month", "Due this month"], ["paid", "Paid"]];

const EMPTY_TEXT = {
  due: "No dues: no EMI is overdue or due in the next 7 days.",
  week: "No dues: no EMI is due this week.",
  overdue: "No overdue EMIs.",
  month: "No dues: no EMI is due this month.",
  paid: "No payments recorded yet.",
};

export default function FeesList() {
  const [show, setShow] = useState("due");
  const [page, setPage] = useState(1);
  const { data, error, isFetching, refetch } = useGetDuesQuery({ show, page, limit: 20 });
  const [remind, { isLoading }] = useSendFeeRemindersMutation();
  const [reminded, setReminded] = useState(false);
  const toast = useToast();
  const dl = useDownload(toast);
  const s = data?.summary;
  return (
    <Page crumb="Fees & Payments">
      <Head title="Fees & Payments" sub="EMI dues and payments of the candidates you may see.">
        <label htmlFor="fs" className="cr-sr">Show</label>
        <select id="fs" className="cr-sel" value={show} onChange={(e) => { setShow(e.target.value); setPage(1); }}>{SHOW.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
        <button type="button" className="cr-btn" disabled={dl.busy} onClick={() => dl.run("/reports/export/fees-ageing", "outstanding-fees.csv")}>Outstanding (CSV)</button>
        <button type="button" className="cr-btn cr-p" disabled={isLoading || reminded} onClick={async () => { try { const r = await remind({}).unwrap(); if (r.instalments) setReminded(true); toast.show(r.instalments ? `Reminders sent for ${num(r.instalments)} EMI${r.instalments === 1 ? "" : "s"}.` : "No EMI is due this week."); } catch (e) { toast.error(e); } }}>{isLoading ? "Sending…" : reminded ? "Reminders sent" : "Remind dues this week"}</button>
      </Head>
      <ErrorBox error={error} onRetry={refetch} />
      {s && (
        <div className="cr-k4">
          <Kpi label="Collected" value={inrShort(s.collected)} note={`of ${inrShort(s.scheduled)} scheduled`} />
          <Kpi label="Outstanding" value={inrShort(s.outstanding)} note="All future EMIs" tone="n" />
          <Kpi label="Due this month" value={inrShort(s.dueMonth)} note={`${num(s.dueMonthCount)} EMI${s.dueMonthCount === 1 ? "" : "s"}`} tone="w" />
          <Kpi label="Overdue" value={inrShort(s.overdue)} note={`${num(s.overdueCount)} EMI${s.overdueCount === 1 ? "" : "s"} late`} tone="r" />
        </div>
      )}
      <section className="cr-cd">
        <div className="cr-ch"><h2>{SHOW.find((x) => x[0] === show)[1]}</h2><span>{data ? `${num(data.total)} instalment${data.total === 1 ? "" : "s"}` : "Loading…"}</span></div>
        <div className="cr-tw">
          <table className="cr-tbl" aria-busy={isFetching}>
            <thead><tr><th scope="col" style={{ width: "24%" }}>Candidate</th><th scope="col" style={{ width: "18%" }}>Referred by</th><th scope="col" style={{ width: "10%" }}>EMI</th><th scope="col" style={{ width: "14%" }}>{show === "paid" ? "Paid on" : "Due date"}</th><th scope="col" style={{ width: "14%" }} className="cr-num">Amount</th><th scope="col" style={{ width: "20%" }}>Status</th></tr></thead>
            <tbody>
              {data?.items.map((r) => (
                <tr key={r.id}>
                  <td><Link to={`/account/fees/${r.candidate.id}`}><b>{r.candidate.name}</b></Link><span className="cr-sm2 cr-mask">{r.candidate.code}</span></td>
                  <td>{r.candidate.referrer}</td>
                  <td>{r.no} / {r.of}</td>
                  <td>{dayY(show === "paid" ? r.paidAt : r.dueDate)}</td>
                  <td className="cr-num">{inr(r.amount)}</td>
                  <td><Badge kind={r.status}>{r.paid && r.mode ? `${r.label} · ${r.mode}` : r.label}</Badge></td>
                </tr>
              ))}
              {data && !data.items.length && <Empty cols={6}>{EMPTY_TEXT[show]}</Empty>}
              {!data && !error && <Empty cols={6}>Loading…</Empty>}
            </tbody>
          </table>
        </div>
        {data && <Pager page={data.page} limit={data.limit} total={data.total} onPage={setPage} />}
      </section>
      {toast.node}
    </Page>
  );
}
