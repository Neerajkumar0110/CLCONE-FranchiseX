// Generated from the approved design (CLC Franchise & Referral, Phase 1 UI).
// Sample data only — no API calls.
import { useState } from "react";
import { Link } from "react-router-dom";
import UserMenu from "../components/UserMenu";

const ROWS0 = [{"who":"Malwa EduVentures"},{"who":"Narmada Career Point"},{"who":"Bhoj Skills Pvt Ltd"},{"who":"Gwalior Tech Edu"},{"who":"other"},{"who":"Unassigned"}];

export default function FranchisorDashboard() {
  const [f, setF] = useState({"who":""});
  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value }));
  const keep0 = (r) => (!f.who || r.who === f.who);
  return (
    <div className="cr-mn">
    <header className="cr-tb">
      <nav className="cr-bc" aria-label="Breadcrumb">Franchise &amp; Referral / Franchisor Management / <b>Madhya Pradesh</b></nav>
      <div className="cr-srch"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5b6b79" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg><label htmlFor="s2" className="cr-sr">Search</label><input id="s2" placeholder="Search district, franchisee, candidate…" /></div>
      <span className="cr-role cr-or">Franchisor · Malwa EduVentures · MP</span>
      <button type="button" className="cr-ib" aria-label="Notifications, new"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path></svg><span className="cr-dotn"></span></button>
      <UserMenu initials="RS" />
    </header>
    <main className="cr-pg">
      <div className="cr-hrow">
        <div><h1 className="cr-ttl">Madhya Pradesh — state overview</h1><p className="cr-sub">You manage 8 of 55 districts. The state has 10 franchisors, so you see the state totals and your own detail.</p></div>
        <div className="cr-acts"><Link to="/account/districts" className="cr-btn">District allocation</Link><Link to="/account/referral-form" className="cr-btn cr-p">Refer a candidate</Link></div>
      </div>

      <div style={{ display: "flex", gap: "12px", alignItems: "flex-start", padding: "12px 14px", borderRadius: "12px", background: "#e8eefd", border: "1px solid #b9c8f6", fontSize: "13px", color: "#1e3a8a" }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flex: "0 0 auto", marginTop: "1px" }}><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4M12 8h.01"></path></svg>
        <span><b>How visibility works:</b> a franchisor who is alone in a state sees every district of that state. Where a state has several franchisors, each sees state totals and the allocation map, but franchisee and money detail only for their own districts.</span>
      </div>

      <div className="cr-k">
        <div className="cr-kp"><span className="cr-kl">Districts in state</span><span className="cr-kv">55</span><span className="cr-kd cr-n">41 assigned · 14 open</span></div>
        <div className="cr-kp"><span className="cr-kl">Franchisors in state</span><span className="cr-kv">10</span><span className="cr-kd cr-n">You: 8 districts</span></div>
        <div className="cr-kp"><span className="cr-kl">Your franchisees</span><span className="cr-kv">22</span><span className="cr-kd">+3 this month</span></div>
        <div className="cr-kp"><span className="cr-kl">Students referred (you)</span><span className="cr-kv">214</span><span className="cr-kd cr-n">State: 612</span></div>
        <div className="cr-kp"><span className="cr-kl">Admissions (you)</span><span className="cr-kv">76</span><span className="cr-kd cr-n">State: 203</span></div>
        <div className="cr-kp"><span className="cr-kl">Your revenue</span><span className="cr-kv">₹52.4 L</span><span className="cr-kd cr-w">₹38.1 L pending</span></div>
      </div>

      <section className="cr-cd">
        <div className="cr-ch"><h2>Who manages which district</h2><div className="cr-acts"><label htmlFor="fx" className="cr-sr">Filter franchisor</label><select id="fx" className="cr-sel" value={f.who} onChange={set("who")}><option value="">All franchisors</option><option value="Malwa EduVentures">Malwa EduVentures</option><option value="Narmada Career Point">Narmada Career Point</option><option value="Bhoj Skills Pvt Ltd">Bhoj Skills Pvt Ltd</option><option value="Gwalior Tech Edu">Gwalior Tech Edu</option><option value="Unassigned">Unassigned</option></select><Link to="/account/districts" style={{ fontSize: "12.5px", fontWeight: "700" }}>Open allocation →</Link></div></div>
        <div className="cr-tw">
          <table className="cr-tbl">
            <thead><tr><th scope="col" style={{ width: "22%" }}>Franchisor</th><th scope="col" style={{ width: "34%" }}>Districts</th><th scope="col" style={{ width: "11%" }} className="cr-num">Franchisees</th><th scope="col" style={{ width: "11%" }} className="cr-num">Referred</th><th scope="col" style={{ width: "10%" }} className="cr-num">Admitted</th><th scope="col" style={{ width: "12%" }} className="cr-num">Revenue</th></tr></thead>
            <tbody>
              <tr hidden={!keep0(ROWS0[0])}><td style={{ background: "#f3fbf8" }}><b>Malwa EduVentures</b><span className="cr-sm2">You</span></td><td style={{ background: "#f3fbf8" }}>Indore, Ujjain, Dewas, Dhar, Ratlam, Shajapur, Agar Malwa, Jhabua</td><td className="cr-num" style={{ background: "#f3fbf8" }}>22</td><td className="cr-num" style={{ background: "#f3fbf8" }}>214</td><td className="cr-num" style={{ background: "#f3fbf8" }}>76</td><td className="cr-num" style={{ background: "#f3fbf8" }}><b>₹52.4 L</b></td></tr>
              <tr hidden={!keep0(ROWS0[1])}><td><b>Narmada Career Point</b></td><td>Jabalpur, Katni, Narsinghpur, Mandla, Seoni, Dindori</td><td className="cr-num">14</td><td className="cr-num">131</td><td className="cr-num">44</td><td className="cr-num"><span className="cr-lock"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>Hidden</span></td></tr>
              <tr hidden={!keep0(ROWS0[2])}><td><b>Bhoj Skills Pvt Ltd</b></td><td>Bhopal, Sehore, Raisen, Vidisha, Rajgarh</td><td className="cr-num">12</td><td className="cr-num">104</td><td className="cr-num">36</td><td className="cr-num"><span className="cr-lock"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>Hidden</span></td></tr>
              <tr hidden={!keep0(ROWS0[3])}><td><b>Gwalior Tech Edu</b></td><td>Gwalior, Morena, Bhind, Datia, Shivpuri</td><td className="cr-num">9</td><td className="cr-num">72</td><td className="cr-num">21</td><td className="cr-num"><span className="cr-lock"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>Hidden</span></td></tr>
              <tr hidden={!keep0(ROWS0[4])}><td><b>6 more franchisors</b><span className="cr-sm2">Sagar, Rewa, Satna, Chhindwara …</span></td><td>17 districts</td><td className="cr-num">31</td><td className="cr-num">91</td><td className="cr-num">26</td><td className="cr-num"><span className="cr-lock">Hidden</span></td></tr>
              <tr hidden={!keep0(ROWS0[5])}><td><b style={{ color: "#b54708" }}>Unassigned</b></td><td>Alirajpur, Barwani, Burhanpur, Khandwa, Khargone, Neemuch, Mandsaur + 7 more</td><td className="cr-num">—</td><td className="cr-num">—</td><td className="cr-num">—</td><td className="cr-num">—</td></tr>
              {!ROWS0.some(keep0) && <tr><td colSpan={6} style={{ padding: "22px 12px", textAlign: "center", color: "#5b6b79" }}>No records match these filters.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      <div className="cr-gx">
        <section className="cr-cd">
          <div className="cr-ch"><h2>Your franchisees</h2><Link to="/account/franchisee" style={{ fontSize: "12.5px", fontWeight: "700" }}>All 22 →</Link></div>
          <div className="cr-tw">
            <table className="cr-tbl" style={{ minWidth: "620px" }}>
              <thead><tr><th scope="col" style={{ width: "30%" }}>Franchisee</th><th scope="col" style={{ width: "16%" }}>District</th><th scope="col" style={{ width: "13%" }} className="cr-num">Referred</th><th scope="col" style={{ width: "13%" }} className="cr-num">Admitted</th><th scope="col" style={{ width: "14%" }} className="cr-num">Collected</th><th scope="col" style={{ width: "14%" }}>Status</th></tr></thead>
              <tbody>
                <tr><td><b>Vijay Nagar Franchise</b><span className="cr-sm2">Amit Joshi</span></td><td>Indore</td><td className="cr-num">58</td><td className="cr-num">23</td><td className="cr-num">₹15.8 L</td><td><span className="cr-bdg cr-s-ok">Active</span></td></tr>
                <tr><td><b>Freeganj Learning Centre</b><span className="cr-sm2">Kavita Rathore</span></td><td>Ujjain</td><td className="cr-num">41</td><td className="cr-num">15</td><td className="cr-num">₹10.2 L</td><td><span className="cr-bdg cr-s-ok">Active</span></td></tr>
                <tr><td><b>Dewas Skill Point</b><span className="cr-sm2">Manoj Patel</span></td><td>Dewas</td><td className="cr-num">27</td><td className="cr-num">9</td><td className="cr-num">₹6.1 L</td><td><span className="cr-bdg cr-s-ok">Active</span></td></tr>
                <tr><td><b>Ratlam Career Desk</b><span className="cr-sm2">Faizan Khan</span></td><td>Ratlam</td><td className="cr-num">6</td><td className="cr-num">1</td><td className="cr-num">₹0.6 L</td><td><span className="cr-bdg cr-s-rev">Onboarding</span></td></tr>
              </tbody>
            </table>
          </div>
        </section>
        <section className="cr-cd" aria-label="Admissions by your districts">
          <div className="cr-ch"><h2>Your districts</h2><span>Admissions</span></div>
          <div className="cr-hb"><span>Indore</span><i style={{ width: "100%" }}></i><b>31</b></div>
          <div className="cr-hb"><span>Ujjain</span><i style={{ width: "61%" }}></i><b>19</b></div>
          <div className="cr-hb"><span>Dewas</span><i style={{ width: "35%" }}></i><b>11</b></div>
          <div className="cr-hb"><span>Dhar</span><i style={{ width: "23%" }}></i><b>7</b></div>
          <div className="cr-hb"><span>Ratlam</span><i style={{ width: "13%" }}></i><b>4</b></div>
          <div className="cr-hb"><span>Shajapur</span><i style={{ width: "10%" }}></i><b>3</b></div>
          <div className="cr-hb"><span>Agar Malwa</span><i style={{ width: "3%" }}></i><b>1</b></div>
          <div className="cr-hb"><span>Jhabua</span><i style={{ width: "0%" }}></i><b>0</b></div>
          <p style={{ margin: "10px 0 0", fontSize: "12px", color: "#5b6b79" }}>Jhabua has no franchisee yet. Add one to start referrals there.</p>
        </section>
      </div>
    </main>
  </div>
  );
}
