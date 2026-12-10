// Generated from the approved design (CLC Franchise & Referral, Phase 1 UI).
// Sample data only — no API calls.
import { useState } from "react";
import UserMenu from "../components/UserMenu";

const tiles = (() => {
  const owner = {
    m: ['Malwa EduVentures', '#0f766e'], n: ['Narmada Career Point', '#1d4ed8'], b: ['Bhoj Skills Pvt Ltd', '#c2410c'],
    g: ['Gwalior Tech Edu', '#6d28d9'], o: ['Other franchisor', '#475569'], u: ['Unassigned', null],
  };
  const rows = 'Agar Malwa:m,Alirajpur:u,Anuppur:o,Ashoknagar:u,Balaghat:o,Barwani:u,Betul:o,Bhind:g,Bhopal:b,Burhanpur:u,Chhatarpur:o,Chhindwara:o,Damoh:o,Datia:g,Dewas:m,Dhar:m,Dindori:n,Guna:o,Gwalior:g,Harda:u,Indore:m,Jabalpur:n,Jhabua:m,Katni:n,Khandwa:u,Khargone:u,Maihar:u,Mandla:n,Mandsaur:u,Mauganj:u,Morena:g,Narmadapuram:o,Narsinghpur:n,Neemuch:u,Niwari:u,Pandhurna:u,Panna:o,Raisen:b,Rajgarh:b,Ratlam:m,Rewa:o,Sagar:o,Satna:o,Sehore:b,Seoni:n,Shahdol:o,Shajapur:m,Sheopur:u,Shivpuri:g,Sidhi:o,Singrauli:o,Tikamgarh:o,Ujjain:m,Umaria:o,Vidisha:b';
  const base = 'display: flex; align-items: center; justify-content: center; text-align: center; min-height: 40px; padding: 4px; border-radius: 7px; font-size: 10.5px; font-weight: 600; line-height: 1.15; overflow: hidden; ';
  const tiles = rows.split(',').map((r) => {
    const [name, k] = r.split(':');
    const [who, color] = owner[k];
    const sel = name === 'Khargone';
    const style = color
      ? base + `background: ${color}; color: #ffffff;`
      : base + `background: ${sel ? '#fef0e6' : '#ffffff'}; color: #93370d; border: 1.5px dashed #b54708;${sel ? ' box-shadow: 0 0 0 3px #f9c9a6;' : ''}`;
    return { name, tip: `${name} — ${who}`, style };
  });
  return tiles;
})();

const styleFrom = (css) => Object.fromEntries(css.split(';').map((p) => p.split(':')).filter((p) => p.length > 1 && p[0].trim()).map(([k, ...v]) => [k.trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase()), v.join(':').trim()]));

const ROWS0 = [{"status":"Assigned"},{"status":"Assigned"},{"status":"Assigned"},{"status":"Unassigned"},{"status":"Unassigned"},{"status":"Assigned"},{"status":"Assigned"}];

