// Fees & EMI of one candidate — GET /candidates/:id/fees, POST /candidates/:id/payments (admin),
// statement CSV, reminders. Without an id: the fees & payments list (FeesList).
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useGetCandidateFeesQuery, useRecordPaymentMutation, useSendFeeRemindersMutation, usePayIncentiveMutation } from "../../../store/api/crmApi";
import { useAuth } from "../../../store/hooks";
import { Badge, Empty, ErrorBox, Kpi, Loading, Modal, Page, Pager, dayY, emiSplit, inr, todayISO, useDownload, useToast } from "../kit";
import { isAdminRole, roleOf } from "../roles";
import FeesList from "./FeesList";

function PaymentModal({ f, onClose, toast }) {
  const next = f.summary.next;
  const [amount, setAmount] = useState(next ? String(next.amount) : "");
  const [paidAt, setPaidAt] = useState(todayISO());
  const [mode, setMode] = useState("UPI");
  const [reference, setReference] = useState("");
  const [record, { isLoading }] = useRecordPaymentMutation();
  return (
    <Modal title={`Record payment · ${f.candidate.name}`} onClose={onClose}>
      <p style={{ margin: 0, fontSize: "13px", color: "#3e4c59" }}>Pays whole instalments, oldest first. Next: EMI {next?.no} of {next?.of} · {inr(next?.amount)}.</p>
      <div className="cr-f2">
        <div><label className="cr-lbl" htmlFor="pa">Amount received (₹)</label><input id="pa" className="cr-inp" inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value.replace(/[^\d]/g, ""))} /></div>
        <div><label className="cr-lbl" htmlFor="pd">Paid on</label><input id="pd" type="date" className="cr-inp" value={paidAt} max={todayISO()} onChange={(e) => setPaidAt(e.target.value)} /></div>
        <div><label className="cr-lbl" htmlFor="pm">Mode</label><select id="pm" className="cr-inp" value={mode} onChange={(e) => setMode(e.target.value)}>{["UPI", "Bank transfer", "Auto-debit", "Card", "Cheque", "Cash"].map((m) => <option key={m}>{m}</option>)}</select></div>
        <div><label className="cr-lbl" htmlFor="pr">Reference / UTR</label><input id="pr" className="cr-inp" value={reference} onChange={(e) => setReference(e.target.value)} /></div>
      </div>
      <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
        <button type="button" className="cr-btn" onClick={onClose}>Cancel</button>
        <button type="button" className="cr-btn cr-p" disabled={isLoading || !amount} onClick={async () => { try { await record({ id: f.candidate.id, amount: Number(amount), paidAt, mode, reference }).unwrap(); toast.show("Payment recorded."); onClose(); } catch (e) { toast.error(e); } }}>{isLoading ? "Saving…" : "Record payment"}</button>
      </div>
    </Modal>
  );
}

