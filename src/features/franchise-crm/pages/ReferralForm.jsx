// Generated from the approved design (CLC Franchise & Referral, Phase 1 UI).
// Sample data only — no API calls.
import { useState } from "react";
import UserMenu from "../components/UserMenu";
import SearchSelect from "../components/SearchSelect";

// Technologies offered on the CLC internship website enquiry form.
const TECHNOLOGIES = ["Data Science & AI", "Machine Learning", "Generative AI & LLMs", "AI Agents & Automation", "Data Analytics", "Python with AI", "Digital Marketing with AI"];

// Total fees ₹1,18,000. Up to 18 months: No Cost EMI. Beyond 18: 12% p.a. reducing (example rate).
const PLANS = {
  6: { emi: 19667, interest: 0, total: 118000 },
  12: { emi: 9833, interest: 0, total: 118000 },
  18: { emi: 6556, interest: 0, total: 118000 },
  24: { emi: 5555, interest: 15312, total: 133312 },
  36: { emi: 3919, interest: 23094, total: 141094 },
};
const inr = (n) => "₹" + n.toLocaleString("en-IN");

export default function ReferralForm() {
  const [tech, setTech] = useState(TECHNOLOGIES[0]);
  const [emi, setEmi] = useState(24);
  const plan = PLANS[emi];
  const noCost = PLANS[18];
  const compareNote =
    emi > 18
      ? `${emi} months costs ${inr(plan.interest)} more but lowers each EMI by ${inr(noCost.emi - plan.emi)}.`
      : emi === 18
        ? "18 months is the longest No Cost EMI: no interest at all."
        : `18 months lowers each EMI by ${inr(plan.emi - noCost.emi)} and still costs nothing extra.`;
  return (
    <div className="cr-mn">
    <header className="cr-tb">
      <nav className="cr-bc" aria-label="Breadcrumb">Franchise &amp; Referral / <b>Refer a Candidate</b></nav>
      <span className="cr-role cr-bl">Franchisee · Vijay Nagar, Indore</span>
      <button type="button" className="cr-ib" aria-label="Notifications"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path></svg></button>
      <UserMenu initials="AJ" />
    </header>
    <main className="cr-pg" style={{ maxWidth: "1080px" }}>
      <div className="cr-hrow">
        <div><h1 className="cr-ttl">Refer a candidate</h1><p className="cr-sub">One form for B2C Internship and Training. Every franchisor, franchisee, collaborator and student with referral access uses it.</p></div>
        <span className="cr-bdg cr-s-gr" style={{ height: "30px", padding: "0 12px", fontSize: "12px" }}>Draft saved 12:41 pm</span>
      </div>

      <nav aria-label="Form steps" className="cr-cd" style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "10px", padding: "14px" }}>
        <a href="#p1" style={{ display: "flex", gap: "10px", alignItems: "center", color: "#0f1e2b" }}><i style={{ width: "30px", height: "30px", borderRadius: "50%", display: "grid", placeItems: "center", background: "#0f766e", color: "#fff", fontStyle: "normal", fontWeight: "700", flex: "0 0 auto" }}>✓</i><span style={{ fontSize: "12.5px", fontWeight: "600", lineHeight: "1.25" }}>Personal<span className="cr-sm2">Done</span></span></a>
        <a href="#p2" style={{ display: "flex", gap: "10px", alignItems: "center", color: "#0f1e2b" }}><i style={{ width: "30px", height: "30px", borderRadius: "50%", display: "grid", placeItems: "center", background: "#0f766e", color: "#fff", fontStyle: "normal", fontWeight: "700", flex: "0 0 auto" }}>✓</i><span style={{ fontSize: "12.5px", fontWeight: "600", lineHeight: "1.25" }}>Program<span className="cr-sm2">Done</span></span></a>
        <a href="#p3" style={{ display: "flex", gap: "10px", alignItems: "center", color: "#0f1e2b" }}><i style={{ width: "30px", height: "30px", borderRadius: "50%", display: "grid", placeItems: "center", background: "#fff", color: "#0f766e", border: "2px solid #0f766e", boxShadow: "0 0 0 4px #ccebe6", fontStyle: "normal", fontWeight: "700", flex: "0 0 auto" }}>3</i><span style={{ fontSize: "12.5px", fontWeight: "700", lineHeight: "1.25" }}>Identity documents<span className="cr-sm2">1 file uploading</span></span></a>
        <a href="#p4" style={{ display: "flex", gap: "10px", alignItems: "center", color: "#3e4c59" }}><i style={{ width: "30px", height: "30px", borderRadius: "50%", display: "grid", placeItems: "center", background: "#f1f5f9", color: "#5b6b79", border: "2px solid #cfd8e1", fontStyle: "normal", fontWeight: "700", flex: "0 0 auto" }}>4</i><span style={{ fontSize: "12.5px", fontWeight: "600", lineHeight: "1.25" }}>Bank details<span className="cr-sm2">Not started</span></span></a>
        <a href="#p5" style={{ display: "flex", gap: "10px", alignItems: "center", color: "#3e4c59" }}><i style={{ width: "30px", height: "30px", borderRadius: "50%", display: "grid", placeItems: "center", background: "#f1f5f9", color: "#5b6b79", border: "2px solid #cfd8e1", fontStyle: "normal", fontWeight: "700", flex: "0 0 auto" }}>5</i><span style={{ fontSize: "12.5px", fontWeight: "600", lineHeight: "1.25" }}>Fees &amp; EMI<span className="cr-sm2">Not started</span></span></a>
      </nav>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", padding: "12px 14px", borderRadius: "12px", background: "#fff", border: "1px solid #e2e8f0", fontSize: "12.5px", color: "#3e4c59" }}>
        <span><span style={{ color: "#5b6b79" }}>Referred by</span> <b>Vijay Nagar Franchise</b> (Franchisee)</span><span><span style={{ color: "#5b6b79" }}>Franchisor</span> <b>Malwa EduVentures</b></span><span><span style={{ color: "#5b6b79" }}>State / district</span> <b>Madhya Pradesh · Indore</b></span><span className="cr-lock">Filled from your login</span>
      </div>

      <section id="p1" className="cr-cd">
        <div className="cr-ch"><h2>1 · Personal information</h2><span className="cr-bdg cr-s-ok">Complete</span></div>
        <div className="cr-f3">
          <div style={{ gridColumn: "span 2" }}><label className="cr-lbl" htmlFor="nm">Candidate name (as per PAN card) *</label><input id="nm" className="cr-inp cr-ok" defaultValue="ANANYA MISHRA" /><div className="cr-hint">Matches the name on PAN. Capital letters, as printed.</div></div>
          <div><label className="cr-lbl" htmlFor="dob">Date of birth *</label><input id="dob" className="cr-inp" defaultValue="14 / 03 / 2003" /></div>
          <div><label className="cr-lbl" htmlFor="em">Email ID *</label><input id="em" className="cr-inp" defaultValue="ananya.mishra03@gmail.com" /></div>
          <div><label className="cr-lbl" htmlFor="ph">Phone number *</label><input id="ph" className="cr-inp" defaultValue="+91 98765 43120" /></div>
          <div><label className="cr-lbl" htmlFor="wa">WhatsApp number *</label><input id="wa" className="cr-inp" defaultValue="+91 98765 43120" /><label htmlFor="same" style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "6px", fontSize: "12px", color: "#3e4c59" }}><input id="same" type="checkbox" defaultChecked style={{ accentColor: "#0f766e" }} />Same as phone</label></div>
        </div>
        <fieldset style={{ border: "0", padding: "0", margin: "14px 0 0" }}><legend className="cr-lbl">Gender *</legend><div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          <label htmlFor="g1" className="cr-rc" style={{ display: "flex", gap: "8px", alignItems: "center", padding: "0 14px", minHeight: "40px", borderRadius: "10px", fontSize: "13.5px" }}><input id="g1" type="radio" name="g" defaultChecked style={{ accentColor: "#0f766e" }} />Female</label>
          <label htmlFor="g2" className="cr-rc" style={{ display: "flex", gap: "8px", alignItems: "center", padding: "0 14px", minHeight: "40px", borderRadius: "10px", fontSize: "13.5px" }}><input id="g2" type="radio" name="g" style={{ accentColor: "#0f766e" }} />Male</label>
          <label htmlFor="g3" className="cr-rc" style={{ display: "flex", gap: "8px", alignItems: "center", padding: "0 14px", minHeight: "40px", borderRadius: "10px", fontSize: "13.5px" }}><input id="g3" type="radio" name="g" style={{ accentColor: "#0f766e" }} />Other</label>
          <label htmlFor="g4" className="cr-rc" style={{ display: "flex", gap: "8px", alignItems: "center", padding: "0 14px", minHeight: "40px", borderRadius: "10px", fontSize: "13.5px" }}><input id="g4" type="radio" name="g" style={{ accentColor: "#0f766e" }} />Prefer not to say</label>
        </div></fieldset>
      </section>

      <section id="p2" className="cr-cd">
        <div className="cr-ch"><h2>2 · Internship &amp; program details</h2><span className="cr-bdg cr-s-ok">Complete</span></div>
        <div className="cr-f2">
          <div>
            <SearchSelect id="tech" label="Internship technology *" options={TECHNOLOGIES} value={tech} onChange={setTech} placeholder="Search technology…" />
            <div className="cr-hint">List comes from the CLC internship website.</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div><label className="cr-lbl" htmlFor="prog">Program name *</label><select id="prog" className="cr-inp"><option>InternX-AI — Elite Plan (12 Month)</option><option>InternX-AI — Foundation Plan (6 Month)</option></select></div>
            <fieldset style={{ border: "0", padding: "0", margin: "0" }}><legend className="cr-lbl">Program duration *</legend><div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px" }}>
              <label htmlFor="d1" className="cr-rc" style={{ display: "flex", gap: "10px", alignItems: "flex-start", padding: "12px", borderRadius: "12px" }}><input id="d1" type="radio" name="dur" defaultChecked style={{ accentColor: "#0f766e", marginTop: "2px" }} /><span><b style={{ fontSize: "13.5px" }}>12 months</b><span className="cr-sm2">Default program</span></span></label>
              <label htmlFor="d2" className="cr-rc" style={{ display: "flex", gap: "10px", alignItems: "flex-start", padding: "12px", borderRadius: "12px" }}><input id="d2" type="radio" name="dur" style={{ accentColor: "#0f766e", marginTop: "2px" }} /><span><b style={{ fontSize: "13.5px" }}>Custom</b><span className="cr-sm2">6 months (other durations as offered)</span></span></label>
            </div></fieldset>
            <fieldset style={{ border: "0", padding: "0", margin: "0" }}><legend className="cr-lbl">Division *</legend><div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px" }}>
              <label htmlFor="v1" className="cr-rc" style={{ display: "flex", gap: "10px", alignItems: "center", padding: "0 12px", minHeight: "44px", borderRadius: "12px", fontSize: "13.5px", fontWeight: "600" }}><input id="v1" type="radio" name="div" defaultChecked style={{ accentColor: "#0f766e" }} />B2C Internship</label>
              <label htmlFor="v2" className="cr-rc" style={{ display: "flex", gap: "10px", alignItems: "center", padding: "0 12px", minHeight: "44px", borderRadius: "12px", fontSize: "13.5px", fontWeight: "600" }}><input id="v2" type="radio" name="div" style={{ accentColor: "#0f766e" }} />Training</label>
            </div></fieldset>
          </div>
        </div>
      </section>

      <section id="p3" className="cr-cd" style={{ borderColor: "#99e0d6", boxShadow: "0 0 0 3px #e6f4f2" }}>
        <div className="cr-ch"><h2>3 · Identity verification documents</h2><span className="cr-lock"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>Encrypted · masked after saving</span></div>
        <div className="cr-f2">
          <div><label className="cr-lbl" htmlFor="aad">Aadhaar number *</label><div style={{ display: "flex", gap: "8px" }}><input id="aad" className="cr-inp cr-mask" defaultValue="XXXX XXXX 4821" /><button type="button" className="cr-btn" aria-label="Show Aadhaar number">Show</button></div><div className="cr-hint">Only the last 4 digits are visible after saving.</div></div>
          <div><label className="cr-lbl" htmlFor="pan">PAN card number *</label><div style={{ display: "flex", gap: "8px" }}><input id="pan" className="cr-inp cr-mask cr-ok" defaultValue="ABCPM••••K" /><button type="button" className="cr-btn" aria-label="Show PAN number">Show</button></div><div className="cr-hint">Name on PAN: ANANYA MISHRA ✓ · <a href="#">Update / correct PAN details</a></div></div>
        </div>
        <div className="cr-g3" style={{ marginTop: "16px", gap: "14px" }}>
          <div style={{ border: "1px solid #e2e8f0", borderRadius: "12px", overflow: "hidden" }}>
            <div style={{ height: "110px", background: "repeating-linear-gradient(135deg,#eef2f6 0 10px,#f8fafc 10px 20px)", display: "grid", placeItems: "center", fontSize: "12px", color: "#3e4c59", fontWeight: "600" }}>Aadhaar front · preview (blurred)</div>
            <div style={{ padding: "10px 12px", display: "flex", flexDirection: "column", gap: "8px" }}><span style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}><b style={{ fontSize: "13px" }}>Aadhaar front</b><span className="cr-bdg cr-s-ok">Uploaded</span></span><span className="cr-sm2">aadhaar_front.jpg · 1.2 MB</span><span style={{ display: "flex", gap: "8px" }}><button type="button" className="cr-btn cr-sm">Replace</button><button type="button" className="cr-btn cr-sm" style={{ color: "#b42318" }}>Remove</button></span></div>
          </div>
          <div style={{ border: "1px solid #e2e8f0", borderRadius: "12px", overflow: "hidden" }}>
            <div style={{ height: "110px", background: "#f8fafc", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: "12px", color: "#3e4c59" }}><span style={{ fontWeight: "700" }}>Uploading… 64%</span><span style={{ display: "block", width: "70%", height: "6px", borderRadius: "3px", background: "#e2e8f0" }}><span style={{ display: "block", width: "64%", height: "6px", borderRadius: "3px", background: "#0f766e" }}></span></span></div>
            <div style={{ padding: "10px 12px", display: "flex", flexDirection: "column", gap: "8px" }}><span style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}><b style={{ fontSize: "13px" }}>Aadhaar back</b><span className="cr-bdg cr-s-pro">Uploading</span></span><span className="cr-sm2">aadhaar_back.jpg · 0.9 MB</span><span style={{ display: "flex", gap: "8px" }}><button type="button" className="cr-btn cr-sm">Cancel</button></span></div>
          </div>
          <div style={{ border: "1px solid #e2e8f0", borderRadius: "12px", overflow: "hidden" }}>
            <div style={{ height: "110px", background: "repeating-linear-gradient(135deg,#eef2f6 0 10px,#f8fafc 10px 20px)", display: "grid", placeItems: "center", fontSize: "12px", color: "#3e4c59", fontWeight: "600" }}>PAN card · preview (blurred)</div>
            <div style={{ padding: "10px 12px", display: "flex", flexDirection: "column", gap: "8px" }}><span style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}><b style={{ fontSize: "13px" }}>PAN card</b><span className="cr-bdg cr-s-ok">Uploaded</span></span><span className="cr-sm2">pan_card.pdf · 0.4 MB</span><span style={{ display: "flex", gap: "8px" }}><button type="button" className="cr-btn cr-sm">Replace</button><button type="button" className="cr-btn cr-sm" style={{ color: "#b42318" }}>Remove</button></span></div>
          </div>
        </div>
        <p className="cr-hint" style={{ marginTop: "10px" }}>JPG, PNG or PDF, up to 5 MB each. Photos must show all four corners.</p>
      </section>

      <section id="p4" className="cr-cd">
        <div className="cr-ch"><h2>4 · Bank details</h2><span className="cr-bdg cr-s-ok">Verified · name matches</span></div>
        <div className="cr-f2">
          <div><label className="cr-lbl" htmlFor="bkn">Bank name *</label><input id="bkn" className="cr-inp" defaultValue="HDFC Bank" /></div>
          <div><label className="cr-lbl" htmlFor="ahn">Account holder name *</label><input id="ahn" className="cr-inp cr-ok" defaultValue="ANANYA MISHRA" /></div>
          <div><label className="cr-lbl" htmlFor="acn">Bank account number *</label><div style={{ display: "flex", gap: "8px" }}><input id="acn" className="cr-inp cr-mask" defaultValue="•••• •••• 7319" /><button type="button" className="cr-btn" aria-label="Show account number">Show</button></div></div>
          <div><label className="cr-lbl" htmlFor="ifsc">IFSC code *</label><input id="ifsc" className="cr-inp cr-ok cr-mask" defaultValue="HDFC0001846" /><div className="cr-hint">HDFC Bank · Vijay Nagar branch, Indore</div></div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "14px", padding: "12px", borderRadius: "10px", background: "#e7f6ef", color: "#0b5f3f", fontSize: "13px" }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>₹1 test deposit confirmed on 10 Dec. Account holder name matches PAN.</div>
      </section>

      <section id="p5" className="cr-cd">
        <div className="cr-ch"><h2>5 · Fees &amp; payment details</h2><span>InternX-AI Elite · 12 months</span></div>
        <div className="cr-f3">
          <div><label className="cr-lbl" htmlFor="cf">Candidate fees</label><input id="cf" className="cr-inp cr-num" defaultValue="₹1,10,000" /></div>
          <div><label className="cr-lbl" htmlFor="oc">Other charges (kit, exam)</label><input id="oc" className="cr-inp cr-num" defaultValue="₹8,000" /></div>
          <div><label className="cr-lbl" htmlFor="tf">Total fees</label><input id="tf" className="cr-inp cr-ro cr-num" defaultValue="₹1,18,000" readOnly /></div>
        </div>
        <fieldset style={{ border: "0", padding: "0", margin: "16px 0 0" }}><legend className="cr-lbl">EMI tenure</legend>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "10px" }}>
            <label htmlFor="e6" className="cr-rc cr-rc-ring" style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "10px 12px", borderRadius: "12px" }}><span style={{ display: "flex", gap: "8px", alignItems: "center" }}><input id="e6" type="radio" name="emi" checked={emi === 6} onChange={() => setEmi(6)} style={{ accentColor: "#0f766e" }} /><b style={{ fontSize: "13.5px" }}>6 months</b></span><span className="cr-sm2">₹19,667 / mo · no cost</span></label>
            <label htmlFor="e12" className="cr-rc cr-rc-ring" style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "10px 12px", borderRadius: "12px" }}><span style={{ display: "flex", gap: "8px", alignItems: "center" }}><input id="e12" type="radio" name="emi" checked={emi === 12} onChange={() => setEmi(12)} style={{ accentColor: "#0f766e" }} /><b style={{ fontSize: "13.5px" }}>12 months</b></span><span className="cr-sm2">₹9,833 / mo · no cost</span></label>
            <label htmlFor="e18" className="cr-rc cr-rc-ring cr-rc-rec" style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "10px 12px", borderRadius: "12px" }}><span style={{ display: "flex", gap: "8px", alignItems: "center" }}><input id="e18" type="radio" name="emi" checked={emi === 18} onChange={() => setEmi(18)} style={{ accentColor: "#0f766e" }} /><b style={{ fontSize: "13.5px" }}>18 months</b></span><span className="cr-sm2" style={{ color: "#0b7a55", fontWeight: "700" }}>₹6,556 / mo · No Cost EMI</span></label>
            <label htmlFor="e24" className="cr-rc cr-rc-ring" style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "10px 12px", borderRadius: "12px" }}><span style={{ display: "flex", gap: "8px", alignItems: "center" }}><input id="e24" type="radio" name="emi" checked={emi === 24} onChange={() => setEmi(24)} style={{ accentColor: "#0f766e" }} /><b style={{ fontSize: "13.5px" }}>24 months</b></span><span className="cr-sm2" style={{ color: "#b54708", fontWeight: "700" }}>₹5,555 / mo · interest added</span></label>
            <label htmlFor="e36" className="cr-rc cr-rc-ring" style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "10px 12px", borderRadius: "12px" }}><span style={{ display: "flex", gap: "8px", alignItems: "center" }}><input id="e36" type="radio" name="emi" checked={emi === 36} onChange={() => setEmi(36)} style={{ accentColor: "#0f766e" }} /><b style={{ fontSize: "13.5px" }}>36 months</b></span><span className="cr-sm2">₹3,919 / mo · interest added</span></label>
          </div>
        </fieldset>
        <div className="cr-g2" style={{ marginTop: "16px", gap: "14px" }}>
          <div style={{ padding: "16px", borderRadius: "12px", background: "#0b2230", color: "#ffffff", display: "flex", flexDirection: "column", gap: "10px" }}>
            <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".12em", color: "#5eead4" }}>{emi}-MONTH EMI · BREAKDOWN</span>
            <span style={{ display: "flex", justifyContent: "space-between", fontSize: "13.5px" }}><span style={{ color: "#cbd5e1" }}>Total fees</span><b>₹1,18,000</b></span>
            <span style={{ display: "flex", justifyContent: "space-between", fontSize: "13.5px" }}><span style={{ color: "#cbd5e1" }}>{plan.interest ? "Interest (12% p.a., reducing)" : "Interest · No Cost EMI"}</span><b style={{ color: plan.interest ? "#fdba74" : "#5eead4" }}>{plan.interest ? `+ ${inr(plan.interest)}` : "₹0"}</b></span>
            <span style={{ display: "flex", justifyContent: "space-between", fontSize: "15px", paddingTop: "10px", borderTop: "1px solid rgba(255,255,255,.18)" }}><span>Final payable</span><b>{inr(plan.total)}</b></span>
            <span style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}><span style={{ color: "#cbd5e1", fontSize: "13.5px" }}>Monthly EMI × {emi}</span><b style={{ fontFamily: "'Space Grotesk', Inter, sans-serif", fontSize: "26px", color: "#5eead4" }}>{inr(plan.emi)}</b></span>
            <span style={{ fontSize: "11.5px", color: "#94a3b8" }}>Rate shown is an example; Finance sets the actual rate.</span>
          </div>
          <div style={{ padding: "16px", borderRadius: "12px", border: "1px solid #e2e8f0", display: "flex", flexDirection: "column", gap: "10px" }}>
            <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".12em", color: "#0b5f58" }}>COMPARE · 18-MONTH NO COST EMI</span>
            <span style={{ display: "flex", justifyContent: "space-between", fontSize: "13.5px" }}><span style={{ color: "#5b6b79" }}>Interest</span><b style={{ color: "#0b7a55" }}>₹0</b></span>
            <span style={{ display: "flex", justifyContent: "space-between", fontSize: "13.5px" }}><span style={{ color: "#5b6b79" }}>Final payable</span><b>₹1,18,000</b></span>
            <span style={{ display: "flex", justifyContent: "space-between", fontSize: "13.5px" }}><span style={{ color: "#5b6b79" }}>Monthly EMI × 18</span><b>₹6,556</b></span>
            <span style={{ padding: "10px", borderRadius: "8px", background: "#fef0e6", color: "#93370d", fontSize: "12.5px" }}>{compareNote}</span>
          </div>
        </div>
        <div className="cr-f3" style={{ marginTop: "16px" }}>
          <div><label className="cr-lbl" htmlFor="eb">EMI bank name</label><input id="eb" className="cr-inp" defaultValue="HDFC Bank" /></div>
          <div><label className="cr-lbl" htmlFor="ea">EMI bank account number</label><input id="ea" className="cr-inp cr-mask" defaultValue="•••• •••• 7319" /></div>
          <div><label className="cr-lbl" htmlFor="ei">EMI bank IFSC</label><input id="ei" className="cr-inp cr-mask" defaultValue="HDFC0001846" /></div>
        </div>
        <label htmlFor="sb" style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "10px", fontSize: "12.5px", color: "#3e4c59" }}><input id="sb" type="checkbox" defaultChecked style={{ accentColor: "#0f766e" }} />Same as bank details in step 4</label>
      </section>

      <div className="cr-cd" style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center", justifyContent: "space-between" }}>
        <label htmlFor="cons" style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "13px", color: "#3e4c59", maxWidth: "620px" }}><input id="cons" type="checkbox" style={{ accentColor: "#0f766e", marginTop: "2px" }} />The candidate agreed to share these details with CLC for admission and fee processing.</label>
        <div className="cr-acts"><button type="button" className="cr-btn">Save draft</button><button type="button" className="cr-btn">Back</button><button type="button" className="cr-btn cr-p">Submit referral</button></div>
      </div>
    </main>
  </div>
  );
}
