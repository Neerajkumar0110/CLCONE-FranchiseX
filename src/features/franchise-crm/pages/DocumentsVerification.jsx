// Documents & Verification (admin) — GET /documents/queue, POST …/review, POST …/open (audited)
import { useState } from "react";
import { Link } from "react-router-dom";
import { useGetDocQueueQuery, useOpenDocMutation, useRemindCandidateMutation, useReviewDocMutation, documentUrl } from "../../../store/api/crmApi";
import { DocBadge, Empty, ErrorBox, Head, Kpi, Modal, Page, Pager, dayY, num, openSignedDocument, useDownload, useToast } from "../kit";

const KINDS = [["aadhaarFront", "Aadhaar front"], ["aadhaarBack", "Aadhaar back"], ["pan", "PAN card"], ["bank", "Bank details"]];
const REASONS = ["Verifying PAN details for admission", "Candidate asked for a correction", "Bank name mismatch check"];
const CHECKS = {
  pan: (c) => [["Name on PAN matches the form name", c.panName && c.panName === c.formName], [`Date of birth matches (${dayY(c.dob)})`, false], ["Photo and all four corners clear", false]],
  aadhaarFront: (c) => [["Name matches the PAN name", false], [`Date of birth matches (${dayY(c.dob)})`, false], ["Photo and all four corners clear", false]],
  aadhaarBack: () => [["Address side readable", false], ["All four corners clear", false]],
  bank: (c) => [["Account holder matches the PAN name", c.holder && c.holder === c.panName], ["IFSC belongs to the bank named", false]],
};

function Reviewer({ c, kind, onDone, toast }) {
  const [review, { isLoading }] = useReviewDocMutation();
  const [openDoc] = useOpenDocMutation();
  const [ask, setAsk] = useState(false);
  const [why, setWhy] = useState(REASONS[0]);
  const [reject, setReject] = useState(false);
  const [reason, setReason] = useState("");
  const [checks, setChecks] = useState(() => (CHECKS[kind] || CHECKS.pan)(c).map(([label, v]) => [label, Boolean(v)]));
  const label = KINDS.find((k) => k[0] === kind)[1];
  const st = c.docs[kind].status;
  const save = async (status) => {
    try {
      await review({ id: c.id, kind, status, reason: status === "Rejected" ? reason : undefined }).unwrap();
      toast.show(`${label} ${status === "Verified" ? "verified" : "rejected"} for ${c.name}.`);
      onDone();
    } catch (e) {
      toast.error(e);
    }
  };
  return (
    <section className="cr-cd" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <div className="cr-ch" style={{ margin: 0 }}><h2>{label} · {c.name}</h2><DocBadge status={st} bank={kind === "bank"} /></div>
      {kind !== "bank" ? (
        <div style={{ position: "relative", height: "170px", borderRadius: "12px", overflow: "hidden", background: "repeating-linear-gradient(135deg,#e2e8f0 0 12px,#eef2f6 12px 24px)", display: "grid", placeItems: "center" }}>
          <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", padding: "12px 16px", borderRadius: "12px", background: "rgba(255,255,255,.92)", fontSize: "12.5px", color: "#3e4c59", textAlign: "center" }}>
            <b style={{ color: "#0f1e2b" }}>Preview hidden</b>Opening the full image is logged with your reason.
            <button type="button" className="cr-btn cr-sm cr-p" disabled={st === "Missing"} onClick={() => setAsk(true)}>View full document</button>
          </span>
        </div>
      ) : (
        <>
          <div className="cr-kv2"><span>Bank</span><b>{c.bankName || "—"}</b></div>
          <div className="cr-kv2"><span>Account</span><b className="cr-mask">{c.account || "—"}</b></div>
          <div className="cr-kv2"><span>IFSC</span><b className="cr-mask">{c.ifsc || "—"}</b></div>
          <div className="cr-kv2"><span>Account holder</span><b>{c.holder || "—"}</b></div>
        </>
      )}
      {kind === "pan" && (
        <>
          <div className="cr-kv2"><span>PAN number</span><b className="cr-mask">{c.pan || "—"}</b></div>
          <div className="cr-kv2"><span>Name on PAN (form)</span><b>{c.panName || "—"}</b></div>
          <div className="cr-kv2"><span>Name in referral form</span><b>{c.formName}</b></div>
        </>
      )}
      <fieldset style={{ border: 0, padding: 0, margin: "4px 0 0", display: "flex", flexDirection: "column", gap: "8px" }}>
        <legend className="cr-lbl">Checks</legend>
        {checks.map(([l, v], i) => (
          <label key={l} htmlFor={`ck${i}`} style={{ display: "flex", gap: "8px", alignItems: "center", fontSize: "13px" }}>
            <input id={`ck${i}`} type="checkbox" checked={v} onChange={(e) => setChecks((x) => x.map((y, j) => (j === i ? [y[0], e.target.checked] : y)))} style={{ accentColor: "#0f766e" }} />{l}
          </label>
        ))}
      </fieldset>
      {reject ? (
        <div>
          <label className="cr-lbl" htmlFor="rj">Reason for rejecting</label>
          <input id="rj" className="cr-inp" value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. Blurry photo, name mismatch" />
          <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end", marginTop: "10px" }}>
            <button type="button" className="cr-btn" onClick={() => setReject(false)}>Cancel</button>
            <button type="button" className="cr-btn" style={{ color: "#b42318" }} disabled={!reason.trim() || isLoading} onClick={() => save("Rejected")}>Reject</button>
          </div>
        </div>
      ) : (
        <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
          <button type="button" className="cr-btn" style={{ color: "#b42318" }} onClick={() => setReject(true)}>Reject…</button>
          <button type="button" className="cr-btn cr-p" disabled={isLoading || !checks.every((x) => x[1]) || (kind !== "bank" && st === "Missing")} title={checks.every((x) => x[1]) ? "" : "Tick every check first"} onClick={() => save("Verified")}>Mark verified</button>
        </div>
      )}
      {ask && (
        <Modal title={`Open the full ${label}?`} onClose={() => setAsk(false)}>
          <p style={{ margin: 0, fontSize: "13px", color: "#3e4c59", lineHeight: 1.5 }}>The unmasked image opens for 2 minutes. Your name, time and reason are saved in the access log.</p>
          <div><label className="cr-lbl" htmlFor="why">Reason</label><select id="why" className="cr-inp" value={why} onChange={(e) => setWhy(e.target.value)}>{REASONS.map((r) => <option key={r}>{r}</option>)}</select></div>
          <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
            <button type="button" className="cr-btn" onClick={() => setAsk(false)}>Cancel</button>
            <button type="button" className="cr-btn cr-p" onClick={() => { setAsk(false); openSignedDocument(async () => documentUrl((await openDoc({ id: c.id, kind, reason: why }).unwrap()).url), toast); }}>Open for 2 minutes</button>
          </div>
        </Modal>
      )}
    </section>
  );
}

