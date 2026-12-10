// Generated from the approved design (CLC Franchise & Referral, Phase 1 UI).
// Sample data only — no API calls.
import { useState } from "react";
import { Link } from "react-router-dom";
import UserMenu from "../components/UserMenu";

const ROWS0 = [{"type":"Franchisee","state":"MP","district":"Indore","div":"B2C","age":8,"stage":"Documents Pending","pay":"Payment Pending"},{"type":"Student","state":"MP","district":"Bhopal","div":"Training","age":1,"stage":"New Referral","pay":""},{"type":"Franchisor","state":"RJ","district":"Jaipur","div":"B2C","age":12,"stage":"Admitted","pay":"Payment Pending"},{"type":"Collaborator","state":"UP","district":"Lucknow","div":"B2C","age":5,"stage":"Verification Pending","pay":""},{"type":"Franchisee","state":"MP","district":"Indore","div":"B2C","age":68,"stage":"Admitted","pay":"Payment Pending"},{"type":"Student","state":"MP","district":"Bhopal","div":"B2C","age":20,"stage":"Admission in Progress","pay":"Payment Pending"}];
const CHIP_ON = { background: "#0f766e", borderColor: "#0f766e", color: "#fff" };

export default function ReferralTracking() {
  const [f, setF] = useState({"type":"","state":"","district":"","div":"","since":"","chip":""});
  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value }));
  const keep0 = (r) => (!f.type || r.type === f.type) && (!f.state || r.state === f.state) && (!f.district || r.district === f.district) && (!f.div || r.div === f.div) && (!f.since || r.age <= Number(f.since)) && (!f.chip || r.stage === f.chip || r.pay === f.chip);
  return (
    <div className="cr-mn">
    <header className="cr-tb">
      <nav className="cr-bc" aria-label="Breadcrumb">Franchise &amp; Referral / <b>Referral Tracking</b></nav>
      <div className="cr-srch"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5b6b79" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg><label htmlFor="s11" className="cr-sr">Search</label><input id="s11" placeholder="Candidate ID, name or referrer…" /></div>
      <span className="cr-role">Super Admin · All India</span>
      <UserMenu initials="NK" />
    </header>
    <main className="cr-pg">
      <div className="cr-hrow">
        <div><h1 className="cr-ttl">Referral Tracking</h1><p className="cr-sub">Every submitted candidate, who referred them and where they are now.</p></div>
        <div className="cr-acts"><button type="button" className="cr-btn"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 3H2l8 9.46V19l4 2v-8.54z"></path></svg>More filters</button><button type="button" className="cr-btn">Export CSV</button></div>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }} aria-label="Filter by status">
        <button type="button" className="cr-btn cr-sm" aria-pressed={f.chip === ""} onClick={() => setF((x) => ({ ...x, chip: "" }))} style={f.chip === "" ? CHIP_ON : undefined}>All · 1,284</button>
        <button type="button" className="cr-btn cr-sm" aria-pressed={f.chip === "New Referral"} onClick={() => setF((x) => ({ ...x, chip: "New Referral" }))} style={f.chip === "New Referral" ? CHIP_ON : undefined}>New Referral · 112</button>
        <button type="button" className="cr-btn cr-sm" aria-pressed={f.chip === "Under Review"} onClick={() => setF((x) => ({ ...x, chip: "Under Review" }))} style={f.chip === "Under Review" ? CHIP_ON : undefined}>Under Review · 96</button>
        <button type="button" className="cr-btn cr-sm" aria-pressed={f.chip === "Documents Pending"} onClick={() => setF((x) => ({ ...x, chip: "Documents Pending" }))} style={f.chip === "Documents Pending" ? CHIP_ON : undefined}>Documents Pending · 52</button>
        <button type="button" className="cr-btn cr-sm" aria-pressed={f.chip === "Verification Pending"} onClick={() => setF((x) => ({ ...x, chip: "Verification Pending" }))} style={f.chip === "Verification Pending" ? CHIP_ON : undefined}>Verification Pending · 64</button>
        <button type="button" className="cr-btn cr-sm" aria-pressed={f.chip === "Approved"} onClick={() => setF((x) => ({ ...x, chip: "Approved" }))} style={f.chip === "Approved" ? CHIP_ON : undefined}>Approved · 178</button>
        <button type="button" className="cr-btn cr-sm" aria-pressed={f.chip === "Admission in Progress"} onClick={() => setF((x) => ({ ...x, chip: "Admission in Progress" }))} style={f.chip === "Admission in Progress" ? CHIP_ON : undefined}>Admission in Progress · 61</button>
        <button type="button" className="cr-btn cr-sm" aria-pressed={f.chip === "Admitted"} onClick={() => setF((x) => ({ ...x, chip: "Admitted" }))} style={f.chip === "Admitted" ? CHIP_ON : undefined}>Admitted · 418</button>
        <button type="button" className="cr-btn cr-sm" aria-pressed={f.chip === "Payment Pending"} onClick={() => setF((x) => ({ ...x, chip: "Payment Pending" }))} style={f.chip === "Payment Pending" ? CHIP_ON : undefined}>Payment Pending · 94</button>
        <button type="button" className="cr-btn cr-sm" aria-pressed={f.chip === "Payment Completed"} onClick={() => setF((x) => ({ ...x, chip: "Payment Completed" }))} style={f.chip === "Payment Completed" ? CHIP_ON : undefined}>Payment Completed · 136</button>
        <button type="button" className="cr-btn cr-sm" aria-pressed={f.chip === "Rejected"} onClick={() => setF((x) => ({ ...x, chip: "Rejected" }))} style={f.chip === "Rejected" ? CHIP_ON : undefined}>Rejected · 73</button>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}>
        <label htmlFor="t1" className="cr-sr">Referral type</label><select id="t1" className="cr-sel" value={f.type} onChange={set("type")}><option value="">All referral types</option><option value="Franchisor">Franchisor</option><option value="Franchisee">Franchisee</option><option value="Collaborator">Collaborator</option><option value="Student">Student</option></select>
        <label htmlFor="t2" className="cr-sr">State</label><select id="t2" className="cr-sel" value={f.state} onChange={set("state")}><option value="">All states</option><option value="MP">Madhya Pradesh</option><option value="RJ">Rajasthan</option><option value="UP">Uttar Pradesh</option><option value="BR">Bihar</option><option value="MH">Maharashtra</option></select>
        <label htmlFor="t3" className="cr-sr">District</label><select id="t3" className="cr-sel" value={f.district} onChange={set("district")}><option value="">All districts</option><option value="Indore">Indore</option><option value="Bhopal">Bhopal</option><option value="Jaipur">Jaipur</option><option value="Lucknow">Lucknow</option></select>
        <label htmlFor="t4" className="cr-sr">Division</label><select id="t4" className="cr-sel" value={f.div} onChange={set("div")}><option value="">B2C Internship + Training</option><option value="B2C">B2C Internship</option><option value="Training">Training</option></select>
        <label htmlFor="t5" className="cr-sr">Submitted</label><select id="t5" className="cr-sel" value={f.since} onChange={set("since")}><option value="">All time</option><option value="30">Last 30 days</option><option value="7">Last 7 days</option></select>
      </div>

      <section className="cr-cd" style={{ padding: "0", overflow: "hidden" }}>
        <div className="cr-tw" style={{ border: "0", borderRadius: "0" }}>
          <table className="cr-tbl" style={{ minWidth: "1700px" }}>
            <thead><tr>
              <th scope="col" style={{ width: "7%" }}>Candidate ID</th><th scope="col" style={{ width: "8%" }}>Candidate</th><th scope="col" style={{ width: "8%" }}>Referred by</th><th scope="col" style={{ width: "6%" }}>Type</th><th scope="col" style={{ width: "8%" }}>Franchisor</th><th scope="col" style={{ width: "8%" }}>Franchisee</th><th scope="col" style={{ width: "7%" }}>Collaborator</th><th scope="col" style={{ width: "7%" }}>Student referrer</th><th scope="col" style={{ width: "6%" }}>State</th><th scope="col" style={{ width: "5%" }}>District</th><th scope="col" style={{ width: "6%" }}>Division</th><th scope="col" style={{ width: "8%" }}>Program</th><th scope="col" style={{ width: "5%" }}>Submitted</th><th scope="col" style={{ width: "6%" }}>Admission</th><th scope="col" style={{ width: "5%" }}>Payment</th>
            </tr></thead>
            <tbody>
              <tr hidden={!keep0(ROWS0[0])}><td className="cr-mask" style={{ background: "#f3fbf8" }}>CLC-R-24517</td><td style={{ background: "#f3fbf8" }}><b>Ananya Mishra</b></td><td style={{ background: "#f3fbf8" }}>Vijay Nagar Franchise</td><td style={{ background: "#f3fbf8" }}>Franchisee</td><td style={{ background: "#f3fbf8" }}>Malwa EduVentures</td><td style={{ background: "#f3fbf8" }}>Vijay Nagar</td><td style={{ background: "#f3fbf8" }}>—</td><td style={{ background: "#f3fbf8" }}>—</td><td style={{ background: "#f3fbf8" }}>MP</td><td style={{ background: "#f3fbf8" }}>Indore</td><td style={{ background: "#f3fbf8" }}>B2C</td><td style={{ background: "#f3fbf8" }}>Data Science &amp; AI · 12m</td><td style={{ background: "#f3fbf8" }}>2 Dec</td><td style={{ background: "#f3fbf8" }}><span className="cr-bdg cr-s-doc">Docs Pending</span></td><td style={{ background: "#f3fbf8" }}><span className="cr-bdg cr-s-rev">Pending</span></td></tr>
              <tr hidden={!keep0(ROWS0[1])}><td className="cr-mask">CLC-R-24516</td><td><b>Rohit Yadav</b></td><td>Priya Sharma</td><td>Student</td><td>Bhoj Skills</td><td>—</td><td>—</td><td>Priya Sharma</td><td>MP</td><td>Bhopal</td><td>Training</td><td>Python with AI · 6m</td><td>9 Dec</td><td><span className="cr-bdg cr-s-new">New</span></td><td><span className="cr-bdg cr-s-gr">—</span></td></tr>
              <tr hidden={!keep0(ROWS0[2])}><td className="cr-mask">CLC-R-24512</td><td><b>Mehak Jain</b></td><td>Pink City Skills LLP</td><td>Franchisor</td><td>Pink City Skills</td><td>—</td><td>—</td><td>—</td><td>RJ</td><td>Jaipur</td><td>B2C</td><td>Gen AI &amp; LLMs · 12m</td><td>28 Nov</td><td><span className="cr-bdg cr-s-ok">Admitted</span></td><td><span className="cr-bdg cr-s-pro">EMI 1/18</span></td></tr>
              <tr hidden={!keep0(ROWS0[3])}><td className="cr-mask">CLC-R-24509</td><td><b>Saurabh Tiwari</b></td><td>TechMentor Studio</td><td>Collaborator</td><td>Awadh Learning</td><td>—</td><td>TechMentor</td><td>—</td><td>UP</td><td>Lucknow</td><td>B2C</td><td>Data Analytics · 12m</td><td>5 Dec</td><td><span className="cr-bdg cr-s-rev">Verification</span></td><td><span className="cr-bdg cr-s-gr">—</span></td></tr>
              <tr hidden={!keep0(ROWS0[4])}><td className="cr-mask">CLC-R-24501</td><td><b>Pooja Chouhan</b></td><td>Vijay Nagar Franchise</td><td>Franchisee</td><td>Malwa EduVentures</td><td>Vijay Nagar</td><td>—</td><td>—</td><td>MP</td><td>Indore</td><td>B2C</td><td>Gen AI &amp; LLMs · 12m</td><td>3 Oct</td><td><span className="cr-bdg cr-s-ok">Admitted</span></td><td><span className="cr-bdg cr-s-pro">EMI 2/24</span></td></tr>
              <tr hidden={!keep0(ROWS0[5])}><td className="cr-mask">CLC-R-24493</td><td><b>Sakshi Dubey</b></td><td>Priya Sharma</td><td>Student</td><td>Bhoj Skills</td><td>—</td><td>—</td><td>Priya Sharma</td><td>MP</td><td>Bhopal</td><td>B2C</td><td>Gen AI &amp; LLMs · 12m</td><td>20 Nov</td><td><span className="cr-bdg cr-s-pro">In progress</span></td><td><span className="cr-bdg cr-s-rev">Pending</span></td></tr>
              {!ROWS0.some(keep0) && <tr><td colSpan={15} style={{ padding: "22px 12px", textAlign: "center", color: "#5b6b79" }}>No records match these filters.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="cr-pgn" style={{ padding: "0 16px 14px" }}><span>Showing 1–6 of 1,284 · scroll sideways for all columns</span><div style={{ display: "flex", gap: "6px" }}><button type="button" className="cr-pgb" aria-label="Previous page">‹</button><button type="button" className="cr-pgb cr-on" aria-current="page">1</button><button type="button" className="cr-pgb">2</button><button type="button" className="cr-pgb">3</button><button type="button" className="cr-pgb" aria-label="Next page">›</button></div></div>
      </section>

      <section className="cr-cd">
        <div className="cr-ch"><h2>Timeline · Ananya Mishra <span className="cr-mask" style={{ fontWeight: "500", color: "#5b6b79", fontSize: "13px" }}>CLC-R-24517</span></h2><Link to="/account/candidate" style={{ fontSize: "12.5px", fontWeight: "700" }}>Open candidate →</Link></div>
        <div style={{ overflowX: "auto" }}>
          <ol style={{ listStyle: "none", margin: "0", padding: "0", display: "grid", gridTemplateColumns: "repeat(10, minmax(96px, 1fr))", minWidth: "1000px" }}>
            <li style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", textAlign: "center", fontSize: "11.5px", position: "relative" }}><i style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#0f766e", color: "#fff", display: "grid", placeItems: "center", fontStyle: "normal", fontWeight: "700" }}>✓</i><b>New Referral</b><span style={{ color: "#5b6b79" }}>2 Dec</span></li>
            <li style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", textAlign: "center", fontSize: "11.5px" }}><i style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#0f766e", color: "#fff", display: "grid", placeItems: "center", fontStyle: "normal", fontWeight: "700" }}>✓</i><b>Under Review</b><span style={{ color: "#5b6b79" }}>3 Dec</span></li>
            <li style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", textAlign: "center", fontSize: "11.5px" }}><i style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#fff", color: "#b42318", border: "2px solid #b42318", boxShadow: "0 0 0 4px #fdecea", display: "grid", placeItems: "center", fontStyle: "normal", fontWeight: "700" }}>3</i><b style={{ color: "#b42318" }}>Documents Pending</b><span style={{ color: "#5b6b79" }}>Now · 7 days</span></li>
            <li style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", textAlign: "center", fontSize: "11.5px", color: "#5b6b79" }}><i style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#f1f5f9", border: "2px solid #cfd8e1", display: "grid", placeItems: "center", fontStyle: "normal", fontWeight: "700" }}>4</i>Verification Pending</li>
            <li style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", textAlign: "center", fontSize: "11.5px", color: "#5b6b79" }}><i style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#f1f5f9", border: "2px solid #cfd8e1", display: "grid", placeItems: "center", fontStyle: "normal", fontWeight: "700" }}>5</i>Approved</li>
            <li style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", textAlign: "center", fontSize: "11.5px", color: "#5b6b79" }}><i style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#f1f5f9", border: "2px solid #cfd8e1", display: "grid", placeItems: "center", fontStyle: "normal", fontWeight: "700" }}>6</i>Admission in Progress</li>
            <li style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", textAlign: "center", fontSize: "11.5px", color: "#5b6b79" }}><i style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#f1f5f9", border: "2px solid #cfd8e1", display: "grid", placeItems: "center", fontStyle: "normal", fontWeight: "700" }}>7</i>Admitted</li>
            <li style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", textAlign: "center", fontSize: "11.5px", color: "#5b6b79" }}><i style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#f1f5f9", border: "2px solid #cfd8e1", display: "grid", placeItems: "center", fontStyle: "normal", fontWeight: "700" }}>8</i>Payment Pending</li>
            <li style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", textAlign: "center", fontSize: "11.5px", color: "#5b6b79" }}><i style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#f1f5f9", border: "2px solid #cfd8e1", display: "grid", placeItems: "center", fontStyle: "normal", fontWeight: "700" }}>9</i>Payment Completed</li>
            <li style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", textAlign: "center", fontSize: "11.5px", color: "#5b6b79" }}><i style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#fff", border: "2px dashed #cfd8e1", display: "grid", placeItems: "center", fontStyle: "normal", fontWeight: "700" }}>✕</i>Rejected<span>(only if it fails)</span></li>
          </ol>
          <div style={{ height: "4px", borderRadius: "2px", background: "linear-gradient(90deg,#0f766e 0 22%,#e2e8f0 22% 100%)", margin: "12px 0 0", minWidth: "1000px" }}></div>
        </div>
        <div className="cr-g3" style={{ marginTop: "16px", gap: "14px" }}>
          <div style={{ padding: "12px", borderRadius: "10px", background: "#f8fafc" }}><b style={{ fontSize: "13px" }}>3 Dec · Under Review</b><span className="cr-sm2">Ritu Saxena: profile fine, waiting for Aadhaar back.</span></div>
          <div style={{ padding: "12px", borderRadius: "10px", background: "#f8fafc" }}><b style={{ fontSize: "13px" }}>5 Dec · Reminder sent</b><span className="cr-sm2">WhatsApp + email to candidate and franchisee.</span></div>
          <div style={{ padding: "12px", borderRadius: "10px", background: "#fdecea" }}><b style={{ fontSize: "13px", color: "#b42318" }}>Stuck 7 days</b><span className="cr-sm2" style={{ color: "#7a271a" }}>Escalates to franchisor after 10 days.</span></div>
        </div>
      </section>
    </main>
  </div>
  );
}
