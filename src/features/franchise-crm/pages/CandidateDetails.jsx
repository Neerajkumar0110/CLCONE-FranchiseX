// Candidate details — GET /candidates/:id (404 outside your scope), notes, status,
// documents, sensitive-data reveal (admin, audited) and access log.
import { useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import {
  useAddNoteMutation,
  useGetAccessLogQuery,
  useGetCandidateDocsQuery,
  useGetCandidateQuery,
  useOpenDocMutation,
  useRemindCandidateMutation,
  useRevealMutation,
  useReviewDocMutation,
  useSetStageMutation,
  useUpdateCandidateMutation,
  useUploadDocMutation,
  documentUrl,
} from "../../../store/api/crmApi";
import { useAuth } from "../../../store/hooks";
import { Badge, DocBadge, Empty, ErrorBox, Loading, Modal, MoreLink, Page, PayBadge, dateTime, day, dayY, initials, inr, openSignedDocument, useToast } from "../kit";
import { isAdminRole, roleOf } from "../roles";

const TAB_ON = { minHeight: "40px", padding: "0 14px", border: 0, borderBottom: "2px solid #0f766e", background: "none", font: "inherit", fontWeight: 700, color: "#0f766e", cursor: "pointer" };
const TAB_OFF = { ...TAB_ON, borderBottom: "2px solid transparent", fontWeight: 600, color: "#3e4c59" };
const FLOW = ["New Referral", "Under Review", "Documents Pending", "Verification Pending", "Approved", "Admission in Progress", "Admitted"];
const REASONS = ["Verifying details for admission", "Candidate asked for a correction", "Bank name mismatch check", "Finance: EMI mandate set-up"];
const age = (dob) => (dob ? Math.floor((Date.now() - new Date(dob).getTime()) / (365.25 * 86400000)) : null);

function RevealModal({ c, field, onClose, toast }) {
  const [reason, setReason] = useState(REASONS[0]);
  const [reveal, { isLoading }] = useRevealMutation();
  const [value, setValue] = useState("");
  const label = { aadhaar: "Aadhaar number", pan: "PAN", account: "bank account number", emiAccount: "EMI bank account number" }[field];
  return (
    <Modal title={`Show the full ${label}?`} onClose={onClose}>
      {value ? (
        <>
          <p style={{ margin: 0, fontSize: "13px", color: "#3e4c59" }}>Shown once. Your name, the time and the reason are in the access log.</p>
          <b className="cr-mask" style={{ fontSize: "20px", letterSpacing: ".06em" }}>{value}</b>
          <div style={{ display: "flex", justifyContent: "flex-end" }}><button type="button" className="cr-btn cr-p" onClick={onClose}>Done</button></div>
        </>
      ) : (
        <>
          <p style={{ margin: 0, fontSize: "13px", color: "#3e4c59", lineHeight: 1.5 }}>The unmasked value is shown only to you. Your name, time and reason are saved in the access log.</p>
          <div><label className="cr-lbl" htmlFor="rr">Reason</label><select id="rr" className="cr-inp" value={reason} onChange={(e) => setReason(e.target.value)}>{REASONS.map((r) => <option key={r}>{r}</option>)}</select></div>
          <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
            <button type="button" className="cr-btn" onClick={onClose}>Cancel</button>
            <button type="button" className="cr-btn cr-p" disabled={isLoading} onClick={async () => { try { setValue((await reveal({ id: c.id, field, reason }).unwrap()).value); } catch (e) { toast.error(e); } }}>Show</button>
          </div>
        </>
      )}
    </Modal>
  );
}

function StageModal({ c, preset, onClose, toast }) {
  const [stage, setStageV] = useState(preset || FLOW[Math.min(FLOW.length - 1, FLOW.indexOf(c.stage) + 1)] || "Under Review");
  const [note, setNote] = useState("");
  const [due, setDue] = useState(new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10));
  const [setStage, { isLoading }] = useSetStageMutation();
  const save = async () => {
    try {
      await setStage({ id: c.id, stage, note, reason: note, firstDueDate: stage === "Admitted" ? due : undefined }).unwrap();
      toast.show(`Status changed to ${stage}.`);
      onClose();
    } catch (e) {
      toast.error(e);
    }
  };
  return (
    <Modal title={`Change status · ${c.name}`} onClose={onClose}>
      <div><label className="cr-lbl" htmlFor="stg">New status</label><select id="stg" className="cr-inp" value={stage} onChange={(e) => setStageV(e.target.value)}>{[...FLOW, "Rejected"].filter((s) => s !== c.stage).map((s) => <option key={s}>{s}</option>)}</select></div>
      {stage === "Admitted" && (
        <div><label className="cr-lbl" htmlFor="fdd">First EMI due date</label><input id="fdd" type="date" className="cr-inp" value={due} onChange={(e) => setDue(e.target.value)} /><div className="cr-hint">Creates the {c.fees.tenure}-instalment EMI schedule ({inr(c.fees.emi)} / month).</div></div>
      )}
      <div><label className="cr-lbl" htmlFor="snt">{stage === "Rejected" ? "Reason (required)" : "Note (optional)"}</label><textarea id="snt" className="cr-inp" rows={3} style={{ padding: "10px 12px" }} value={note} onChange={(e) => setNote(e.target.value)} /></div>
      <p className="cr-hint" style={{ margin: 0 }}>The referrer and franchise are notified.</p>
      <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
        <button type="button" className="cr-btn" onClick={onClose}>Cancel</button>
        <button type="button" className="cr-btn cr-p" disabled={isLoading || (stage === "Rejected" && !note.trim())} onClick={save}>{isLoading ? "Saving…" : "Save status"}</button>
      </div>
    </Modal>
  );
}

