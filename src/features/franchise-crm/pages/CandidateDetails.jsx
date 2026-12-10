// Generated from the approved design (CLC Franchise & Referral, Phase 1 UI).
// Sample data only — no API calls.
import { Link } from "react-router-dom";
import { useState } from "react";
import UserMenu from "../components/UserMenu";

const TAB_ON = { minHeight: "40px", padding: "0 14px", border: "0", borderBottom: "2px solid #0f766e", background: "none", font: "inherit", fontWeight: "700", color: "#0f766e", cursor: "pointer" };
const TAB_OFF = { minHeight: "40px", padding: "0 14px", border: "0", borderBottom: "2px solid transparent", background: "none", font: "inherit", fontWeight: "600", color: "#3e4c59", cursor: "pointer" };

// Same events as the referral timeline (sample data).
const NOTES = [
  ["5 Dec 2026, 11:20 am", "Reminder sent", "WhatsApp + email to candidate and franchisee for the Aadhaar back photo."],
  ["3 Dec 2026, 4:05 pm", "Ritu Saxena · Admissions team", "Profile fine, waiting for Aadhaar back."],
  ["2 Dec 2026, 4:12 pm", "Amit Joshi · Vijay Nagar Franchise", "Referred after a counselling call. Prefers the 24-month EMI."],
];

function NotesPanel() {
  const [text, setText] = useState("");
  const [notes, setNotes] = useState(NOTES);
  // Phase 1: the note is kept on this screen only (no API yet).
  const save = () => {
    const when = new Date().toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });
    setNotes((list) => [[when, "You", text.trim()], ...list]);
    setText("");
  };
  return (
    <section className="cr-cd">
      <div className="cr-ch"><h2>Notes</h2><span>Visible to the admissions team and the referrer</span></div>
      <label className="cr-lbl" htmlFor="nt">Add a note</label>
      <textarea id="nt" className="cr-inp" rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a note about this candidate…" style={{ padding: "10px 12px", resize: "vertical" }} />
      <div style={{ display: "flex", justifyContent: "flex-end", margin: "10px 0 6px" }}><button type="button" className="cr-btn cr-p" disabled={!text.trim()} onClick={save}>Save note</button></div>
      {notes.map(([when, who, body], i) => (
        <div key={`${when}-${i}`} className="cr-kv2" style={{ flexDirection: "column", gap: "4px" }}>
          <span style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}><b style={{ color: "#0f1e2b" }}>{who}</b><span>{when}</span></span>
          <span style={{ color: "#3e4c59" }}>{body}</span>
        </div>
      ))}
    </section>
  );
}

