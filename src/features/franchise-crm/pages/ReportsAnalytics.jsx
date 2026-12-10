// Generated from the approved design (CLC Franchise & Referral, Phase 1 UI).
// Sample data only — no API calls.
import { useState } from "react";
import { Link } from "react-router-dom";
import UserMenu from "../components/UserMenu";



export default function ReportsAnalytics() {
  const [f, setF] = useState({"period":"1 Jul – 10 Dec 2026","state":""});
  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value }));

  return (
    <div className="cr-mn">
    <header className="cr-tb">
      <nav className="cr-bc" aria-label="Breadcrumb">Franchise &amp; Referral / <b>Reports &amp; Analytics</b></nav>
      <div className="cr-srch"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5b6b79" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg><label htmlFor="s12" className="cr-sr">Search</label><input id="s12" placeholder="Search reports…" /></div>
      <span className="cr-role">Super Admin · All India</span>
      <UserMenu initials="NK" />
    </header>
    <main className="cr-pg">
      <div className="cr-hrow">
        <div><h1 className="cr-ttl">Reports &amp; Analytics</h1><p className="cr-sub">Numbers follow your role: a franchisee's report shows only their own franchise.</p></div>
        <div className="cr-acts">
          <label htmlFor="r1" className="cr-sr">Period</label><select id="r1" className="cr-sel" value={f.period} onChange={set("period")}><option value="1 Jul – 10 Dec 2026">1 Jul – 10 Dec 2026</option><option value="Last 30 days">Last 30 days</option><option value="Oct – Dec 2026 (quarter)">Oct – Dec 2026 (quarter)</option></select>
          <label htmlFor="r2" className="cr-sr">State</label><select id="r2" className="cr-sel" value={f.state} onChange={set("state")}><option value="">All states</option><option value="MP">Madhya Pradesh</option><option value="RJ">Rajasthan</option><option value="UP">Uttar Pradesh</option><option value="BR">Bihar</option><option value="MH">Maharashtra</option></select>
          <button type="button" className="cr-btn">Schedule email</button>
          <button type="button" className="cr-btn cr-p"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"></path></svg>Download report</button>
        </div>
      </div>

      <div className="cr-g2">
        <section className="cr-cd" aria-label="Referrals and admissions per month">
          <div className="cr-ch"><h2>Referrals vs admissions</h2><span style={{ display: "flex", gap: "14px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}><i style={{ width: "10px", height: "10px", borderRadius: "2px", background: "#9fd3cc" }}></i>Referrals</span><span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}><i style={{ width: "10px", height: "10px", borderRadius: "2px", background: "#0b4f49" }}></i>Admissions</span></span></div>
          <div className="cr-bars" style={{ gap: "18px" }}>
            <div className="cr-bar" style={{ flexDirection: "row", alignItems: "flex-end", gap: "3px" }}><i style={{ width: "45%", height: "51%", background: "#9fd3cc" }} title="Jul: 142 referrals"></i><i style={{ width: "45%", height: "17%", background: "#0b4f49" }} title="Jul: 46 admissions"></i></div>
            <div className="cr-bar" style={{ flexDirection: "row", alignItems: "flex-end", gap: "3px" }}><i style={{ width: "45%", height: "60%", background: "#9fd3cc" }} title="Aug: 168"></i><i style={{ width: "45%", height: "20%", background: "#0b4f49" }} title="Aug: 55"></i></div>
            <div className="cr-bar" style={{ flexDirection: "row", alignItems: "flex-end", gap: "3px" }}><i style={{ width: "45%", height: "72%", background: "#9fd3cc" }} title="Sep: 201"></i><i style={{ width: "45%", height: "24%", background: "#0b4f49" }} title="Sep: 66"></i></div>
            <div className="cr-bar" style={{ flexDirection: "row", alignItems: "flex-end", gap: "3px" }}><i style={{ width: "45%", height: "85%", background: "#9fd3cc" }} title="Oct: 236"></i><i style={{ width: "45%", height: "28%", background: "#0b4f49" }} title="Oct: 78"></i></div>
            <div className="cr-bar" style={{ flexDirection: "row", alignItems: "flex-end", gap: "3px" }}><i style={{ width: "45%", height: "93%", background: "#9fd3cc" }} title="Nov: 259"></i><i style={{ width: "45%", height: "29%", background: "#0b4f49" }} title="Nov: 82"></i></div>
            <div className="cr-bar" style={{ flexDirection: "row", alignItems: "flex-end", gap: "3px" }}><i style={{ width: "45%", height: "100%", background: "#9fd3cc" }} title="Dec: 278"></i><i style={{ width: "45%", height: "33%", background: "#0b4f49" }} title="Dec: 91"></i></div>
          </div>
          <div className="cr-xl" style={{ gap: "18px" }}><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div>
          <p style={{ margin: "10px 0 0", fontSize: "12px", color: "#5b6b79" }}>Dec: 278 referrals, 91 admissions (32.7%). Hover a bar for its value.</p>
        </section>
        <section className="cr-cd" aria-label="Referrals by source">
          <div className="cr-ch"><h2>Where referrals come from</h2><span>1,284 referrals</span></div>
          <div style={{ display: "flex", height: "26px", borderRadius: "6px", overflow: "hidden", gap: "2px" }}>
            <span style={{ width: "54%", background: "#0b4f49" }} title="Franchisee 693"></span><span style={{ width: "18%", background: "#1f857b" }} title="Franchisor 231"></span><span style={{ width: "17%", background: "#5fb3aa" }} title="Collaborator 218"></span><span style={{ width: "11%", background: "#a8dad3" }} title="Student 142"></span>
          </div>
          <div className="cr-g2" style={{ gap: "10px 18px", marginTop: "14px", fontSize: "13px" }}>
            <span style={{ display: "flex", justifyContent: "space-between" }}><span style={{ display: "inline-flex", gap: "8px", alignItems: "center" }}><i style={{ width: "10px", height: "10px", borderRadius: "2px", background: "#0b4f49" }}></i>Franchisees</span><b>693 · 54%</b></span>
            <span style={{ display: "flex", justifyContent: "space-between" }}><span style={{ display: "inline-flex", gap: "8px", alignItems: "center" }}><i style={{ width: "10px", height: "10px", borderRadius: "2px", background: "#1f857b" }}></i>Franchisors</span><b>231 · 18%</b></span>
            <span style={{ display: "flex", justifyContent: "space-between" }}><span style={{ display: "inline-flex", gap: "8px", alignItems: "center" }}><i style={{ width: "10px", height: "10px", borderRadius: "2px", background: "#5fb3aa" }}></i>Collaborators</span><b>218 · 17%</b></span>
            <span style={{ display: "flex", justifyContent: "space-between" }}><span style={{ display: "inline-flex", gap: "8px", alignItems: "center" }}><i style={{ width: "10px", height: "10px", borderRadius: "2px", background: "#a8dad3", border: "1px solid #5fb3aa" }}></i>Students</span><b>142 · 11%</b></span>
          </div>
          <div className="cr-kv2" style={{ marginTop: "12px" }}><span>B2C Internship</span><b>842 referrals · 291 admitted</b></div>
          <div className="cr-kv2"><span>Training</span><b>442 referrals · 127 admitted</b></div>
        </section>
      </div>

      <div className="cr-g2">
        <section className="cr-cd" aria-label="Franchisor performance">
          <div className="cr-ch"><h2>Franchisor performance</h2><span>Admissions</span></div>
          <div className="cr-hb" style={{ gridTemplateColumns: "170px minmax(0,1fr) 52px" }}><span>Malwa EduVentures</span><i style={{ width: "100%" }}></i><b>76</b></div>
          <div className="cr-hb" style={{ gridTemplateColumns: "170px minmax(0,1fr) 52px" }}><span>Pink City Skills LLP</span><i style={{ width: "76%" }}></i><b>58</b></div>
          <div className="cr-hb" style={{ gridTemplateColumns: "170px minmax(0,1fr) 52px" }}><span>Awadh Learning Hub</span><i style={{ width: "64%" }}></i><b>49</b></div>
          <div className="cr-hb" style={{ gridTemplateColumns: "170px minmax(0,1fr) 52px" }}><span>Narmada Career Point</span><i style={{ width: "58%" }}></i><b>44</b></div>
          <div className="cr-hb" style={{ gridTemplateColumns: "170px minmax(0,1fr) 52px" }}><span>Bhoj Skills Pvt Ltd</span><i style={{ width: "47%" }}></i><b>36</b></div>
          <div className="cr-hb" style={{ gridTemplateColumns: "170px minmax(0,1fr) 52px" }}><span>Patliputra EduNet</span><i style={{ width: "43%" }}></i><b>33</b></div>
        </section>
        <section className="cr-cd" aria-label="Franchisee performance">
          <div className="cr-ch"><h2>Top franchisees</h2><span>Admissions · conversion</span></div>
          <div className="cr-hb" style={{ gridTemplateColumns: "170px minmax(0,1fr) 92px" }}><span>Vijay Nagar, Indore</span><i style={{ width: "100%" }}></i><b>23 · 40%</b></div>
          <div className="cr-hb" style={{ gridTemplateColumns: "170px minmax(0,1fr) 92px" }}><span>Malviya Nagar, Jaipur</span><i style={{ width: "87%" }}></i><b>20 · 36%</b></div>
          <div className="cr-hb" style={{ gridTemplateColumns: "170px minmax(0,1fr) 92px" }}><span>Gomti Nagar, Lucknow</span><i style={{ width: "74%" }}></i><b>17 · 31%</b></div>
          <div className="cr-hb" style={{ gridTemplateColumns: "170px minmax(0,1fr) 92px" }}><span>Freeganj, Ujjain</span><i style={{ width: "65%" }}></i><b>15 · 37%</b></div>
          <div className="cr-hb" style={{ gridTemplateColumns: "170px minmax(0,1fr) 92px" }}><span>MP Nagar, Bhopal</span><i style={{ width: "61%" }}></i><b>14 · 33%</b></div>
          <div className="cr-hb" style={{ gridTemplateColumns: "170px minmax(0,1fr) 92px" }}><span>Boring Road, Patna</span><i style={{ width: "52%" }}></i><b>12 · 29%</b></div>
        </section>
      </div>

      <div className="cr-g3">
        <section className="cr-cd">
          <div className="cr-ch"><h2>Saved reports</h2></div>
          <div className="cr-kv2"><span>Monthly admissions by district</span><button type="button" className="cr-btn cr-sm">Excel</button></div>
          <div className="cr-kv2"><span>Outstanding fees &amp; EMI ageing</span><button type="button" className="cr-btn cr-sm">Excel</button></div>
          <div className="cr-kv2"><span>Referral payouts (collaborators, students)</span><button type="button" className="cr-btn cr-sm">PDF</button></div>
          <div className="cr-kv2"><span>Documents pending &gt; 3 days</span><button type="button" className="cr-btn cr-sm">Excel</button></div>
        </section>
        <section className="cr-cd" aria-busy="true" aria-label="District conversion, loading">
          <div className="cr-ch"><h2>District conversion</h2><span>Loading…</span></div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <span style={{ display: "block", height: "14px", width: "80%", borderRadius: "6px", background: "#eef2f6" }}></span>
            <span style={{ display: "block", height: "14px", width: "64%", borderRadius: "6px", background: "#eef2f6" }}></span>
            <span style={{ display: "block", height: "14px", width: "72%", borderRadius: "6px", background: "#eef2f6" }}></span>
            <span style={{ display: "block", height: "14px", width: "48%", borderRadius: "6px", background: "#eef2f6" }}></span>
            <span style={{ display: "block", height: "14px", width: "58%", borderRadius: "6px", background: "#eef2f6" }}></span>
          </div>
        </section>
        <section className="cr-cd" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", gap: "8px" }}>
          <span style={{ width: "48px", height: "48px", borderRadius: "14px", background: "#e6f4f2", color: "#0f766e", display: "grid", placeItems: "center" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0ZM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6"></path></svg></span>
          <b style={{ fontSize: "14px" }}>No referrals from Jhabua yet</b>
          <span style={{ fontSize: "12.5px", color: "#5b6b79", maxWidth: "260px" }}>Jhabua has no franchisee. Map one in District &amp; State and referrals will show here.</span>
          <Link to="/account/districts" className="cr-btn cr-sm">Open allocation</Link>
        </section>
      </div>
    </main>
  </div>
  );
}