function EditModal({ c, onClose, toast }) {
  const [f, setF] = useState({ name: c.name, dob: c.dob ? String(c.dob).slice(0, 10) : "", gender: c.gender, email: c.email });
  const [update, { isLoading }] = useUpdateCandidateMutation();
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value }));
  return (
    <Modal title="Edit personal information" onClose={onClose}>
      <div><label className="cr-lbl" htmlFor="en">Name (as per PAN)</label><input id="en" className="cr-inp" value={f.name} onChange={set("name")} />{errors.name && <div className="cr-hint" style={{ color: "#b42318" }}>{errors.name}</div>}</div>
      <div className="cr-f2">
        <div><label className="cr-lbl" htmlFor="ed">Date of birth</label><input id="ed" type="date" className="cr-inp" value={f.dob} onChange={set("dob")} /></div>
        <div><label className="cr-lbl" htmlFor="eg">Gender</label><select id="eg" className="cr-inp" value={f.gender} onChange={set("gender")}>{["Female", "Male", "Other", "Prefer not to say"].map((g) => <option key={g}>{g}</option>)}</select></div>
      </div>
      <div><label className="cr-lbl" htmlFor="ee">Email</label><input id="ee" className="cr-inp" value={f.email} onChange={set("email")} />{errors.email && <div className="cr-hint" style={{ color: "#b42318" }}>{errors.email}</div>}</div>
      <div><label className="cr-lbl" htmlFor="ep">New phone (leave empty to keep)</label><input id="ep" className="cr-inp" inputMode="tel" value={f.phone || ""} onChange={set("phone")} />{errors.phone && <div className="cr-hint" style={{ color: "#b42318" }}>{errors.phone}</div>}</div>
      <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
        <button type="button" className="cr-btn" onClick={onClose}>Cancel</button>
        <button
          type="button"
          className="cr-btn cr-p"
          disabled={isLoading}
          onClick={async () => {
            const body = { id: c.id, name: f.name, dob: f.dob || null, gender: f.gender, email: f.email };
            if (f.phone) Object.assign(body, { phone: f.phone, whatsapp: f.phone });
            try {
              await update(body).unwrap();
              toast.show("Saved.");
              onClose();
            } catch (e) {
              setErrors(e.errors || {});
              toast.error(e);
            }
          }}
        >
          Save
        </button>
      </div>
    </Modal>
  );
}

