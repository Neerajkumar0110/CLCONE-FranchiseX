// Generated from the approved design (CLC Franchise & Referral, Phase 1 UI).
// Sample data only — no API calls.
import { useState } from "react";
import UserMenu from "../components/UserMenu";

const ROWS0 = [{"queue":"waiting"},{"queue":"waiting"},{"queue":"waiting"},{"queue":"waiting"},{"queue":"waiting"}];

export default function DocumentsVerification() {
  const [f, setF] = useState({"queue":"waiting","why":"Verifying PAN details for admission"});
  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value }));
  const keep0 = (r) => r.queue === f.queue;
  return (
    <div className="cr-mn">
    <header className="cr-tb">
      <nav className="cr-bc" aria-label="Breadcrumb">Franchise &amp; Referral / <b>Documents &amp; Verification</b></nav>
      <div className="cr-srch"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5b6b79" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg><label htmlFor="s9" className="cr-sr">Search</label><input id="s9" placeholder="Search candidate ID or name…" /></div>
      <span className="cr-role">Verification team · Ritu Saxena</span>
      <UserMenu initials="RS" />
    </header>
    <main className="cr-pg">
      <div className="cr-hrow">
        <div><h1 className="cr-ttl">Documents &amp; Verification</h1><p className="cr-sub">Check Aadhaar, PAN and bank proof. Numbers stay masked; opening a full document is logged.</p></div>
        <div className="cr-acts"><label htmlFor="dq" className="cr-sr">Queue</label><select id="dq" className="cr-sel" value={f.queue} onChange={set("queue")}><option value="waiting">Waiting for me · 64</option><option value="rejected">Rejected · 9</option><option value="verified">Verified today · 23</option></select></div>
      </div>
      <div className="cr-k4">
        <div className="cr-kp"><span className="cr-kl">Waiting verification</span><span className="cr-kv">64</span><span className="cr-kd cr-w">18 older than 3 days</span></div>
        <div className="cr-kp"><span className="cr-kl">Documents missing</span><span className="cr-kv">52</span><span className="cr-kd cr-r">PAN in 21 · Aadhaar back in 17</span></div>
        <div className="cr-kp"><span className="cr-kl">Verified today</span><span className="cr-kv">23</span><span className="cr-kd">Avg. 4 min each</span></div>
        <div className="cr-kp"><span className="cr-kl">Bank checks failed</span><span className="cr-kv">6</span><span className="cr-kd cr-r">Name mismatch</span></div>
      </div>

      <div className="cr-gx">
        <section className="cr-cd">
          <div className="cr-ch"><h2>Verification queue</h2><span>Oldest first</span></div>
          <div className="cr-tw">
            <table className="cr-tbl" style={{ minWidth: "640px" }}>
              <thead><tr><th scope="col" style={{ width: "26%" }}>Candidate</th><th scope="col" style={{ width: "16%" }}>Aadhaar</th><th scope="col" style={{ width: "16%" }}>PAN</th><th scope="col" style={{ width: "16%" }}>Bank</th><th scope="col" style={{ width: "12%" }}>Waiting</th><th scope="col" style={{ width: "14%" }}>Action</th></tr></thead>
              <tbody>
                <tr hidden={!keep0(ROWS0[0])}><td style={{ background: "#f3fbf8" }}><b>Ananya Mishra</b><span className="cr-sm2 cr-mask">CLC-R-24517</span></td><td style={{ background: "#f3fbf8" }}><span className="cr-bdg cr-s-rev">Back pending</span></td><td style={{ background: "#f3fbf8" }}><span className="cr-bdg cr-s-pro">To check</span></td><td style={{ background: "#f3fbf8" }}><span className="cr-bdg cr-s-ok">Verified</span></td><td style={{ background: "#f3fbf8" }}>1 day</td><td style={{ background: "#f3fbf8" }}><button type="button" className="cr-btn cr-sm cr-p">Reviewing</button></td></tr>
                <tr hidden={!keep0(ROWS0[1])}><td><b>Saurabh Tiwari</b><span className="cr-sm2 cr-mask">CLC-R-24509</span></td><td><span className="cr-bdg cr-s-pro">To check</span></td><td><span className="cr-bdg cr-s-pro">To check</span></td><td><span className="cr-bdg cr-s-doc">Name mismatch</span></td><td style={{ color: "#b42318" }}>5 days</td><td><button type="button" className="cr-btn cr-sm">Review</button></td></tr>
                <tr hidden={!keep0(ROWS0[2])}><td><b>Tanvi Agrawal</b><span className="cr-sm2 cr-mask">CLC-R-24513</span></td><td><span className="cr-bdg cr-s-ok">Verified</span></td><td><span className="cr-bdg cr-s-doc">Missing</span></td><td><span className="cr-bdg cr-s-gr">Not added</span></td><td>3 days</td><td><button type="button" className="cr-btn cr-sm">Remind</button></td></tr>
                <tr hidden={!keep0(ROWS0[3])}><td><b>Rohit Yadav</b><span className="cr-sm2 cr-mask">CLC-R-24516</span></td><td><span className="cr-bdg cr-s-doc">Missing</span></td><td><span className="cr-bdg cr-s-doc">Missing</span></td><td><span className="cr-bdg cr-s-gr">Not added</span></td><td>1 day</td><td><button type="button" className="cr-btn cr-sm">Remind</button></td></tr>
                <tr hidden={!keep0(ROWS0[4])}><td><b>Mehul Bansal</b><span className="cr-sm2 cr-mask">CLC-R-24502</span></td><td><span className="cr-bdg cr-s-pro">To check</span></td><td><span className="cr-bdg cr-s-ok">Verified</span></td><td><span className="cr-bdg cr-s-ok">Verified</span></td><td>2 days</td><td><button type="button" className="cr-btn cr-sm">Review</button></td></tr>
                {!ROWS0.some(keep0) && <tr><td colSpan={6} style={{ padding: "22px 12px", textAlign: "center", color: "#5b6b79" }}>No records match these filters.</td></tr>}
              </tbody>
            </table>
          </div>
          <div className="cr-pgn"><span>Showing 1–5 of 64</span><div style={{ display: "flex", gap: "6px" }}><button type="button" className="cr-pgb" aria-label="Previous page">‹</button><button type="button" className="cr-pgb cr-on" aria-current="page">1</button><button type="button" className="cr-pgb">2</button><button type="button" className="cr-pgb" aria-label="Next page">›</button></div></div>
        </section>

        <section className="cr-cd" style={{ display: "flex", flexDirection: "column", gap: "12px", position: "relative" }}>
          <div className="cr-ch" style={{ margin: "0" }}><h2>PAN card · Ananya Mishra</h2><span className="cr-bdg cr-s-pro">To check</span></div>
          <div style={{ position: "relative", height: "170px", borderRadius: "12px", overflow: "hidden", background: "repeating-linear-gradient(135deg,#e2e8f0 0 12px,#eef2f6 12px 24px)", display: "grid", placeItems: "center" }}>
            <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", padding: "12px 16px", borderRadius: "12px", background: "rgba(255,255,255,.92)", fontSize: "12.5px", color: "#3e4c59", textAlign: "center" }}><b style={{ color: "#0f1e2b" }}>Preview blurred</b>Opening the full image is logged with your reason.<button type="button" className="cr-btn cr-sm cr-p">View full document</button></span>
          </div>
          <div className="cr-kv2"><span>PAN number</span><b className="cr-mask">ABCPM••••K</b></div>
          <div className="cr-kv2"><span>Name on PAN (read)</span><b>ANANYA MISHRA</b></div>
          <div className="cr-kv2"><span>Name in referral form</span><b>ANANYA MISHRA</b></div>
          <fieldset style={{ border: "0", padding: "0", margin: "4px 0 0", display: "flex", flexDirection: "column", gap: "8px" }}><legend className="cr-lbl">Checks</legend>
            <label htmlFor="c1" style={{ display: "flex", gap: "8px", alignItems: "center", fontSize: "13px" }}><input id="c1" type="checkbox" defaultChecked style={{ accentColor: "#0f766e" }} />Name matches exactly</label>
            <label htmlFor="c2" style={{ display: "flex", gap: "8px", alignItems: "center", fontSize: "13px" }}><input id="c2" type="checkbox" defaultChecked style={{ accentColor: "#0f766e" }} />Date of birth matches (14 Mar 2003)</label>
            <label htmlFor="c3" style={{ display: "flex", gap: "8px", alignItems: "center", fontSize: "13px" }}><input id="c3" type="checkbox" style={{ accentColor: "#0f766e" }} />Photo and all four corners clear</label>
          </fieldset>
          <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}><button type="button" className="cr-btn" style={{ color: "#b42318" }}>Reject…</button><button type="button" className="cr-btn cr-p">Mark verified</button></div>

          <div role="dialog" aria-modal="true" aria-labelledby="dlg-t" style={{ position: "absolute", left: "12px", right: "12px", top: "96px", padding: "18px", borderRadius: "14px", background: "#ffffff", border: "1px solid #cfd8e1", boxShadow: "0 24px 60px rgba(11,34,48,.3)", display: "flex", flexDirection: "column", gap: "12px" }}>
            <h3 id="dlg-t" style={{ margin: "0", fontFamily: "'Space Grotesk', Inter, sans-serif", fontSize: "16px" }}>Open the full PAN card?</h3>
            <p style={{ margin: "0", fontSize: "13px", color: "#3e4c59", lineHeight: "1.5" }}>The unmasked image will show for 2 minutes. Your name, time and reason are saved in the access log.</p>
            <div><label className="cr-lbl" htmlFor="why">Reason</label><select id="why" className="cr-inp" value={f.why} onChange={set("why")}><option value="Verifying PAN details for admission">Verifying PAN details for admission</option><option value="Candidate asked for a correction">Candidate asked for a correction</option><option value="Bank name mismatch check">Bank name mismatch check</option></select></div>
            <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}><button type="button" className="cr-btn">Cancel</button><button type="button" className="cr-btn cr-p">Open for 2 minutes</button></div>
          </div>
        </section>
      </div>

      <section className="cr-cd">
        <div className="cr-ch"><h2>Who can see what</h2><span>Access permissions for identity and bank data</span></div>
        <div className="cr-tw">
          <table className="cr-tbl" style={{ minWidth: "720px" }}>
            <thead><tr><th scope="col" style={{ width: "22%" }}>Role</th><th scope="col" style={{ width: "20%" }}>Aadhaar</th><th scope="col" style={{ width: "20%" }}>PAN</th><th scope="col" style={{ width: "20%" }}>Bank account</th><th scope="col" style={{ width: "18%" }}>Document images</th></tr></thead>
            <tbody>
              <tr><th scope="row" style={{ textAlign: "left", padding: "11px 12px", borderBottom: "1px solid #eef2f6" }}>Super Admin</th><td>Full, logged</td><td>Full, logged</td><td>Full, logged</td><td>Full, logged</td></tr>
              <tr><th scope="row" style={{ textAlign: "left", padding: "11px 12px", borderBottom: "1px solid #eef2f6" }}>Verification team</th><td>Full, logged</td><td>Full, logged</td><td>Last 4 digits</td><td>Full, logged</td></tr>
              <tr><th scope="row" style={{ textAlign: "left", padding: "11px 12px", borderBottom: "1px solid #eef2f6" }}>Finance</th><td>Last 4 digits</td><td>Masked</td><td>Full, logged</td><td>None</td></tr>
              <tr><th scope="row" style={{ textAlign: "left", padding: "11px 12px", borderBottom: "1px solid #eef2f6" }}>Franchisor / Franchisee</th><td>Last 4 digits</td><td>Masked</td><td>Last 4 digits</td><td>Status only</td></tr>
              <tr><th scope="row" style={{ textAlign: "left", padding: "11px 12px" }}>Collaborator / Student</th><td>Hidden</td><td>Hidden</td><td>Hidden</td><td>Status only</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  </div>
  );
}
