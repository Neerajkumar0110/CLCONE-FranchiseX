// Generated from the approved design (CLC Franchise & Referral, Phase 1 UI).
// Sample data only — no API calls.
import { useState } from "react";
import { Link } from "react-router-dom";

const ROWS0 = [{"state":"MP"},{"state":"RJ"},{"state":"UP"},{"state":"MP"}];
const ROWS1 = [{"state":"MP","div":"B2C"},{"state":"MP","div":"Training"},{"state":"RJ","div":"B2C"},{"state":"UP","div":"B2C"}];

export default function MainDashboard() {
  const [f, setF] = useState({"state":"","div":""});
  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value }));
  const keep0 = (r) => (!f.state || r.state === f.state);
  const keep1 = (r) => (!f.state || r.state === f.state) && (!f.div || r.div === f.div);
  return (
    <div className="cr-mn">
    <header className="cr-tb">
      <nav className="cr-bc" aria-label="Breadcrumb">Franchise &amp; Referral / <b>Franchise Dashboard</b></nav>
      <div className="cr-srch"><svg style={{ position: "absolute", left: "11px", top: "11px" }} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5b6b79" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg><label htmlFor="s1" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>Search</label><input id="s1" placeholder="Search candidate ID, name, franchisee…" /></div>
      <span className="cr-role"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path></svg>Super Admin · All India</span>
      <button type="button" className="cr-ib" aria-label="Notifications, new"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path></svg><span className="cr-dotn"></span></button>
      <span className="cr-av" aria-label="Neeraj">NK</span>
    </header>
    <main className="cr-pg">
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "14px" }}>
        <div><h1 className="cr-ttl">Franchise Dashboard</h1><p className="cr-sub">Referrals, admissions and fees across every state. Figures for 1 Jul – 10 Dec 2026.</p></div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}>
          <label htmlFor="st" style={{ fontSize: "12px", fontWeight: "600", color: "#5b6b79" }}>State</label><select id="st" className="cr-sel" value={f.state} onChange={set("state")}><option value="">All states</option><option value="MP">Madhya Pradesh</option><option value="RJ">Rajasthan</option><option value="UP">Uttar Pradesh</option><option value="BR">Bihar</option><option value="MH">Maharashtra</option></select>
          <label htmlFor="dv" style={{ fontSize: "12px", fontWeight: "600", color: "#5b6b79" }}>Division</label><select id="dv" className="cr-sel" value={f.div} onChange={set("div")}><option value="">B2C Internship + Training</option><option value="B2C">B2C Internship</option><option value="Training">Training</option></select>
          <button type="button" className="cr-btn"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"></path></svg>Export</button>
          <Link to="/account/referral-form" className="cr-btn cr-p"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8M19 8v6M22 11h-6"></path></svg>Refer a candidate</Link>
        </div>
      </div>

      <div className="cr-k">
        <div className="cr-kp"><span className="cr-kl">Total referrals</span><span className="cr-kv">1,284</span><span className="cr-kd">+7.3% vs Nov</span></div>
        <div className="cr-kp"><span className="cr-kl">Total candidates</span><span className="cr-kv">962</span><span className="cr-kd cr-n">75% of referrals</span></div>
        <div className="cr-kp"><span className="cr-kl">New referrals today</span><span className="cr-kv">37</span><span className="cr-kd">+9 vs yesterday</span></div>
        <div className="cr-kp"><span className="cr-kl">Total admissions</span><span className="cr-kv">418</span><span className="cr-kd cr-n">32.6% conversion</span></div>
        <div className="cr-kp"><span className="cr-kl">Pending verification</span><span className="cr-kv">64</span><span className="cr-kd cr-w">18 older than 3 days</span></div>
        <div className="cr-kp"><span className="cr-kl">Documents pending</span><span className="cr-kv">52</span><span className="cr-kd cr-r">PAN missing in 21</span></div>
        <div className="cr-kp"><span className="cr-kl">Total fees</span><span className="cr-kv">₹4.93 Cr</span><span className="cr-kd cr-n">418 admissions</span></div>
        <div className="cr-kp"><span className="cr-kl">Fees collected</span><span className="cr-kv">₹2.86 Cr</span><span className="cr-kd">58% of total</span></div>
        <div className="cr-kp"><span className="cr-kl">Outstanding fees</span><span className="cr-kv">₹2.07 Cr</span><span className="cr-kd cr-w">₹31 L due this month</span></div>
        <div className="cr-kp"><span className="cr-kl">Active franchisors</span><span className="cr-kv">18</span><span className="cr-kd cr-n">in 6 states</span></div>
        <div className="cr-kp"><span className="cr-kl">Active franchisees</span><span className="cr-kv">146</span><span className="cr-kd">+12 this month</span></div>
        <div className="cr-kp"><span className="cr-kl">Active collaborators</span><span className="cr-kv">212</span><span className="cr-kd cr-n">87 students</span></div>
      </div>

      <div className="cr-g3">
        <section className="cr-cd" aria-label="Monthly referrals chart">
          <div className="cr-ch"><h2>Monthly referrals</h2><span>Jul – Dec 2026</span></div>
          <div className="cr-bars">
            <div className="cr-bar"><span>142</span><i style={{ height: "51%" }} title="Jul: 142 referrals"></i></div>
            <div className="cr-bar"><span>168</span><i style={{ height: "60%" }} title="Aug: 168"></i></div>
            <div className="cr-bar"><span>201</span><i style={{ height: "72%" }} title="Sep: 201"></i></div>
            <div className="cr-bar"><span>236</span><i style={{ height: "85%" }} title="Oct: 236"></i></div>
            <div className="cr-bar"><span>259</span><i style={{ height: "93%" }} title="Nov: 259"></i></div>
            <div className="cr-bar"><span>278</span><i style={{ height: "100%", background: "#0b5f58" }} title="Dec: 278 (month to date)"></i></div>
          </div>
          <div className="cr-xl"><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div>
        </section>
        <section className="cr-cd" aria-label="District-wise admissions chart">
          <div className="cr-ch"><h2>District-wise performance</h2><span>Admissions</span></div>
          <div className="cr-hb"><span>Indore, MP</span><i style={{ width: "100%" }}></i><b>64</b></div>
          <div className="cr-hb"><span>Bhopal, MP</span><i style={{ width: "80%" }}></i><b>51</b></div>
          <div className="cr-hb"><span>Jaipur, RJ</span><i style={{ width: "73%" }}></i><b>47</b></div>
          <div className="cr-hb"><span>Lucknow, UP</span><i style={{ width: "61%" }}></i><b>39</b></div>
          <div className="cr-hb"><span>Patna, BR</span><i style={{ width: "52%" }}></i><b>33</b></div>
          <div className="cr-hb"><span>Pune, MH</span><i style={{ width: "48%" }}></i><b>31</b></div>
        </section>
        <section className="cr-cd" aria-label="Admission conversion funnel">
          <div className="cr-ch"><h2>Admission conversion</h2><span>All referrals</span></div>
          <div className="cr-hb"><span>Referred</span><i style={{ width: "100%", background: "#5fb3aa" }}></i><b>1,284</b></div>
          <div className="cr-hb"><span>Verified</span><i style={{ width: "66%", background: "#3f9a91" }}></i><b>842</b></div>
          <div className="cr-hb"><span>Approved</span><i style={{ width: "46%", background: "#1f857b" }}></i><b>596</b></div>
          <div className="cr-hb"><span>Admitted</span><i style={{ width: "33%", background: "#0f766e" }}></i><b>418</b></div>
          <div className="cr-hb"><span>Paid in full</span><i style={{ width: "11%", background: "#0b4f49" }}></i><b>136</b></div>
          <p style={{ margin: "10px 0 0", fontSize: "12px", color: "#5b6b79" }}>Biggest drop: Verified → Approved (documents).</p>
        </section>
      </div>

      <div className="cr-g2">
        <section className="cr-cd">
          <div className="cr-ch"><h2>Franchisor performance</h2><Link to="/account/franchisor" style={{ fontSize: "12.5px", fontWeight: "700" }}>All 18 →</Link></div>
          <div className="cr-tw">
            <table className="cr-tbl" style={{ minWidth: "600px" }}>
              <thead><tr><th scope="col" style={{ width: "30%" }}>Franchisor</th><th scope="col" style={{ width: "16%" }}>State</th><th scope="col" style={{ width: "12%" }} className="cr-num">Districts</th><th scope="col" style={{ width: "14%" }} className="cr-num">Referrals</th><th scope="col" style={{ width: "13%" }} className="cr-num">Admits</th><th scope="col" style={{ width: "15%" }} className="cr-num">Collected</th></tr></thead>
              <tbody>
                <tr hidden={!keep0(ROWS0[0])}><td><b>Malwa EduVentures</b></td><td>Madhya Pradesh</td><td className="cr-num">8</td><td className="cr-num">214</td><td className="cr-num">76</td><td className="cr-num">₹52.4 L</td></tr>
                <tr hidden={!keep0(ROWS0[1])}><td><b>Pink City Skills LLP</b></td><td>Rajasthan</td><td className="cr-num">11</td><td className="cr-num">176</td><td className="cr-num">58</td><td className="cr-num">₹41.0 L</td></tr>
                <tr hidden={!keep0(ROWS0[2])}><td><b>Awadh Learning Hub</b></td><td>Uttar Pradesh</td><td className="cr-num">9</td><td className="cr-num">158</td><td className="cr-num">49</td><td className="cr-num">₹33.8 L</td></tr>
                <tr hidden={!keep0(ROWS0[3])}><td><b>Narmada Career Point</b></td><td>Madhya Pradesh</td><td className="cr-num">6</td><td className="cr-num">131</td><td className="cr-num">44</td><td className="cr-num">₹29.6 L</td></tr>
                {!ROWS0.some(keep0) && <tr><td colSpan={6} style={{ padding: "22px 12px", textAlign: "center", color: "#5b6b79" }}>No records match these filters.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>
        <section className="cr-cd" aria-label="Fees collection chart">
          <div className="cr-ch"><h2>Fees collection</h2><span>Collected per month, ₹ lakh</span></div>
          <div className="cr-bars" style={{ height: "150px" }}>
            <div className="cr-bar"><span>28</span><i style={{ height: "41%" }}></i></div>
            <div className="cr-bar"><span>36</span><i style={{ height: "53%" }}></i></div>
            <div className="cr-bar"><span>44</span><i style={{ height: "65%" }}></i></div>
            <div className="cr-bar"><span>52</span><i style={{ height: "76%" }}></i></div>
            <div className="cr-bar"><span>58</span><i style={{ height: "85%" }}></i></div>
            <div className="cr-bar"><span>68</span><i style={{ height: "100%", background: "#0b5f58" }}></i></div>
          </div>
          <div className="cr-xl"><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "18px", marginTop: "14px", fontSize: "12.5px" }}><span><b style={{ color: "#0b7a55" }}>₹2.86 Cr</b> collected</span><span><b style={{ color: "#b54708" }}>₹2.07 Cr</b> outstanding</span><span><b>214</b> EMIs due in Dec</span></div>
        </section>
      </div>

      <section className="cr-cd">
        <div className="cr-ch"><h2>Latest referrals</h2><div style={{ display: "flex", gap: "8px", alignItems: "center" }}><button type="button" className="cr-btn" style={{ minHeight: "34px" }}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 3H2l8 9.46V19l4 2v-8.54z"></path></svg>Filters</button><Link to="/account/tracking" style={{ fontSize: "12.5px", fontWeight: "700" }}>Open tracking →</Link></div></div>
        <div className="cr-tw">
          <table className="cr-tbl">
            <thead><tr><th scope="col" style={{ width: "13%" }}>Candidate ID</th><th scope="col" style={{ width: "18%" }}>Candidate</th><th scope="col" style={{ width: "17%" }}>Referred by</th><th scope="col" style={{ width: "14%" }}>District</th><th scope="col" style={{ width: "20%" }}>Program</th><th scope="col" style={{ width: "18%" }}>Status</th></tr></thead>
            <tbody>
              <tr hidden={!keep1(ROWS1[0])}><td className="cr-mask">CLC-R-24517</td><td><Link to="/account/candidate"><b>Ananya Mishra</b></Link></td><td>Vijay Nagar Franchise<span style={{ display: "block", fontSize: "11.5px", color: "#5b6b79" }}>Franchisee</span></td><td>Indore, MP</td><td>Data Science &amp; AI · 12 mo</td><td><span className="cr-bdg cr-s-doc">Documents Pending</span></td></tr>
              <tr hidden={!keep1(ROWS1[1])}><td className="cr-mask">CLC-R-24516</td><td><b>Rohit Yadav</b></td><td>Priya Sharma<span style={{ display: "block", fontSize: "11.5px", color: "#5b6b79" }}>Student referrer</span></td><td>Bhopal, MP</td><td>Python with AI · 6 mo</td><td><span className="cr-bdg cr-s-new">New Referral</span></td></tr>
              <tr hidden={!keep1(ROWS1[2])}><td className="cr-mask">CLC-R-24512</td><td><b>Mehak Jain</b></td><td>Pink City Skills LLP<span style={{ display: "block", fontSize: "11.5px", color: "#5b6b79" }}>Franchisor</span></td><td>Jaipur, RJ</td><td>Generative AI &amp; LLMs · 12 mo</td><td><span className="cr-bdg cr-s-ok">Admitted</span></td></tr>
              <tr hidden={!keep1(ROWS1[3])}><td className="cr-mask">CLC-R-24509</td><td><b>Saurabh Tiwari</b></td><td>TechMentor Studio<span style={{ display: "block", fontSize: "11.5px", color: "#5b6b79" }}>Collaborator</span></td><td>Lucknow, UP</td><td>Data Analytics · 12 mo</td><td><span className="cr-bdg cr-s-rev">Verification Pending</span></td></tr>
              {!ROWS1.some(keep1) && <tr><td colSpan={6} style={{ padding: "22px 12px", textAlign: "center", color: "#5b6b79" }}>No records match these filters.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="cr-pgn"><span>Showing 1–4 of 1,284</span><div style={{ display: "flex", gap: "6px" }}><button type="button" className="cr-pgb" aria-label="Previous page">‹</button><button type="button" className="cr-pgb cr-on" aria-current="page">1</button><button type="button" className="cr-pgb">2</button><button type="button" className="cr-pgb">3</button><button type="button" className="cr-pgb" aria-label="Next page">›</button></div></div>
      </section>
    </main>
  </div>
  );
}
