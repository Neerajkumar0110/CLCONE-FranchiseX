// Audit log (admins) — GET /audit?action&page
import { useState } from "react";
import { Link } from "react-router-dom";
import { useGetAuditQuery } from "../../../store/api/crmApi";
import { Empty, ErrorBox, Head, Page, Pager, dateTime } from "../kit";

const ACTIONS = [
  ["", "All actions"], ["auth.login", "Sign-ins"], ["auth.logout", "Sign-outs"], ["referral.submit", "Referrals submitted"], ["candidate.stage", "Status changes"],
  ["document.open", "Documents opened"], ["reveal.aadhaar", "Aadhaar shown"], ["reveal.pan", "PAN shown"], ["reveal.account", "Bank no. shown"],
  ["document.verify", "Documents verified"], ["document.reject", "Documents rejected"], ["payment.record", "Payments recorded"],
  ["district.assign", "District assigned"], ["district.unassign", "District unassigned"], ["partner.update", "User changes"], ["settings.update", "Settings changes"],
];

export default function AuditLog() {
  const [action, setAction] = useState("");
  const [page, setPage] = useState(1);
  const { data, error, isFetching, refetch } = useGetAuditQuery({ action, page, limit: 30 });
  return (
    <Page crumb="Audit Logs" search={false}>
      <Head title="Audit logs" sub="Sign-ins, role and allocation changes, payments and every opening of sensitive data.">
        <label htmlFor="aa" className="cr-sr">Action</label>
        <select id="aa" className="cr-sel" value={action} onChange={(e) => { setAction(e.target.value); setPage(1); }}>{ACTIONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
      </Head>
      <ErrorBox error={error} onRetry={refetch} />
      <section className="cr-cd">
        <div className="cr-tw">
          <table className="cr-tbl" aria-busy={isFetching}>
            <thead><tr><th scope="col" style={{ width: "16%" }}>When</th><th scope="col" style={{ width: "20%" }}>Who</th><th scope="col" style={{ width: "18%" }}>Action</th><th scope="col" style={{ width: "26%" }}>Record</th><th scope="col" style={{ width: "20%" }}>Reason</th></tr></thead>
            <tbody>
              {data?.items.map((a) => (
                <tr key={a.id}>
                  <td>{dateTime(a.at)}</td>
                  <td><b>{a.actor}</b><span className="cr-sm2" style={{ textTransform: "capitalize" }}>{a.role}</span></td>
                  <td>{ACTIONS.find((x) => x[0] === a.action)?.[1] || a.action}</td>
                  <td>{a.candidate ? <Link to={`/account/candidate/${a.candidate}`}>{a.target || "Candidate"}</Link> : a.target || "—"}</td>
                  <td>{a.reason || "—"}</td>
                </tr>
              ))}
              {data && !data.items.length && <Empty cols={5}>No entries.</Empty>}
              {!data && !error && <Empty cols={5}>Loading…</Empty>}
            </tbody>
          </table>
        </div>
        {data && <Pager page={data.page} limit={data.limit} total={data.total} onPage={setPage} />}
      </section>
    </Page>
  );
}