function NotesPanel({ c, toast }) {
  const [text, setText] = useState("");
  const [addNote, { isLoading }] = useAddNoteMutation();
  return (
    <section className="cr-cd">
      <div className="cr-ch"><h2>Notes</h2><span>Visible to the admissions team and the referrer</span></div>
      <label className="cr-lbl" htmlFor="nt">Add a note</label>
      <textarea id="nt" className="cr-inp" rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a note about this candidate…" style={{ padding: "10px 12px", resize: "vertical" }} />
      <div style={{ display: "flex", justifyContent: "flex-end", margin: "10px 0 6px" }}>
        <button type="button" className="cr-btn cr-p" disabled={!text.trim() || isLoading} onClick={async () => { try { await addNote({ id: c.id, text }).unwrap(); setText(""); toast.show("Note saved."); } catch (e) { toast.error(e); } }}>{isLoading ? "Saving…" : "Save note"}</button>
      </div>
      {c.notes.map((n) => (
        <div key={n.id} className="cr-kv2" style={{ flexDirection: "column", gap: "4px" }}>
          <span style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}><b style={{ color: "#0f1e2b" }}>{n.by}{n.role ? ` · ${n.role}` : ""}</b><span>{dateTime(n.at)}</span></span>
          <span style={{ color: "#3e4c59", whiteSpace: "pre-wrap" }}>{n.text}</span>
        </div>
      ))}
      {!c.notes.length && <Empty>No notes yet.</Empty>}
    </section>
  );
}

