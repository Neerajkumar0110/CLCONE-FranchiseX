// Generated from the approved design (CLC Franchise & Referral, Phase 1 UI).
// Sample data only — no API calls.
import { useState } from "react";
import { Link } from "react-router-dom";
import UserMenu from "../components/UserMenu";

const ROWS0 = [{"status":"Documents Pending","program":"Data Science & AI"},{"status":"Admitted","program":"Machine Learning"},{"status":"Admitted","program":"Generative AI & LLMs"},{"status":"Verification Pending","program":"Data Analytics"},{"status":"Admitted","program":"Python with AI"}];

export default function FranchiseeDashboard() {
  const [f, setF] = useState({"status":"","program":""});
  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value }));
  const keep0 = (r) => (!f.status || r.status === f.status) && (!f.program || r.program === f.program);
  return (
    <div className="cr-mn">
    <header className="cr-tb">
      <nav className="cr-bc" aria-label="Breadcrumb">Franchise &amp; Referral / <b>My Franchise</b></nav>
      <div className="cr-srch"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5b6b79" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg><label htmlFor="s4" className="cr-sr">Search</label><input id="s4" placeholder="Search my candidates…" /></div>
      <span className="cr-role cr-bl">Franchisee · Vijay Nagar, Indore</span>
      <button type="button" className="cr-ib" aria-label="Notifications, new"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path></svg><span className="cr-dotn"></span></button>
      <UserMenu initials="AJ" />
    </header>
    <main className="cr-pg">
      <div className="cr-hrow">
        <div><h1 className="cr-ttl">Vijay Nagar Franchise</h1><p className="cr-sub">Indore district · under Malwa EduVentures · owner Amit Joshi</p></div>
        <div className="cr-acts"><span className="cr-lock" style={{ padding: "8px 12px", borderRadius: "10px", background: "#fff", border: "1px solid #e2e8f0" }}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>Only your franchise's records are shown</span><Link to="/account/referral-form" className="cr-btn cr-p">Refer a candidate</Link></div>
      </div>

      <div className="cr-k">
        <div className="cr-kp"><span className="cr-kl">My referrals</span><span className="cr-kv">58</span><span className="cr-kd">+6 this month</span></div>
        <div className="cr-kp"><span className="cr-kl">My candidates</span><span className="cr-kv">44</span><span className="cr-kd cr-n">Documents done: 37</span></div>
        <div className="cr-kp"><span className="cr-kl">Admissions</span><span className="cr-kv">23</span><span className="cr-kd cr-n">39.7% conversion</span></div>
        <div className="cr-kp"><span className="cr-kl">Fees collected</span><span className="cr-kv">₹15.8 L</span><span className="cr-kd">of ₹27.1 L</span></div>
        <div className="cr-kp"><span className="cr-kl">Pending EMI</span><span className="cr-kv">₹1.92 L</span><span className="cr-kd cr-w">32 EMIs due in Dec</span></div>
        <div className="cr-kp"><span className="cr-kl">My revenue</span><span className="cr-kv">₹2.37 L</span><span className="cr-kd cr-n">Paid out: ₹1.80 L</span></div>
      </div>

      <div className="cr-g2">
        <section className="cr-cd" aria-label="My monthly referrals chart">
          <div className="cr-ch"><h2>My referrals per month</h2><span>December (to date) in dark</span></div>
          <div className="cr-bars">
            <div className="cr-bar"><span>6</span><i style={{ height: "50%" }} title="Jul: 6 referrals, 2 admissions"></i></div>
            <div className="cr-bar"><span>8</span><i style={{ height: "67%" }}></i></div>
            <div className="cr-bar"><span>9</span><i style={{ height: "75%" }}></i></div>
            <div className="cr-bar"><span>11</span><i style={{ height: "92%" }}></i></div>
            <div className="cr-bar"><span>12</span><i style={{ height: "100%" }}></i></div>
            <div className="cr-bar"><span>12</span><i style={{ height: "100%", background: "#0b5f58" }}></i></div>
          </div>
          <div className="cr-xl"><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div>
          <p style={{ margin: "12px 0 0", fontSize: "12px", color: "#5b6b79" }}>58 referrals since July · best month: Nov and Dec (12 each).</p>
        </section>
        <section className="cr-cd">
          <div className="cr-ch"><h2>EMIs due this week</h2><Link to="/account/fees" style={{ fontSize: "12.5px", fontWeight: "700" }}>All dues →</Link></div>
          <div className="cr-kv2"><span><b style={{ color: "#0f1e2b" }}>Ananya Mishra</b> · EMI 4 of 18</span><b>₹6,556 · 12 Dec</b></div>
          <div className="cr-kv2"><span><b style={{ color: "#0f1e2b" }}>Harsh Vardhan</b> · EMI 7 of 18</span><b>₹6,556 · 12 Dec</b></div>
          <div className="cr-kv2"><span><b style={{ color: "#0f1e2b" }}>Pooja Chouhan</b> · EMI 2 of 24</span><b>₹5,555 · 14 Dec</b></div>
          <div className="cr-kv2"><span><b style={{ color: "#b42318" }}>Nikhil Soni</b> · EMI 5 of 18 · 9 days late</span><b style={{ color: "#b42318" }}>₹6,556 · 1 Dec</b></div>
          <button type="button" className="cr-btn" style={{ marginTop: "12px" }}>Send reminders (4)</button>
        </section>
      </div>

      <section className="cr-cd">
        <div className="cr-ch"><h2>My candidates</h2><div className="cr-acts"><label htmlFor="fq" className="cr-sr">Status</label><select id="fq" className="cr-sel" value={f.status} onChange={set("status")}><option value="">All statuses</option><option value="Documents Pending">Documents Pending</option><option value="Verification Pending">Verification Pending</option><option value="Admitted">Admitted</option></select><label htmlFor="fp" className="cr-sr">Program</label><select id="fp" className="cr-sel" value={f.program} onChange={set("program")}><option value="">All programs</option><option value="Data Science & AI">Data Science &amp; AI</option><option value="Machine Learning">Machine Learning</option><option value="Generative AI & LLMs">Generative AI &amp; LLMs</option><option value="Data Analytics">Data Analytics</option><option value="Python with AI">Python with AI</option></select></div></div>
        <div className="cr-tw">
          <table className="cr-tbl">
            <thead><tr><th scope="col" style={{ width: "14%" }}>Candidate ID</th><th scope="col" style={{ width: "20%" }}>Candidate</th><th scope="col" style={{ width: "22%" }}>Program</th><th scope="col" style={{ width: "12%" }}>Division</th><th scope="col" style={{ width: "16%" }}>Status</th><th scope="col" style={{ width: "16%" }}>Payment</th></tr></thead>
            <tbody>
              <tr hidden={!keep0(ROWS0[0])}><td className="cr-mask">CLC-R-24517</td><td><Link to="/account/candidate"><b>Ananya Mishra</b></Link><span className="cr-sm2">Referred 2 Dec</span></td><td>Data Science &amp; AI · 12 mo</td><td>B2C Internship</td><td><span className="cr-bdg cr-s-doc">Documents Pending</span></td><td><span className="cr-bdg cr-s-rev">Payment Pending</span></td></tr>
              <tr hidden={!keep0(ROWS0[1])}><td className="cr-mask">CLC-R-24488</td><td><b>Harsh Vardhan</b><span className="cr-sm2">Referred 14 Jul</span></td><td>Machine Learning · 12 mo</td><td>Training</td><td><span className="cr-bdg cr-s-ok">Admitted</span></td><td><span className="cr-bdg cr-s-pro">EMI 7 / 18</span></td></tr>
              <tr hidden={!keep0(ROWS0[2])}><td className="cr-mask">CLC-R-24501</td><td><b>Pooja Chouhan</b><span className="cr-sm2">Referred 3 Oct</span></td><td>Generative AI &amp; LLMs · 12 mo</td><td>B2C Internship</td><td><span className="cr-bdg cr-s-ok">Admitted</span></td><td><span className="cr-bdg cr-s-pro">EMI 2 / 24</span></td></tr>
              <tr hidden={!keep0(ROWS0[3])}><td className="cr-mask">CLC-R-24513</td><td><b>Tanvi Agrawal</b><span className="cr-sm2">Referred 28 Nov</span></td><td>Data Analytics · 6 mo</td><td>Training</td><td><span className="cr-bdg cr-s-rev">Verification Pending</span></td><td><span className="cr-bdg cr-s-gr">Not started</span></td></tr>
              <tr hidden={!keep0(ROWS0[4])}><td className="cr-mask">CLC-R-24470</td><td><b>Kunal Verma</b><span className="cr-sm2">Referred 2 Jul</span></td><td>Python with AI · 6 mo</td><td>B2C Internship</td><td><span className="cr-bdg cr-s-ok">Admitted</span></td><td><span className="cr-bdg cr-s-ok">Payment Completed</span></td></tr>
              {!ROWS0.some(keep0) && <tr><td colSpan={6} style={{ padding: "22px 12px", textAlign: "center", color: "#5b6b79" }}>No records match these filters.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="cr-pgn"><span>Showing 1–5 of 44</span><div style={{ display: "flex", gap: "6px" }}><button type="button" className="cr-pgb" aria-label="Previous page">‹</button><button type="button" className="cr-pgb cr-on" aria-current="page">1</button><button type="button" className="cr-pgb">2</button><button type="button" className="cr-pgb">3</button><button type="button" className="cr-pgb" aria-label="Next page">›</button></div></div>
      </section>
    </main>
  </div>
  );
}
