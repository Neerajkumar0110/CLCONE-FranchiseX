// Generated from the approved design (CLC Franchise & Referral, Phase 1 UI).
// Sample data only — no API calls.
import { Link } from "react-router-dom";
import UserMenu from "../components/UserMenu";

export default function StudentReferral() {
  return (
    <div className="cr-mn">
    <header className="cr-tb">
      <nav className="cr-bc" aria-label="Breadcrumb">Franchise &amp; Referral / <b>My Referrals</b></nav>
      <div className="cr-srch"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5b6b79" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg><label htmlFor="s6" className="cr-sr">Search</label><input id="s6" placeholder="Search my referrals…" /></div>
      <span className="cr-role">Student referrer · Priya Sharma</span>
      <button type="button" className="cr-ib" aria-label="Notifications, new"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path></svg><span className="cr-dotn"></span></button>
      <UserMenu initials="PS" />
    </header>
    <main className="cr-pg">
      <section style={{ display: "flex", flexWrap: "wrap", gap: "20px", alignItems: "center", justifyContent: "space-between", padding: "24px", borderRadius: "16px", background: "#0b2230", color: "#ffffff" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "6px", maxWidth: "620px" }}>
          <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".14em", color: "#5eead4" }}>INTERNX-AI ELITE · BHOPAL</span>
          <h1 className="cr-ttl" style={{ color: "#ffffff" }}>Know someone who wants to learn AI?</h1>
          <p style={{ margin: "0", fontSize: "14px", color: "#cbd5e1", lineHeight: "1.55" }}>Refer a friend to CLC's internship or training. You earn ₹3,000 when they take admission and pay their first fee.</p>
        </div>
        <Link to="/account/referral-form" className="cr-btn cr-p" style={{ minHeight: "48px", padding: "0 20px", fontSize: "15px", background: "#14b8a6", borderColor: "#14b8a6", color: "#04201d" }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8M19 8v6M22 11h-6"></path></svg>Refer a Student</Link>
      </section>

      <div className="cr-k4">
        <div className="cr-kp"><span className="cr-kl">Students referred</span><span className="cr-kv">7</span><span className="cr-kd">+2 this month</span></div>
        <div className="cr-kp"><span className="cr-kl">Admitted</span><span className="cr-kv">3</span><span className="cr-kd cr-n">2 in progress</span></div>
        <div className="cr-kp"><span className="cr-kl">Incentives earned</span><span className="cr-kv">₹9,000</span><span className="cr-kd cr-n">₹6,000 paid</span></div>
        <div className="cr-kp"><span className="cr-kl">Waiting</span><span className="cr-kv">₹3,000</span><span className="cr-kd cr-w">After Rohit's first fee</span></div>
      </div>

      <div className="cr-gx">
        <section className="cr-cd">
          <div className="cr-ch"><h2>My referrals</h2><span>Status of every friend you referred</span></div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ padding: "14px", borderRadius: "12px", border: "1px solid #e2e8f0", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px" }}><span><b>Rohit Yadav</b><span className="cr-sm2">CLC-R-24516 · Python with AI · 6 months · referred 9 Dec</span></span><span className="cr-bdg cr-s-new">New Referral</span></div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "6px", fontSize: "11.5px", color: "#5b6b79", textAlign: "center" }}>
                <span><i style={{ display: "block", height: "6px", borderRadius: "3px", background: "#0f766e", marginBottom: "6px" }}></i><b style={{ color: "#0f1e2b" }}>Referred</b></span>
                <span><i style={{ display: "block", height: "6px", borderRadius: "3px", background: "#e2e8f0", marginBottom: "6px" }}></i>Documents</span>
                <span><i style={{ display: "block", height: "6px", borderRadius: "3px", background: "#e2e8f0", marginBottom: "6px" }}></i>Verified</span>
                <span><i style={{ display: "block", height: "6px", borderRadius: "3px", background: "#e2e8f0", marginBottom: "6px" }}></i>Admitted</span>
                <span><i style={{ display: "block", height: "6px", borderRadius: "3px", background: "#e2e8f0", marginBottom: "6px" }}></i>First fee paid</span>
              </div>
            </div>
            <div style={{ padding: "14px", borderRadius: "12px", border: "1px solid #e2e8f0", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px" }}><span><b>Sakshi Dubey</b><span className="cr-sm2">CLC-R-24493 · Generative AI &amp; LLMs · 12 months · referred 20 Nov</span></span><span className="cr-bdg cr-s-pro">Admission in Progress</span></div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "6px", fontSize: "11.5px", color: "#5b6b79", textAlign: "center" }}>
                <span><i style={{ display: "block", height: "6px", borderRadius: "3px", background: "#0f766e", marginBottom: "6px" }}></i>Referred</span>
                <span><i style={{ display: "block", height: "6px", borderRadius: "3px", background: "#0f766e", marginBottom: "6px" }}></i>Documents</span>
                <span><i style={{ display: "block", height: "6px", borderRadius: "3px", background: "#0f766e", marginBottom: "6px" }}></i>Verified</span>
                <span><i style={{ display: "block", height: "6px", borderRadius: "3px", background: "#5fb3aa", marginBottom: "6px" }}></i><b style={{ color: "#0f1e2b" }}>Admitted</b></span>
                <span><i style={{ display: "block", height: "6px", borderRadius: "3px", background: "#e2e8f0", marginBottom: "6px" }}></i>First fee paid</span>
              </div>
            </div>
            <div className="cr-tw">
              <table className="cr-tbl" style={{ minWidth: "560px" }}>
                <thead><tr><th scope="col" style={{ width: "30%" }}>Friend</th><th scope="col" style={{ width: "30%" }}>Program</th><th scope="col" style={{ width: "20%" }}>Admission</th><th scope="col" style={{ width: "20%" }} className="cr-num">Incentive</th></tr></thead>
                <tbody>
                  <tr><td><b>Aman Rajput</b><span className="cr-sm2">Referred 12 Oct</span></td><td>Data Science &amp; AI · 12 mo</td><td><span className="cr-bdg cr-s-ok">Admitted</span></td><td className="cr-num"><b>₹3,000</b><span className="cr-sm2">Paid 2 Nov</span></td></tr>
                  <tr><td><b>Neha Kushwaha</b><span className="cr-sm2">Referred 30 Sep</span></td><td>Data Analytics · 6 mo</td><td><span className="cr-bdg cr-s-ok">Admitted</span></td><td className="cr-num"><b>₹3,000</b><span className="cr-sm2">Paid 15 Oct</span></td></tr>
                  <tr><td><b>Yash Malviya</b><span className="cr-sm2">Referred 9 Nov</span></td><td>Machine Learning · 12 mo</td><td><span className="cr-bdg cr-s-ok">Admitted</span></td><td className="cr-num"><b>₹3,000</b><span className="cr-sm2">Due 5 Jan</span></td></tr>
                  <tr><td><b>Ishaan Gour</b><span className="cr-sm2">Referred 1 Sep</span></td><td>Python with AI · 6 mo</td><td><span className="cr-bdg cr-s-gr">Not joined</span></td><td className="cr-num" style={{ color: "#5b6b79" }}>—</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        <section className="cr-cd">
          <div className="cr-ch"><h2>Notifications</h2><button type="button" className="cr-btn cr-sm">Mark all read</button></div>
          <div className="cr-kv2" style={{ flexDirection: "column", gap: "2px" }}><b style={{ color: "#0f1e2b", fontSize: "13.5px" }}>Sakshi's documents are verified</b><span>Admission team will call her today · 10 Dec</span></div>
          <div className="cr-kv2" style={{ flexDirection: "column", gap: "2px" }}><b style={{ color: "#0f1e2b", fontSize: "13.5px" }}>Rohit's referral received</b><span>Ask him to upload Aadhaar and PAN · 9 Dec</span></div>
          <div className="cr-kv2" style={{ flexDirection: "column", gap: "2px" }}><b style={{ color: "#0f1e2b", fontSize: "13.5px" }}>₹3,000 incentive for Yash approved</b><span>Pays on 5 Jan to bank ****1190 · 2 Dec</span></div>
          <div className="cr-kv2" style={{ flexDirection: "column", gap: "2px" }}><b style={{ color: "#0f1e2b", fontSize: "13.5px" }}>Ishaan's referral closed</b><span>He chose not to join · 20 Sep</span></div>
        </section>
      </div>
    </main>
  </div>
  );
}