export default function CandidateDetails() {
  const [tab, setTab] = useState("overview");
  return (
    <div className="cr-mn">
    <header className="cr-tb">
      <nav className="cr-bc" aria-label="Breadcrumb">Franchise &amp; Referral / Candidates / <b>Ananya Mishra</b></nav>
      <div className="cr-srch"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5b6b79" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg><label htmlFor="s8" className="cr-sr">Search</label><input id="s8" placeholder="Search candidates…" /></div>
      <span className="cr-role">Admissions team · All India</span>
      <UserMenu initials="NK" />
    </header>
    <main className="cr-pg">
      <section className="cr-cd" style={{ display: "flex", flexWrap: "wrap", gap: "18px", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", gap: "16px", alignItems: "center", minWidth: "0" }}>
          <span style={{ width: "60px", height: "60px", borderRadius: "16px", background: "#0b2230", color: "#fff", display: "grid", placeItems: "center", fontFamily: "'Space Grotesk', Inter, sans-serif", fontSize: "22px", fontWeight: "700" }}>AM</span>
          <div style={{ minWidth: "0" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}><h1 className="cr-ttl" style={{ fontSize: "24px" }}>Ananya Mishra</h1><span className="cr-bdg cr-s-doc">Documents Pending</span><span className="cr-bdg cr-s-rev">Payment Pending</span></div>
            <p className="cr-sub"><span className="cr-mask">CLC-R-24517</span> · Data Science &amp; AI · InternX-AI Elite (12 months) · B2C Internship · referred 2 Dec 2026</p>
          </div>
        </div>
        <div className="cr-acts"><button type="button" className="cr-btn">Request documents</button><button type="button" className="cr-btn">Add note</button><button type="button" className="cr-btn cr-p">Approve candidate</button></div>
      </section>

      <div role="tablist" aria-label="Candidate sections" style={{ display: "flex", flexWrap: "wrap", gap: "6px", borderBottom: "1px solid #e2e8f0" }}>
        <button type="button" role="tab" aria-selected={tab === "overview"} onClick={() => setTab("overview")} style={tab === "overview" ? TAB_ON : TAB_OFF}>Overview</button>
        <Link to="/account/documents" style={{ display: "inline-flex", alignItems: "center", minHeight: "40px", padding: "0 14px", color: "#3e4c59", fontWeight: "600" }}>Documents (2/3)</Link>
        <Link to="/account/fees" style={{ display: "inline-flex", alignItems: "center", minHeight: "40px", padding: "0 14px", color: "#3e4c59", fontWeight: "600" }}>Fees &amp; EMI</Link>
        <Link to="/account/tracking" style={{ display: "inline-flex", alignItems: "center", minHeight: "40px", padding: "0 14px", color: "#3e4c59", fontWeight: "600" }}>Timeline</Link>
        <button type="button" role="tab" aria-selected={tab === "notes"} onClick={() => setTab("notes")} style={tab === "notes" ? TAB_ON : TAB_OFF}>Notes (3)</button>
      </div>

      {tab === "notes" ? <NotesPanel /> : (
      <div className="cr-gx">
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <section className="cr-cd">
            <div className="cr-ch"><h2>Personal information</h2><button type="button" className="cr-btn cr-sm">Edit</button></div>
            <div className="cr-g2" style={{ gap: "0 24px" }}>
              <div><div className="cr-kv2"><span>Name (as per PAN)</span><b>ANANYA MISHRA</b></div><div className="cr-kv2"><span>Date of birth</span><b>14 Mar 2003 · 23 yrs</b></div><div className="cr-kv2"><span>Gender</span><b>Female</b></div></div>
              <div><div className="cr-kv2"><span>Email</span><b>ananya.mishra03@gmail.com</b></div><div className="cr-kv2"><span>Phone</span><b className="cr-mask">+91 98••• ••120</b></div><div className="cr-kv2"><span>WhatsApp</span><b className="cr-mask">+91 98••• ••120</b></div></div>
            </div>
          </section>
          <section className="cr-cd">
            <div className="cr-ch"><h2>Referral chain</h2><span>Who brought this candidate</span></div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
              <span style={{ padding: "8px 12px", borderRadius: "10px", background: "#fef0e6", color: "#93370d", fontSize: "12.5px", fontWeight: "700" }}>Franchisor · Malwa EduVentures</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5b6b79" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"></path></svg>
              <span style={{ padding: "8px 12px", borderRadius: "10px", background: "#e8eefd", color: "#1e3a8a", fontSize: "12.5px", fontWeight: "700" }}>Franchisee · Vijay Nagar Franchise</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5b6b79" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"></path></svg>
              <span style={{ padding: "8px 12px", borderRadius: "10px", background: "#e6f4f2", color: "#0b5f58", fontSize: "12.5px", fontWeight: "700" }}>Candidate · Ananya Mishra</span>
            </div>
            <div className="cr-g2" style={{ gap: "0 24px" }}>
              <div><div className="cr-kv2"><span>Referred by</span><b>Vijay Nagar Franchise</b></div><div className="cr-kv2"><span>Referral type</span><b>Franchisee</b></div><div className="cr-kv2"><span>Collaborator</span><b style={{ color: "#5b6b79" }}>—</b></div><div className="cr-kv2"><span>Student referrer</span><b style={{ color: "#5b6b79" }}>—</b></div></div>
              <div><div className="cr-kv2"><span>State</span><b>Madhya Pradesh</b></div><div className="cr-kv2"><span>District</span><b>Indore</b></div><div className="cr-kv2"><span>Division</span><b>B2C Internship</b></div><div className="cr-kv2"><span>Program</span><b>InternX-AI Elite · 12 mo</b></div></div>
            </div>
          </section>
          <section className="cr-cd">
            <div className="cr-ch"><h2>Fees summary</h2><Link to="/account/fees" style={{ fontSize: "12.5px", fontWeight: "700" }}>Open fees →</Link></div>
            <div className="cr-k4" style={{ gap: "10px" }}>
              <div className="cr-kp" style={{ background: "#f8fafc" }}><span className="cr-kl">Total payable</span><span className="cr-kv" style={{ fontSize: "20px" }}>₹1,33,312</span></div>
              <div className="cr-kp" style={{ background: "#f8fafc" }}><span className="cr-kl">Paid</span><span className="cr-kv" style={{ fontSize: "20px" }}>₹0</span></div>
              <div className="cr-kp" style={{ background: "#f8fafc" }}><span className="cr-kl">EMI plan</span><span className="cr-kv" style={{ fontSize: "20px" }}>24 × ₹5,555</span></div>
              <div className="cr-kp" style={{ background: "#f8fafc" }}><span className="cr-kl">First EMI</span><span className="cr-kv" style={{ fontSize: "20px" }}>5 Jan</span></div>
            </div>
          </section>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <section className="cr-cd">
            <div className="cr-ch"><h2>Status</h2><Link to="/account/tracking" style={{ fontSize: "12.5px", fontWeight: "700" }}>Full timeline →</Link></div>
            <div className="cr-tl">
              <div className="cr-tli cr-done"><i>✓</i><span><b>New Referral</b><span className="cr-sm2">2 Dec, 4:12 pm · by Amit Joshi</span></span></div>
              <div className="cr-tli cr-done"><i>✓</i><span><b>Under Review</b><span className="cr-sm2">3 Dec · Admissions team</span></span></div>
              <div className="cr-tli cr-now"><i>3</i><span><b>Documents Pending</b><span className="cr-sm2">Aadhaar back still uploading</span></span></div>
              <div className="cr-tli"><i>4</i><span><b style={{ color: "#5b6b79" }}>Verification Pending</b></span></div>
              <div className="cr-tli"><i>5</i><span><b style={{ color: "#5b6b79" }}>Approved → Admitted</b></span></div>
            </div>
          </section>
          <section className="cr-cd">
            <div className="cr-ch"><h2>Who opened sensitive data</h2><span className="cr-lock">Access log</span></div>
            <div className="cr-kv2"><span>Aadhaar viewed · Ritu (Verification)</span><b style={{ fontWeight: "500", color: "#5b6b79" }}>10 Dec, 11:05</b></div>
            <div className="cr-kv2"><span>Bank no. viewed · Finance bot</span><b style={{ fontWeight: "500", color: "#5b6b79" }}>10 Dec, 10:41</b></div>
            <div className="cr-kv2"><span>PAN viewed · Ritu (Verification)</span><b style={{ fontWeight: "500", color: "#5b6b79" }}>9 Dec, 6:20</b></div>
            <p className="cr-hint">Franchisor and franchisee see masked values only.</p>
          </section>
        </div>
      </div>
      )}
    </main>
  </div>
  );
}