export default function DistrictAllocation() {
  const [f, setF] = useState({"status":""});
  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value }));
  const keep0 = (r) => (!f.status || r.status === f.status);
  return (
    <div className="cr-mn">
    <header className="cr-tb">
      <nav className="cr-bc" aria-label="Breadcrumb">Franchise &amp; Referral / District &amp; State / <b>Allocation</b></nav>
      <div className="cr-srch"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5b6b79" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg><label htmlFor="s3" className="cr-sr">Search</label><input id="s3" placeholder="Search a district…" /></div>
      <span className="cr-role">Super Admin · All India</span>
      <button type="button" className="cr-ib" aria-label="Notifications"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path></svg></button>
      <UserMenu initials="NK" />
    </header>
    <main className="cr-pg">
      <div className="cr-hrow">
        <div><h1 className="cr-ttl">State &amp; District Allocation</h1><p className="cr-sub">Give each district to one franchisor. Unassigned districts take no referrals from franchisees.</p></div>
        <div className="cr-acts">
          <label htmlFor="state" className="cr-lbl" style={{ margin: "0" }}>State</label>
          <select id="state" className="cr-sel" style={{ minWidth: "200px" }}><option>Madhya Pradesh</option><option>Rajasthan</option><option>Uttar Pradesh</option><option>Bihar</option><option>Maharashtra</option></select>
          <button type="button" className="cr-btn">Export</button>
        </div>
      </div>

      <div className="cr-k4">
        <div className="cr-kp"><span className="cr-kl">Districts</span><span className="cr-kv">55</span><span className="cr-kd cr-n">Madhya Pradesh</span></div>
        <div className="cr-kp"><span className="cr-kl">Assigned</span><span className="cr-kv">41</span><span className="cr-kd">75%</span></div>
        <div className="cr-kp"><span className="cr-kl">Unassigned</span><span className="cr-kv">14</span><span className="cr-kd cr-w">Open for franchisors</span></div>
        <div className="cr-kp"><span className="cr-kl">Franchisors</span><span className="cr-kv">10</span><span className="cr-kd cr-n">88 franchisees under them</span></div>
      </div>

      <section className="cr-cd">
        <div className="cr-ch"><h2>District map · Madhya Pradesh</h2><span>Schematic tiles, A–Z. Colour = franchisor.</span></div>
        <div style={{ overflowX: "auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(11, minmax(0, 1fr))", gap: "6px", minWidth: "880px" }}>
            {tiles.map((t) => (<span key={t.name} title={t.tip} style={styleFrom(t.style)}>{t.name}</span>))}
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "14px", fontSize: "12px", color: "#3e4c59" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}><i style={{ width: "12px", height: "12px", borderRadius: "3px", background: "#0f766e" }}></i>Malwa EduVentures · 8</span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}><i style={{ width: "12px", height: "12px", borderRadius: "3px", background: "#1d4ed8" }}></i>Narmada Career Point · 6</span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}><i style={{ width: "12px", height: "12px", borderRadius: "3px", background: "#c2410c" }}></i>Bhoj Skills · 5</span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}><i style={{ width: "12px", height: "12px", borderRadius: "3px", background: "#6d28d9" }}></i>Gwalior Tech Edu · 5</span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}><i style={{ width: "12px", height: "12px", borderRadius: "3px", background: "#475569" }}></i>6 other franchisors · 17</span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}><i style={{ width: "12px", height: "12px", borderRadius: "3px", background: "#ffffff", border: "1.5px dashed #b54708" }}></i>Unassigned · 14</span>
        </div>
      </section>

      <div className="cr-gx">
        <section className="cr-cd">
          <div className="cr-ch"><h2>Districts</h2><div className="cr-acts"><label htmlFor="fs" className="cr-sr">Status</label><select id="fs" className="cr-sel" value={f.status} onChange={set("status")}><option value="">All · 55</option><option value="Assigned">Assigned · 41</option><option value="Unassigned">Unassigned · 14</option></select></div></div>
          <div className="cr-tw">
            <table className="cr-tbl" style={{ minWidth: "680px" }}>
              <thead><tr><th scope="col" style={{ width: "18%" }}>District</th><th scope="col" style={{ width: "26%" }}>Franchisor</th><th scope="col" style={{ width: "14%" }}>Status</th><th scope="col" style={{ width: "13%" }} className="cr-num">Franchisees</th><th scope="col" style={{ width: "13%" }} className="cr-num">Admissions</th><th scope="col" style={{ width: "16%" }}>Action</th></tr></thead>
              <tbody>
                <tr hidden={!keep0(ROWS0[0])}><td><b>Indore</b></td><td>Malwa EduVentures</td><td><span className="cr-bdg cr-s-ok">Assigned</span></td><td className="cr-num">9</td><td className="cr-num">31</td><td><button type="button" className="cr-btn cr-sm">Change</button></td></tr>
                <tr hidden={!keep0(ROWS0[1])}><td><b>Bhopal</b></td><td>Bhoj Skills Pvt Ltd</td><td><span className="cr-bdg cr-s-ok">Assigned</span></td><td className="cr-num">7</td><td className="cr-num">22</td><td><button type="button" className="cr-btn cr-sm">Change</button></td></tr>
                <tr hidden={!keep0(ROWS0[2])}><td><b>Jabalpur</b></td><td>Narmada Career Point</td><td><span className="cr-bdg cr-s-ok">Assigned</span></td><td className="cr-num">6</td><td className="cr-num">18</td><td><button type="button" className="cr-btn cr-sm">Change</button></td></tr>
                <tr hidden={!keep0(ROWS0[3])}><td style={{ background: "#fff8f1" }}><b>Khargone</b></td><td style={{ background: "#fff8f1" }}><span style={{ color: "#5b6b79" }}>—</span></td><td style={{ background: "#fff8f1" }}><span className="cr-bdg cr-s-rev">Unassigned</span></td><td className="cr-num" style={{ background: "#fff8f1" }}>0</td><td className="cr-num" style={{ background: "#fff8f1" }}>0</td><td style={{ background: "#fff8f1" }}><button type="button" className="cr-btn cr-sm cr-p">Assign</button></td></tr>
                <tr hidden={!keep0(ROWS0[4])}><td><b>Khandwa</b></td><td><span style={{ color: "#5b6b79" }}>—</span></td><td><span className="cr-bdg cr-s-rev">Unassigned</span></td><td className="cr-num">0</td><td className="cr-num">0</td><td><button type="button" className="cr-btn cr-sm cr-p">Assign</button></td></tr>
                <tr hidden={!keep0(ROWS0[5])}><td><b>Gwalior</b></td><td>Gwalior Tech Edu</td><td><span className="cr-bdg cr-s-ok">Assigned</span></td><td className="cr-num">4</td><td className="cr-num">12</td><td><button type="button" className="cr-btn cr-sm">Change</button></td></tr>
                <tr hidden={!keep0(ROWS0[6])}><td><b>Sagar</b></td><td>Bundelkhand Edu Network</td><td><span className="cr-bdg cr-s-ok">Assigned</span></td><td className="cr-num">3</td><td className="cr-num">8</td><td><button type="button" className="cr-btn cr-sm">Change</button></td></tr>
                {!ROWS0.some(keep0) && <tr><td colSpan={6} style={{ padding: "22px 12px", textAlign: "center", color: "#5b6b79" }}>No records match these filters.</td></tr>}
              </tbody>
            </table>
          </div>
          <div className="cr-pgn"><span>Showing 1–7 of 55</span><div style={{ display: "flex", gap: "6px" }}><button type="button" className="cr-pgb" aria-label="Previous page">‹</button><button type="button" className="cr-pgb cr-on" aria-current="page">1</button><button type="button" className="cr-pgb">2</button><button type="button" className="cr-pgb">…</button><button type="button" className="cr-pgb">8</button><button type="button" className="cr-pgb" aria-label="Next page">›</button></div></div>
        </section>

        <section className="cr-cd" style={{ display: "flex", flexDirection: "column", gap: "14px", borderColor: "#99e0d6" }}>
          <div><span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".12em", color: "#0b5f58" }}>ASSIGN DISTRICT</span><h2 style={{ fontFamily: "'Space Grotesk', Inter, sans-serif", fontSize: "18px", margin: "4px 0 0" }}>Khargone, Madhya Pradesh</h2></div>
          <div>
            <label className="cr-lbl" htmlFor="pick">Franchisor</label>
            <div style={{ position: "relative" }}><svg style={{ position: "absolute", left: "11px", top: "12px" }} width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#5b6b79" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg><input id="pick" className="cr-inp" defaultValue="Malwa EduVentures" style={{ paddingLeft: "36px", borderColor: "#0f766e" }} /></div>
            <div className="cr-hint">Malwa already runs 8 nearby districts (Indore, Dhar …).</div>
          </div>
          <div className="cr-f2">
            <div><label className="cr-lbl" htmlFor="eff">Effective from</label><input id="eff" className="cr-inp" defaultValue="15 Dec 2026" /></div>
            <div><label className="cr-lbl" htmlFor="tgt">Admission target / yr</label><input id="tgt" className="cr-inp" defaultValue="40" /></div>
          </div>
          <div>
            <span className="cr-lbl">Map franchisees (optional)</span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}><span className="cr-bdg cr-s-pro" style={{ height: "30px", padding: "0 12px", fontSize: "12px" }}>Khargone City Centre ✕</span><button type="button" className="cr-btn cr-sm">+ Add franchisee</button></div>
          </div>
          <div style={{ padding: "12px", borderRadius: "10px", background: "#fef0e6", border: "1px solid #f9c9a6", fontSize: "12.5px", color: "#93370d" }}>Assigning sends the franchisor an email and opens Khargone for their franchisees' referrals. Past referrals keep their old owner.</div>
          <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}><button type="button" className="cr-btn">Cancel</button><button type="button" className="cr-btn cr-p">Assign district</button></div>
        </section>
      </div>

      <div role="status" style={{ alignSelf: "flex-end", display: "flex", alignItems: "center", gap: "10px", padding: "12px 16px", borderRadius: "12px", background: "#0b2230", color: "#ffffff", fontSize: "13px", boxShadow: "0 16px 40px rgba(11,34,48,.3)" }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5eead4" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
        Sagar admission target updated to 30 ·<button type="button" style={{ background: "none", border: "0", color: "#5eead4", font: "inherit", fontWeight: "700", cursor: "pointer", padding: "0" }}>Undo</button>
      </div>
    </main>
  </div>
  );
}