export default function DocumentsVerification() {
  const [queue, setQueue] = useState("waiting");
  const [page, setPage] = useState(1);
  const { data, error, isFetching, refetch } = useGetDocQueueQuery({ queue, page, limit: 8 });
  const [remind] = useRemindCandidateMutation();
  const [sel, setSel] = useState(null);
  const toast = useToast();
  const dl = useDownload(toast);
  const k = data?.counts;
  const cur = data?.items.find((c) => c.id === sel?.id) || data?.items[0];
  const curKind = sel && cur && sel.id === cur.id ? sel.kind : cur ? KINDS.find(([kk]) => cur.docs[kk].status === "Uploaded")?.[0] || "pan" : null;

  return (
    <Page crumb="Documents & Verification">
      <Head title="Documents & Verification" sub="Check Aadhaar, PAN and bank details. Numbers stay masked; opening a full document is logged.">
        <label htmlFor="dq" className="cr-sr">Queue</label>
        <select id="dq" className="cr-sel" value={queue} onChange={(e) => { setQueue(e.target.value); setPage(1); setSel(null); }}>
          <option value="waiting">Waiting for me · {num(k?.waiting || 0)}</option>
          <option value="rejected">Rejected · {num(k?.rejected || 0)}</option>
          <option value="verified">Verified today · {num(k?.verifiedToday || 0)}</option>
          <option value="missing">Documents missing · {num(k?.missing || 0)}</option>
        </select>
        <button type="button" className="cr-btn" disabled={dl.busy} onClick={() => dl.run("/reports/export/documents-pending", "documents-pending.csv")}>Pending &gt; 3 days (CSV)</button>
      </Head>
      <ErrorBox error={error} onRetry={refetch} />
      {k && (
        <div className="cr-k4">
          <Kpi label="Waiting verification" value={num(k.waiting)} note={`${num(k.waitingOld)} older than 3 days`} tone="w" />
          <Kpi label="Documents missing" value={num(k.missing)} note={`PAN in ${num(k.panMissing)} · Aadhaar back in ${num(k.backMissing)}`} tone="r" />
          <Kpi label="Verified today" value={num(k.verifiedToday)} note="Candidates with a check done today" />
          <Kpi label="Bank checks failed" value={num(k.bankFailed)} note="Rejected bank details" tone="r" />
        </div>
      )}
      <div className="cr-gx">
        <section className="cr-cd">
          <div className="cr-ch"><h2>Verification queue</h2><span>Oldest first</span></div>
          <div className="cr-tw">
            <table className="cr-tbl" style={{ minWidth: "640px" }} aria-busy={isFetching}>
              <thead><tr><th scope="col" style={{ width: "26%" }}>Candidate</th><th scope="col" style={{ width: "16%" }}>Aadhaar</th><th scope="col" style={{ width: "16%" }}>PAN</th><th scope="col" style={{ width: "16%" }}>Bank</th><th scope="col" style={{ width: "12%" }}>Waiting</th><th scope="col" style={{ width: "14%" }}>Action</th></tr></thead>
              <tbody>
                {data?.items.map((c) => {
                  const on = cur?.id === c.id;
                  const s = on ? { background: "#f3fbf8" } : undefined;
                  const aad = c.docs.aadhaarFront.status === "Verified" && c.docs.aadhaarBack.status === "Verified" ? "Verified" : c.docs.aadhaarBack.status === "Missing" || c.docs.aadhaarFront.status === "Missing" ? (c.docs.aadhaarFront.status === "Missing" ? "Missing" : "Back pending") : c.docs.aadhaarFront.status === "Rejected" || c.docs.aadhaarBack.status === "Rejected" ? "Rejected" : "Uploaded";
                  const missing = ["aadhaarFront", "aadhaarBack", "pan"].some((x) => c.docs[x].status === "Missing");
                  const firstOpen = KINDS.find(([kk]) => c.docs[kk].status === "Uploaded" || (kk === "bank" && c.docs.bank.status === "Missing" && c.account))?.[0];
                  return (
                    <tr key={c.id}>
                      <td style={s}><Link to={`/account/candidate/${c.id}`}><b>{c.name}</b></Link><span className="cr-sm2 cr-mask">{c.code}</span></td>
                      <td style={s}>{aad === "Back pending" ? <span className="cr-bdg cr-s-rev">Back pending</span> : <DocBadge status={aad} />}</td>
                      <td style={s}><DocBadge status={c.docs.pan.status} /></td>
                      <td style={s}>{c.docs.bank.status === "Rejected" ? <span className="cr-bdg cr-s-doc">{c.docs.bank.reason || "Rejected"}</span> : c.docs.bank.status === "Missing" && c.account ? <span className="cr-bdg cr-s-pro">To check</span> : <DocBadge status={c.docs.bank.status} bank />}</td>
                      <td style={{ ...s, color: c.waitingDays >= 3 ? "#b42318" : undefined }}>{c.waitingDays} day{c.waitingDays === 1 ? "" : "s"}</td>
                      <td style={s}>
                        {firstOpen ? (
                          <button type="button" className={`cr-btn cr-sm${on ? " cr-p" : ""}`} onClick={() => setSel({ id: c.id, kind: firstOpen })}>{on ? "Reviewing" : "Review"}</button>
                        ) : missing ? (
                          <button type="button" className="cr-btn cr-sm" onClick={async () => { try { await remind({ id: c.id }).unwrap(); toast.show(`Reminder sent for ${c.name}.`); } catch (e) { toast.error(e); } }}>Remind</button>
                        ) : (
                          <span className="cr-sm2">Done</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
                {data && !data.items.length && <Empty cols={6}>Nothing in this queue.</Empty>}
                {!data && !error && <Empty cols={6}>Loading…</Empty>}
              </tbody>
            </table>
          </div>
          {data && <Pager page={data.page} limit={data.limit} total={data.total} onPage={setPage} />}
        </section>
        {cur ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <div role="tablist" aria-label="Document" style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {KINDS.map(([kk, l]) => (
                <button key={kk} type="button" role="tab" aria-selected={curKind === kk} className={`cr-btn cr-sm${curKind === kk ? " cr-p" : ""}`} onClick={() => setSel({ id: cur.id, kind: kk })}>{l}</button>
              ))}
            </div>
            <Reviewer key={`${cur.id}-${curKind}`} c={cur} kind={curKind} toast={toast} onDone={() => setSel(null)} />
          </div>
        ) : (
          <section className="cr-cd"><Empty>Pick a candidate from the queue to review their documents.</Empty></section>
        )}
      </div>

      <section className="cr-cd">
        <div className="cr-ch"><h2>Who can see what</h2><span>Access permissions for identity and bank data</span></div>
        <div className="cr-tw">
          <table className="cr-tbl" style={{ minWidth: "720px" }}>
            <thead><tr><th scope="col" style={{ width: "22%" }}>Role</th><th scope="col" style={{ width: "20%" }}>Aadhaar</th><th scope="col" style={{ width: "20%" }}>PAN</th><th scope="col" style={{ width: "20%" }}>Bank account</th><th scope="col" style={{ width: "18%" }}>Document images</th></tr></thead>
            <tbody>
              <tr><th scope="row" style={{ textAlign: "left", padding: "11px 12px", borderBottom: "1px solid #eef2f6" }}>Super Admin / Admin</th><td>Full, logged</td><td>Full, logged</td><td>Full, logged</td><td>Full, logged</td></tr>
              <tr><th scope="row" style={{ textAlign: "left", padding: "11px 12px", borderBottom: "1px solid #eef2f6" }}>Franchisor / Franchisee</th><td>Last 4 digits</td><td>Masked</td><td>Last 4 digits</td><td>Status only</td></tr>
              <tr><th scope="row" style={{ textAlign: "left", padding: "11px 12px" }}>Collaborator / Student</th><td>Hidden</td><td>Hidden</td><td>Hidden</td><td>Status only</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      {toast.node}
    </Page>
  );
}