function CandidateFees({ id }) {
  const { user } = useAuth();
  const admin = isAdminRole(roleOf(user));
  const { data: f, error, refetch } = useGetCandidateFeesQuery(id);
  const [remind, { isLoading: reminding }] = useSendFeeRemindersMutation();
  const [reminded, setReminded] = useState(false);
  const [payInc] = usePayIncentiveMutation();
  const [show, setShow] = useState("");
  const [page, setPage] = useState(1);
  const [pay, setPay] = useState(false);
  const toast = useToast();
  const dl = useDownload(toast);
  if (error) return <Page crumb="Fees & EMI"><ErrorBox error={error.status === 404 ? "This candidate does not exist or is not in your records." : error} onRetry={refetch} /></Page>;
  if (!f) return <Page crumb="Fees & EMI"><Loading rows={8} /></Page>;
  const fees = f.fees;
  const rows = f.schedule.filter((r) => !show || (show === "paid" ? r.paid : !r.paid));
  const per = 6;
  const shown = rows.slice((page - 1) * per, page * per);
  const s = f.summary;
  return (
    <Page crumb="Fees & EMI">
      <div className="cr-hrow">
        <div>
          <h1 className="cr-ttl">{f.candidate.name} — fees &amp; EMI</h1>
          <p className="cr-sub"><Link to={`/account/candidate/${f.candidate.id}`} className="cr-mask">{f.candidate.code}</Link> · {f.candidate.technology} · {f.candidate.program} ({f.candidate.durationMonths} months) · referred by {f.candidate.referrer.name}</p>
        </div>
        <div className="cr-acts">
          {s.scheduled && s.next && <button type="button" className="cr-btn" disabled={reminding || reminded} onClick={async () => { try { const r = await remind({ ids: [s.next.id] }).unwrap(); setReminded(true); toast.show(r.notified ? "Reminder sent to the referrer." : "No one else to remind."); } catch (e) { toast.error(e); } }}>{reminded ? "Reminder sent" : "Send reminder"}</button>}
          {s.scheduled && <button type="button" className="cr-btn" disabled={dl.busy} onClick={() => dl.run(`/candidates/${f.candidate.id}/statement.csv`, "statement.csv")}>Download statement</button>}
          {admin && s.scheduled && s.next && <button type="button" className="cr-btn cr-p" onClick={() => setPay(true)}>Record payment</button>}
        </div>
      </div>
      <div className="cr-k">
        <Kpi label="Candidate fees" value={inr(fees.candidateFee)} note="Program fee" tone="n" />
        <Kpi label="Other charges" value={inr(fees.otherCharges)} note="Kit + exam" tone="n" />
        <Kpi label="Total fees" value={inr(fees.total)} note="Before interest" tone="n" />
        <Kpi label="Interest added" value={inr(fees.interest)} note={fees.interest ? `${fees.tenure} months > ${f.rules.noCostMaxMonths}` : "No Cost EMI"} tone={fees.interest ? "w" : "n"} />
        <Kpi label="Final payable" value={inr(fees.finalPayable)} note={emiSplit(fees.finalPayable, fees.emi, fees.tenure)} tone="n" />
        <Kpi label="Outstanding" value={inr(s.outstanding)} note={`${s.paidCount} EMIs paid · ${inr(s.paidAmount)}`} />
      </div>
      <div className="cr-gx">
        <section className="cr-cd">
          <div className="cr-ch"><h2>EMI tenure options</h2><span>Total fees {inr(fees.total)} · interest {f.rules.interestRate}% p.a. reducing after {f.rules.noCostMaxMonths} months</span></div>
          <div className="cr-tw">
            <table className="cr-tbl" style={{ minWidth: "620px" }}>
              <thead><tr><th scope="col" style={{ width: "20%" }}>Tenure</th><th scope="col" style={{ width: "20%" }}>Type</th><th scope="col" style={{ width: "20%" }} className="cr-num">Interest</th><th scope="col" style={{ width: "20%" }} className="cr-num">Final payable</th><th scope="col" style={{ width: "20%" }} className="cr-num">Monthly EMI</th></tr></thead>
              <tbody>
                {f.options.map((o) => {
                  const mine = o.tenure === fees.tenure;
                  const st = mine ? { background: "#f3fbf8" } : undefined;
                  const longest = o.noCost && o.tenure === f.rules.noCostMaxMonths;
                  return (
                    <tr key={o.tenure}>
                      <td style={st}>{mine || longest ? <b>{o.tenure} months</b> : `${o.tenure} months`}{mine && <span className="cr-sm2">{f.candidate.name.split(" ")[0]}'s plan</span>}</td>
                      <td style={st}><span className={`cr-bdg ${o.noCost ? "cr-s-ok" : "cr-s-rev"}`}>{o.noCost ? (longest ? "No Cost · longest" : "No Cost") : "Interest"}</span></td>
                      <td className="cr-num" style={st}>{inr(o.interest)}</td>
                      <td className="cr-num" style={st}>{inr(o.finalPayable)}</td>
                      <td className="cr-num" style={st}>{inr(o.emi)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="cr-hint" style={{ marginTop: "10px" }}>Rule: up to {f.rules.noCostMaxMonths} months is No Cost EMI. Beyond that, interest is added on the reducing balance and shown before the candidate confirms.</p>
        </section>
        <section className="cr-cd" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <div className="cr-ch" style={{ margin: 0 }}><h2>Payment progress</h2><span>{s.paidCount} of {fees.tenure} EMIs</span></div>
          <span style={{ display: "block", height: "10px", borderRadius: "5px", background: "#eef2f6" }}><span style={{ display: "block", width: `${(s.paidCount / Math.max(1, fees.tenure)) * 100}%`, height: "10px", borderRadius: "5px", background: "#0f766e" }} /></span>
          <div className="cr-kv2"><span>Paid</span><b style={{ color: "#0b7a55" }}>{inr(s.paidAmount)}</b></div>
          <div className="cr-kv2"><span>Next EMI</span><b>{s.next ? `${inr(s.next.amount)} · ${dayY(s.next.dueDate)}` : s.scheduled ? "All paid" : "After admission"}</b></div>
          {!f.emiBank?.hidden && <div className="cr-kv2"><span>Auto-debit bank</span><b className="cr-mask">{f.emiBank?.bankName ? `${f.emiBank.bankName} ${f.emiBank.account}` : "—"}</b></div>}
          {!f.emiBank?.hidden && <div className="cr-kv2"><span>IFSC</span><b className="cr-mask">{f.emiBank?.ifsc || "—"}</b></div>}
          {!f.emiBank?.hidden && <div className="cr-kv2"><span>Mandate</span><Badge kind={f.emiBank?.mandate === "Active" ? "Active" : "Upcoming"}>{f.emiBank?.mandate || "Not set"}</Badge></div>}
          {admin && f.candidate.stage === "Admitted" && (
            <button type="button" className="cr-btn cr-sm" style={{ alignSelf: "flex-start" }} onClick={async () => { try { await payInc({ id: f.candidate.id }).unwrap(); toast.show("Referral incentive marked paid."); } catch (e) { toast.error(e); } }}>Mark referral incentive paid</button>
          )}
        </section>
      </div>
      <section className="cr-cd">
        <div className="cr-ch"><h2>EMI schedule</h2><div className="cr-acts"><label htmlFor="sf" className="cr-sr">Show</label><select id="sf" className="cr-sel" value={show} onChange={(e) => { setShow(e.target.value); setPage(1); }}><option value="">All {f.schedule.length} instalments</option><option value="due">Due</option><option value="paid">Paid</option></select></div></div>
        <div className="cr-tw">
          <table className="cr-tbl">
            <thead><tr><th scope="col" style={{ width: "8%" }}>#</th><th scope="col" style={{ width: "16%" }}>Due date</th><th scope="col" style={{ width: "15%" }} className="cr-num">EMI</th><th scope="col" style={{ width: "15%" }} className="cr-num">Principal</th><th scope="col" style={{ width: "14%" }} className="cr-num">Interest</th><th scope="col" style={{ width: "16%" }} className="cr-num">Balance after</th><th scope="col" style={{ width: "16%" }}>Status</th></tr></thead>
            <tbody>
              {shown.map((r) => {
                const b = r.status === "Due" || r.status === "Overdue";
                return (
                  <tr key={r.id}>
                    <td>{b ? <b>{r.no}</b> : r.no}</td><td>{b ? <b>{dayY(r.dueDate)}</b> : dayY(r.dueDate)}</td><td className="cr-num">{b ? <b>{inr(r.amount)}</b> : inr(r.amount)}</td><td className="cr-num">{inr(r.principal)}</td><td className="cr-num">{inr(r.interest)}</td><td className="cr-num">{inr(r.balanceAfter)}</td>
                    <td><Badge kind={r.status}>{r.label}</Badge></td>
                  </tr>
                );
              })}
              {!f.schedule.length && <Empty cols={7}>The EMI schedule is created when the candidate is admitted.</Empty>}
              {f.schedule.length > 0 && !rows.length && <Empty cols={7}>No instalments match this filter.</Empty>}
            </tbody>
          </table>
        </div>
        {rows.length > 0 && <Pager page={page} limit={per} total={rows.length} onPage={setPage} />}
      </section>
      {pay && <PaymentModal f={f} onClose={() => setPay(false)} toast={toast} />}
      {toast.node}
    </Page>
  );
}

export default function FeesEmi() {
  const { id } = useParams();
  return id ? <CandidateFees id={id} /> : <FeesList />;
}
