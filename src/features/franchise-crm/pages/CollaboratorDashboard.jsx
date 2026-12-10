// Generated from the approved design (CLC Franchise & Referral, Phase 1 UI).
// Sample data only — no API calls.
import { Link } from "react-router-dom";
import UserMenu from "../components/UserMenu";

export default function CollaboratorDashboard() {
  return (
    <div className="cr-mn">
    <header className="cr-tb">
      <nav className="cr-bc" aria-label="Breadcrumb">Franchise &amp; Referral / <b>My Collaboration</b></nav>
      <div className="cr-srch"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5b6b79" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg><label htmlFor="s5" className="cr-sr">Search</label><input id="s5" placeholder="Search my referrals…" /></div>
      <span className="cr-role cr-pu">Collaborator · TechMentor Studio</span>
      <button type="button" className="cr-ib" aria-label="Notifications"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path></svg></button>
      <UserMenu initials="SG" />
    </header>
    <main className="cr-pg">
      <div className="cr-hrow">
        <div><h1 className="cr-ttl">TechMentor Studio</h1><p className="cr-sub">Coding classes in Lucknow · collaborating with CLC since Sep 2026 · contact Sneha Gupta</p></div>
        <div className="cr-acts"><Link to="/account/referral-form" className="cr-btn cr-p">Refer a candidate</Link></div>
      </div>

      <div className="cr-k4">
        <div className="cr-kp"><span className="cr-kl">My referrals</span><span className="cr-kv">31</span><span className="cr-kd">+5 this month</span></div>
        <div className="cr-kp"><span className="cr-kl">Admitted</span><span className="cr-kv">9</span><span className="cr-kd cr-n">29% conversion</span></div>
        <div className="cr-kp"><span className="cr-kl">Earnings to date</span><span className="cr-kv">₹54,000</span><span className="cr-kd cr-n">₹6,000 per admission</span></div>
        <div className="cr-kp"><span className="cr-kl">Pending payout</span><span className="cr-kv">₹12,000</span><span className="cr-kd cr-w">Paid on 5 Jan</span></div>
      </div>

      <div className="cr-gx">
        <section className="cr-cd">
          <div className="cr-ch"><h2>My referrals</h2><span>Only candidates you referred</span></div>
          <div className="cr-tw">
            <table className="cr-tbl" style={{ minWidth: "640px" }}>
              <thead><tr><th scope="col" style={{ width: "26%" }}>Candidate</th><th scope="col" style={{ width: "28%" }}>Program</th><th scope="col" style={{ width: "22%" }}>Status</th><th scope="col" style={{ width: "24%" }} className="cr-num">Your earning</th></tr></thead>
              <tbody>
                <tr><td><b>Saurabh Tiwari</b><span className="cr-sm2">CLC-R-24509 · 5 Dec</span></td><td>Data Analytics · 12 mo</td><td><span className="cr-bdg cr-s-rev">Verification Pending</span></td><td className="cr-num" style={{ color: "#5b6b79" }}>After admission</td></tr>
                <tr><td><b>Ayesha Siddiqui</b><span className="cr-sm2">CLC-R-24466 · 18 Nov</span></td><td>Data Science &amp; AI · 12 mo</td><td><span className="cr-bdg cr-s-ok">Admitted</span></td><td className="cr-num"><b>₹6,000</b><span className="cr-sm2">Pending payout</span></td></tr>
                <tr><td><b>Vivek Srivastava</b><span className="cr-sm2">CLC-R-24431 · 2 Nov</span></td><td>AI Agents &amp; Automation · 12 mo</td><td><span className="cr-bdg cr-s-ok">Admitted</span></td><td className="cr-num"><b>₹6,000</b><span className="cr-sm2">Pending payout</span></td></tr>
                <tr><td><b>Ritika Pandey</b><span className="cr-sm2">CLC-R-24390 · 21 Oct</span></td><td>Python with AI · 6 mo</td><td><span className="cr-bdg cr-s-ok">Admitted</span></td><td className="cr-num"><b>₹6,000</b><span className="cr-sm2">Paid 5 Nov</span></td></tr>
                <tr><td><b>Mohd. Arif</b><span className="cr-sm2">CLC-R-24377 · 15 Oct</span></td><td>Data Analytics · 6 mo</td><td><span className="cr-bdg cr-s-gr">Rejected</span></td><td className="cr-num" style={{ color: "#5b6b79" }}>—</td></tr>
              </tbody>
            </table>
          </div>
        </section>
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <section className="cr-cd">
            <div className="cr-ch"><h2>Your referral link</h2></div>
            <div style={{ display: "flex", gap: "8px" }}><label htmlFor="lnk" className="cr-sr">Referral link</label><input id="lnk" className="cr-inp cr-ro cr-mask" defaultValue="careerlabconsulting.com/r/TMS-LKO-0912" readOnly /><button type="button" className="cr-btn cr-p">Copy</button></div>
            <p className="cr-hint">142 visits · 31 forms submitted through this link.</p>
          </section>
          <section className="cr-cd">
            <div className="cr-ch"><h2>Payouts</h2><span>Bank ****4821</span></div>
            <div className="cr-kv2"><span>Nov 2026 · 2 admissions</span><b style={{ color: "#0b7a55" }}>₹12,000 paid</b></div>
            <div className="cr-kv2"><span>Oct 2026 · 3 admissions</span><b style={{ color: "#0b7a55" }}>₹18,000 paid</b></div>
            <div className="cr-kv2"><span>Dec 2026 · 2 so far</span><b style={{ color: "#b54708" }}>₹12,000 due 5 Jan</b></div>
          </section>
        </div>
      </div>

      <section className="cr-cd">
        <div className="cr-ch"><h2>Collaboration profile</h2><div className="cr-acts"><span className="cr-bdg cr-s-ok">Verified</span><button type="button" className="cr-btn cr-sm">Edit profile</button></div></div>
        <fieldset style={{ border: "0", padding: "0", margin: "0 0 16px" }}>
          <legend className="cr-lbl">I collaborate as</legend>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "10px" }}>
            <label htmlFor="t1" className="cr-rc" style={{ display: "flex", gap: "10px", alignItems: "flex-start", padding: "12px", borderRadius: "12px", cursor: "pointer" }}><input id="t1" type="radio" name="ctype" defaultChecked style={{ accentColor: "#0f766e", marginTop: "2px" }} /><span><b style={{ fontSize: "13.5px" }}>Business owner</b><span className="cr-sm2">I run my own institute or shop</span></span></label>
            <label htmlFor="t2" className="cr-rc" style={{ display: "flex", gap: "10px", alignItems: "flex-start", padding: "12px", borderRadius: "12px", cursor: "pointer" }}><input id="t2" type="radio" name="ctype" style={{ accentColor: "#0f766e", marginTop: "2px" }} /><span><b style={{ fontSize: "13.5px" }}>Student</b><span className="cr-sm2">I study and refer friends</span></span></label>
            <label htmlFor="t3" className="cr-rc" style={{ display: "flex", gap: "10px", alignItems: "flex-start", padding: "12px", borderRadius: "12px", cursor: "pointer" }}><input id="t3" type="radio" name="ctype" style={{ accentColor: "#0f766e", marginTop: "2px" }} /><span><b style={{ fontSize: "13.5px" }}>Freelancer / professional</b><span className="cr-sm2">Trainer, counsellor, consultant</span></span></label>
            <label htmlFor="t4" className="cr-rc" style={{ display: "flex", gap: "10px", alignItems: "flex-start", padding: "12px", borderRadius: "12px", cursor: "pointer" }}><input id="t4" type="radio" name="ctype" style={{ accentColor: "#0f766e", marginTop: "2px" }} /><span><b style={{ fontSize: "13.5px" }}>Existing partner</b><span className="cr-sm2">Already works with CLC</span></span></label>
          </div>
        </fieldset>
        <div className="cr-f3">
          <div><label className="cr-lbl" htmlFor="bn">Business name</label><input id="bn" className="cr-inp" defaultValue="TechMentor Studio" /></div>
          <div><label className="cr-lbl" htmlFor="cp">Contact person</label><input id="cp" className="cr-inp" defaultValue="Sneha Gupta" /></div>
          <div><label className="cr-lbl" htmlFor="ct">City / district</label><input id="ct" className="cr-inp" defaultValue="Lucknow, Uttar Pradesh" /></div>
          <div><label className="cr-lbl" htmlFor="wk">Your existing work</label><input id="wk" className="cr-inp" defaultValue="Coding classes, 120 students" /></div>
          <div><label className="cr-lbl" htmlFor="gs">GSTIN (optional)</label><input id="gs" className="cr-inp" defaultValue="09ABCPG1234K1Z8" /></div>
          <div><label className="cr-lbl" htmlFor="bk">Payout bank account</label><input id="bk" className="cr-inp cr-ro cr-mask" defaultValue="HDFC Bank · ****4821" readOnly /><div className="cr-hint">Change needs re-verification.</div></div>
        </div>
      </section>
    </main>
  </div>
  );
}