function DocumentsPanel({ c, admin, toast }) {
  const { data: docs, error } = useGetCandidateDocsQuery(c.id);
  const [upload] = useUploadDocMutation();
  const [review, { isLoading: reviewing }] = useReviewDocMutation();
  const [openDoc] = useOpenDocMutation();
  const [busy, setBusy] = useState("");
  const onFile = async (kind, file) => {
    if (!file) return;
    setBusy(kind);
    try {
      await upload({ id: c.id, kind, file }).unwrap();
      toast.show("Uploaded.");
    } catch (e) {
      toast.error(e);
    } finally {
      setBusy("");
    }
  };
  return (
    <section className="cr-cd">
      <div className="cr-ch"><h2>Documents</h2><span className="cr-lock">Files are encrypted · images open only for the verification team</span></div>
      <ErrorBox error={error} />
      {!docs && !error && <Loading rows={3} />}
      {docs?.map((d) => (
        <div key={d.kind} className="cr-kv2" style={{ alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
          <span><b style={{ color: "#0f1e2b" }}>{d.label}</b><span className="cr-sm2">{d.file ? `${d.file.name} · ${(d.file.size / 1048576).toFixed(1)} MB · ${dateTime(d.file.at)}` : d.kind === "bank" ? "Bank details check" : "No file yet"}{d.reason ? ` · ${d.reason}` : ""}</span></span>
          <span style={{ display: "flex", gap: "6px", alignItems: "center", flexWrap: "wrap" }}>
            <DocBadge status={d.status} bank={d.kind === "bank"} />
            {d.kind !== "bank" && c.editable && d.status !== "Verified" && (
              <>
                <input id={`cf-${d.kind}`} type="file" accept=".jpg,.jpeg,.png,.pdf" className="cr-sr" onChange={(e) => { onFile(d.kind, e.target.files?.[0]); e.target.value = ""; }} />
                <label htmlFor={`cf-${d.kind}`} className="cr-btn cr-sm" style={{ cursor: "pointer" }}>{busy === d.kind ? "Uploading…" : d.file ? "Replace" : "Upload"}</label>
              </>
            )}
            {admin && d.file && (
              <button type="button" className="cr-btn cr-sm" onClick={() => openSignedDocument(async () => documentUrl((await openDoc({ id: c.id, kind: d.kind, reason: "Verifying details for admission" }).unwrap()).url), toast)}>View</button>
            )}
            {admin && (d.file || d.kind === "bank") && d.status !== "Verified" && (
              <button type="button" className="cr-btn cr-sm cr-p" disabled={reviewing} onClick={async () => { try { await review({ id: c.id, kind: d.kind, status: "Verified" }).unwrap(); toast.show(`${d.label} verified.`); } catch (e) { toast.error(e); } }}>Verify</button>
            )}
            {admin && (d.file || d.kind === "bank") && d.status !== "Rejected" && (
              <button type="button" className="cr-btn cr-sm" style={{ color: "#b42318" }} onClick={async () => { const reason = window.prompt(`Why is the ${d.label} rejected?`); if (!reason) return; try { await review({ id: c.id, kind: d.kind, status: "Rejected", reason }).unwrap(); toast.show(`${d.label} rejected.`); } catch (e) { toast.error(e); } }}>Reject…</button>
            )}
          </span>
        </div>
      ))}
      {admin && <p className="cr-hint">“View” opens the file for 2 minutes and is saved in the access log.</p>}
    </section>
  );
}

export default function CandidateDetails() {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const role = roleOf(user);
  const admin = isAdminRole(role);
  const { data: c, error, refetch } = useGetCandidateQuery(id);
  const { data: log } = useGetAccessLogQuery(id, { skip: !c });
  const [remind, { isLoading: reminding }] = useRemindCandidateMutation();
  const [tab, setTab] = useState("overview");
  const [modal, setModal] = useState(null);
  const toast = useToast();

  if (error)
    return (
      <Page crumb="Candidate">
        <ErrorBox error={error.status === 404 ? "This candidate does not exist or is not in your records." : error} onRetry={error.status === 404 ? undefined : refetch} />
        <div><button type="button" className="cr-btn" onClick={() => navigate("/account/tracking")}>Back to referrals</button></div>
      </Page>
    );
  if (!c) return <Page crumb="Candidate"><Loading rows={8} /></Page>;
  const docCount = ["aadhaarFront", "aadhaarBack", "pan"].filter((k) => ["Uploaded", "Verified"].includes(c.docs[k].status)).length;
  const stepIdx = FLOW.indexOf(c.stage);
  const at = (s) => c.timeline.filter((t) => t.stage === s).at(-1);

  return (
    <Page crumb={c.name}>
      {state?.submitted && <div role="status" style={{ padding: "12px 14px", borderRadius: "12px", background: "#e7f6ef", color: "#0b5f3f", fontSize: "13px" }}>Referral {state.submitted} submitted. {c.stage === "Documents Pending" ? "Upload the missing documents to move it forward." : "The admissions team will review it."}</div>}
      <section className="cr-cd" style={{ display: "flex", flexWrap: "wrap", gap: "18px", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", gap: "16px", alignItems: "center", minWidth: 0 }}>
          <span style={{ width: "60px", height: "60px", borderRadius: "16px", background: "#0b2230", color: "#fff", display: "grid", placeItems: "center", fontFamily: "'Space Grotesk', Inter, sans-serif", fontSize: "22px", fontWeight: 700, flex: "0 0 auto" }}>{initials(c.name)}</span>
          <div style={{ minWidth: 0 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}><h1 className="cr-ttl" style={{ fontSize: "24px" }}>{c.name}</h1><Badge>{c.stage}</Badge>{c.stage === "Admitted" || c.payStatus ? <PayBadge c={c} /> : null}</div>
            <p className="cr-sub"><span className="cr-mask">{c.code}</span> · {c.technology} · {c.program} ({c.durationMonths} months) · {c.division} · referred {dayY(c.createdAt)}</p>
          </div>
        </div>
        <div className="cr-acts">
          {admin && c.stage !== "Documents Pending" && c.stage !== "Admitted" && c.stage !== "Rejected" && <button type="button" className="cr-btn" onClick={() => setModal({ type: "stage", preset: "Documents Pending" })}>Request documents</button>}
          {!admin && c.stage === "Documents Pending" && role !== "student" && role !== "collaborator" && (
            <button type="button" className="cr-btn" disabled={reminding} onClick={async () => { try { const r = await remind({ id: c.id }).unwrap(); toast.show(r.sent ? "Reminder sent." : "Reminder saved on the timeline."); } catch (e) { toast.error(e); } }}>Send reminder</button>
          )}
          <button type="button" className="cr-btn" onClick={() => setTab("notes")}>Add note</button>
          {admin && c.stage !== "Rejected" && c.stage !== "Admitted" && <button type="button" className="cr-btn" onClick={() => setModal({ type: "stage" })}>Change status</button>}
          {admin && ["New Referral", "Under Review", "Verification Pending"].includes(c.stage) && <button type="button" className="cr-btn cr-p" onClick={() => setModal({ type: "stage", preset: "Approved" })}>Approve candidate</button>}
          {admin && ["Approved", "Admission in Progress"].includes(c.stage) && <button type="button" className="cr-btn cr-p" onClick={() => setModal({ type: "stage", preset: "Admitted" })}>Mark admitted</button>}
        </div>
      </section>

      <div role="tablist" aria-label="Candidate sections" style={{ display: "flex", flexWrap: "wrap", gap: "6px", borderBottom: "1px solid #e2e8f0" }}>
        <button type="button" role="tab" aria-selected={tab === "overview"} onClick={() => setTab("overview")} style={tab === "overview" ? TAB_ON : TAB_OFF}>Overview</button>
        <button type="button" role="tab" aria-selected={tab === "documents"} onClick={() => setTab("documents")} style={tab === "documents" ? TAB_ON : TAB_OFF}>Documents ({docCount}/3)</button>
        {role !== "collaborator" && role !== "student" && <Link to={`/account/fees/${c.id}`} style={{ display: "inline-flex", alignItems: "center", minHeight: "40px", padding: "0 14px", color: "#3e4c59", fontWeight: 600 }}>Fees &amp; EMI</Link>}
        <button type="button" role="tab" aria-selected={tab === "timeline"} onClick={() => setTab("timeline")} style={tab === "timeline" ? TAB_ON : TAB_OFF}>Timeline</button>
        <button type="button" role="tab" aria-selected={tab === "notes"} onClick={() => setTab("notes")} style={tab === "notes" ? TAB_ON : TAB_OFF}>Notes ({c.notes.length})</button>
      </div>

      {tab === "notes" && <NotesPanel c={c} toast={toast} />}
      {tab === "documents" && <DocumentsPanel c={c} admin={admin} toast={toast} />}
      {tab === "timeline" && (
        <section className="cr-cd">
          <div className="cr-ch"><h2>Timeline</h2><MoreLink to={`/account/tracking?q=${encodeURIComponent(c.code)}`}>In tracking →</MoreLink></div>
          {c.timeline.slice().reverse().map((t, i) => (
            <div key={i} className="cr-kv2" style={{ flexDirection: "column", gap: "2px" }}>
              <span style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}><b style={{ color: "#0f1e2b" }}>{t.stage}</b><span>{dateTime(t.at)}</span></span>
              <span>{[t.by, t.note].filter(Boolean).join(" · ") || "—"}</span>
            </div>
          ))}
        </section>
      )}
      {tab === "overview" && (
        <div className="cr-gx">
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <section className="cr-cd">
              <div className="cr-ch"><h2>Personal information</h2>{c.editable && <button type="button" className="cr-btn cr-sm" onClick={() => setModal({ type: "edit" })}>Edit</button>}</div>
              <div className="cr-g2" style={{ gap: "0 24px" }}>
                <div>
                  <div className="cr-kv2"><span>Name (as per PAN)</span><b>{c.name}</b></div>
                  <div className="cr-kv2"><span>Date of birth</span><b>{c.dob ? `${dayY(c.dob)} · ${age(c.dob)} yrs` : "—"}</b></div>
                  <div className="cr-kv2"><span>Gender</span><b>{c.gender || "—"}</b></div>
                </div>
                <div>
                  <div className="cr-kv2"><span>Email</span><b>{c.email || "—"}</b></div>
                  <div className="cr-kv2"><span>Phone</span><b className="cr-mask">{c.phone || "—"}</b></div>
                  <div className="cr-kv2"><span>WhatsApp</span><b className="cr-mask">{c.whatsapp || "—"}</b></div>
                </div>
              </div>
            </section>
            {!c.identity.hidden && (
              <section className="cr-cd">
                <div className="cr-ch"><h2>Identity &amp; bank</h2><span className="cr-lock">Masked</span></div>
                <div className="cr-g2" style={{ gap: "0 24px" }}>
                  <div>
                    <div className="cr-kv2"><span>Aadhaar</span><b className="cr-mask">{c.identity.aadhaar || "—"} {admin && c.identity.hasAadhaar && <button type="button" className="cr-btn cr-sm" onClick={() => setModal({ type: "reveal", field: "aadhaar" })}>Show</button>}</b></div>
                    <div className="cr-kv2"><span>PAN</span><b className="cr-mask">{c.identity.pan || "—"} {admin && c.identity.hasPan && <button type="button" className="cr-btn cr-sm" onClick={() => setModal({ type: "reveal", field: "pan" })}>Show</button>}</b></div>
                    <div className="cr-kv2"><span>Name on PAN</span><b>{c.identity.panName || "—"}</b></div>
                  </div>
                  <div>
                    <div className="cr-kv2"><span>Bank</span><b>{c.bank.bankName || "—"}</b></div>
                    <div className="cr-kv2"><span>Account</span><b className="cr-mask">{c.bank.account || "—"} {admin && c.bank.hasAccount && <button type="button" className="cr-btn cr-sm" onClick={() => setModal({ type: "reveal", field: "account" })}>Show</button>}</b></div>
                    <div className="cr-kv2"><span>IFSC · holder</span><b>{c.bank.ifsc || "—"} · {c.bank.holder || "—"}</b></div>
                  </div>
                </div>
              </section>
            )}
            <section className="cr-cd">
              <div className="cr-ch"><h2>Referral chain</h2><span>Who brought this candidate</span></div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
                {c.franchisor && <span style={{ padding: "8px 12px", borderRadius: "10px", background: "#fef0e6", color: "#93370d", fontSize: "12.5px", fontWeight: 700 }}>Franchisor · {c.franchisor}</span>}
                {c.franchisee && <span style={{ padding: "8px 12px", borderRadius: "10px", background: "#e8eefd", color: "#1e3a8a", fontSize: "12.5px", fontWeight: 700 }}>Franchisee · {c.franchisee}</span>}
                {(c.collaborator || c.student) && <span style={{ padding: "8px 12px", borderRadius: "10px", background: "#f1f5f9", color: "#3e4c59", fontSize: "12.5px", fontWeight: 700 }}>{c.collaborator ? `Collaborator · ${c.collaborator}` : `Student · ${c.student}`}</span>}
                <span style={{ padding: "8px 12px", borderRadius: "10px", background: "#e6f4f2", color: "#0b5f58", fontSize: "12.5px", fontWeight: 700 }}>Candidate · {c.name}</span>
              </div>
              <div className="cr-g2" style={{ gap: "0 24px" }}>
                <div>
                  <div className="cr-kv2"><span>Referred by</span><b>{c.referrer.name}</b></div>
                  <div className="cr-kv2"><span>Referral type</span><b style={{ textTransform: "capitalize" }}>{c.referrer.type === "admin" ? "CLC team" : c.referrer.type}</b></div>
                  <div className="cr-kv2"><span>Collaborator</span><b style={c.collaborator ? undefined : { color: "#5b6b79" }}>{c.collaborator || "—"}</b></div>
                  <div className="cr-kv2"><span>Student referrer</span><b style={c.student ? undefined : { color: "#5b6b79" }}>{c.student || "—"}</b></div>
                </div>
                <div>
                  <div className="cr-kv2"><span>State</span><b>{c.state || "—"}</b></div>
                  <div className="cr-kv2"><span>District</span><b>{c.district || "—"}</b></div>
                  <div className="cr-kv2"><span>Division</span><b>{c.division}</b></div>
                  <div className="cr-kv2"><span>Program</span><b>{c.program} · {c.durationMonths} mo</b></div>
                </div>
              </div>
            </section>
            <section className="cr-cd">
              <div className="cr-ch"><h2>Fees summary</h2>{role !== "collaborator" && role !== "student" && <MoreLink to={`/account/fees/${c.id}`}>Open fees →</MoreLink>}</div>
              <div className="cr-k4" style={{ gap: "10px" }}>
                <div className="cr-kp" style={{ background: "#f8fafc" }}><span className="cr-kl">Total payable</span><span className="cr-kv" style={{ fontSize: "20px" }}>{inr(c.fees.finalPayable)}</span></div>
                <div className="cr-kp" style={{ background: "#f8fafc" }}><span className="cr-kl">Paid</span><span className="cr-kv" style={{ fontSize: "20px" }}>{inr(c.paidAmount)}</span></div>
                <div className="cr-kp" style={{ background: "#f8fafc" }}><span className="cr-kl">EMI plan</span><span className="cr-kv" style={{ fontSize: "20px" }}>{c.fees.tenure} × {inr(c.fees.emi)}</span></div>
                <div className="cr-kp" style={{ background: "#f8fafc" }}><span className="cr-kl">First EMI</span><span className="cr-kv" style={{ fontSize: "20px" }}>{c.fees.firstDueDate ? day(c.fees.firstDueDate) : "After admission"}</span></div>
              </div>
            </section>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <section className="cr-cd">
              <div className="cr-ch"><h2>Status</h2><button type="button" className="cr-btn cr-sm" onClick={() => setTab("timeline")}>Full timeline</button></div>
              <div className="cr-tl">
                {c.stage === "Rejected" ? (
                  <div className="cr-tli cr-now"><i>✕</i><span><b>Rejected</b><span className="cr-sm2">{c.rejectReason}</span></span></div>
                ) : (
                  FLOW.map((s, i) => {
                    const t = at(s);
                    const done = i < stepIdx || (i === stepIdx && s === "Admitted");
                    const now = i === stepIdx && s !== "Admitted";
                    return (
                      <div key={s} className={`cr-tli${done ? " cr-done" : now ? " cr-now" : ""}`}>
                        <i>{done ? "✓" : i + 1}</i>
                        <span><b style={done || now ? undefined : { color: "#5b6b79" }}>{s}</b>{t && <span className="cr-sm2">{dateTime(t.at)}{t.by ? ` · by ${t.by}` : ""}</span>}</span>
                      </div>
                    );
                  })
                )}
              </div>
            </section>
            <section className="cr-cd">
              <div className="cr-ch"><h2>Who opened sensitive data</h2><span className="cr-lock">Access log</span></div>
              {log?.map((a, i) => (
                <div key={i} className="cr-kv2"><span>{a.what} · {a.by}{a.role ? ` (${a.role})` : ""}{a.reason ? ` · ${a.reason}` : ""}</span><b style={{ fontWeight: 500, color: "#5b6b79" }}>{dateTime(a.at)}</b></div>
              ))}
              {log && !log.length && <Empty>Nobody has opened the full Aadhaar, PAN, bank number or document images.</Empty>}
              <p className="cr-hint">Franchisor and franchisee see masked values only.</p>
            </section>
          </div>
        </div>
      )}
      {modal?.type === "stage" && <StageModal c={c} preset={modal.preset} onClose={() => setModal(null)} toast={toast} />}
      {modal?.type === "reveal" && <RevealModal c={c} field={modal.field} onClose={() => setModal(null)} toast={toast} />}
      {modal?.type === "edit" && <EditModal c={c} onClose={() => setModal(null)} toast={toast} />}
      {toast.node}
    </Page>
  );
}
