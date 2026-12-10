// Generated from the approved design (CLC Franchise & Referral, Phase 1 UI).
// Sample data only — no API calls.
import { useState } from "react";
import UserMenu from "../components/UserMenu";

const ROWS0 = [{"show":"paid"},{"show":"paid"},{"show":"due"},{"show":"due"},{"show":"due"}];

export default function FeesEmi() {
  const [f, setF] = useState({"show":""});
  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value }));
  const keep0 = (r) => (!f.show || r.show === f.show);
  return (
    <div className="cr-mn">
    <header className="cr-tb">
      <nav className="cr-bc" aria-label="Breadcrumb">Franchise &amp; Referral / Fees &amp; EMI / <b>Pooja Chouhan</b></nav>
      <div className="cr-srch"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5b6b79" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg><label htmlFor="s10" className="cr-sr">Search</label><input id="s10" placeholder="Search candidate…" /></div>
      <span className="cr-role">Finance · All India</span>
      <UserMenu initials="FN" />
    </header>
    <main className="cr-pg">
      <div className="cr-hrow">
        <div><h1 className="cr-ttl">Pooja Chouhan — fees &amp; EMI</h1><p className="cr-sub"><span className="cr-mask">CLC-R-24501</span> · Generative AI &amp; LLMs · InternX-AI Elite (12 months) · referred by Vijay Nagar Franchise</p></div>
        <div className="cr-acts"><button type="button" className="cr-btn">Send payment link</button><button type="button" className="cr-btn">Download statement</button><button type="button" className="cr-btn cr-p">Record payment</button></div>
      </div>

      <div className="cr-k">
        <div className="cr-kp"><span className="cr-kl">Candidate fees</span><span className="cr-kv">₹1,10,000</span><span className="cr-kd cr-n">Program fee</span></div>
        <div className="cr-kp"><span className="cr-kl">Other charges</span><span className="cr-kv">₹8,000</span><span className="cr-kd cr-n">Kit + exam</span></div>
        <div className="cr-kp"><span className="cr-kl">Total fees</span><span className="cr-kv">₹1,18,000</span><span className="cr-kd cr-n">Before interest</span></div>
        <div className="cr-kp"><span className="cr-kl">Interest added</span><span className="cr-kv">₹15,312</span><span className="cr-kd cr-w">24 months &gt; 18</span></div>
        <div className="cr-kp"><span className="cr-kl">Final payable</span><span className="cr-kv">₹1,33,312</span><span className="cr-kd cr-n">24 × ₹5,555</span></div>
        <div className="cr-kp"><span className="cr-kl">Outstanding</span><span className="cr-kv">₹1,22,202</span><span className="cr-kd">2 EMIs paid · ₹11,110</span></div>
      </div>

      <div className="cr-gx">
        <section className="cr-cd">
          <div className="cr-ch"><h2>EMI tenure options</h2><span>Total fees ₹1,18,000 · interest 12% p.a. reducing (example rate)</span></div>
          <div className="cr-tw">
            <table className="cr-tbl" style={{ minWidth: "620px" }}>
              <thead><tr><th scope="col" style={{ width: "20%" }}>Tenure</th><th scope="col" style={{ width: "20%" }}>Type</th><th scope="col" style={{ width: "20%" }} className="cr-num">Interest</th><th scope="col" style={{ width: "20%" }} className="cr-num">Final payable</th><th scope="col" style={{ width: "20%" }} className="cr-num">Monthly EMI</th></tr></thead>
              <tbody>
                <tr><td>6 months</td><td><span className="cr-bdg cr-s-ok">No Cost</span></td><td className="cr-num">₹0</td><td className="cr-num">₹1,18,000</td><td className="cr-num">₹19,667</td></tr>
                <tr><td>12 months</td><td><span className="cr-bdg cr-s-ok">No Cost</span></td><td className="cr-num">₹0</td><td className="cr-num">₹1,18,000</td><td className="cr-num">₹9,833</td></tr>
                <tr><td><b>18 months</b></td><td><span className="cr-bdg cr-s-ok">No Cost · longest</span></td><td className="cr-num">₹0</td><td className="cr-num">₹1,18,000</td><td className="cr-num">₹6,556</td></tr>
                <tr><td style={{ background: "#f3fbf8" }}><b>24 months</b><span className="cr-sm2">Pooja's plan</span></td><td style={{ background: "#f3fbf8" }}><span className="cr-bdg cr-s-rev">Interest</span></td><td className="cr-num" style={{ background: "#f3fbf8" }}><b>₹15,312</b></td><td className="cr-num" style={{ background: "#f3fbf8" }}><b>₹1,33,312</b></td><td className="cr-num" style={{ background: "#f3fbf8" }}><b>₹5,555</b></td></tr>
                <tr><td>36 months</td><td><span className="cr-bdg cr-s-rev">Interest</span></td><td className="cr-num">₹23,094</td><td className="cr-num">₹1,41,094</td><td className="cr-num">₹3,919</td></tr>
              </tbody>
            </table>
          </div>
          <p className="cr-hint" style={{ marginTop: "10px" }}>Rule: up to 18 months is No Cost EMI. Beyond 18 months interest is added on the reducing balance and shown before the candidate confirms.</p>
        </section>
        <section className="cr-cd" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <div className="cr-ch" style={{ margin: "0" }}><h2>Payment progress</h2><span>2 of 24 EMIs</span></div>
          <span style={{ display: "block", height: "10px", borderRadius: "5px", background: "#eef2f6" }}><span style={{ display: "block", width: "8.3%", height: "10px", borderRadius: "5px", background: "#0f766e" }}></span></span>
          <div className="cr-kv2"><span>Paid</span><b style={{ color: "#0b7a55" }}>₹11,110</b></div>
          <div className="cr-kv2"><span>Next EMI</span><b>₹5,555 · 14 Dec 2026</b></div>
          <div className="cr-kv2"><span>Auto-debit bank</span><b className="cr-mask">HDFC ••••7319</b></div>
          <div className="cr-kv2"><span>IFSC</span><b className="cr-mask">HDFC0001846</b></div>
          <div className="cr-kv2"><span>Mandate</span><span className="cr-bdg cr-s-ok">Active</span></div>
        </section>
      </div>

      <section className="cr-cd">
        <div className="cr-ch"><h2>EMI schedule</h2><div className="cr-acts"><label htmlFor="sf" className="cr-sr">Show</label><select id="sf" className="cr-sel" value={f.show} onChange={set("show")}><option value="">All 24 instalments</option><option value="due">Due</option><option value="paid">Paid</option></select></div></div>
        <div className="cr-tw">
          <table className="cr-tbl">
            <thead><tr><th scope="col" style={{ width: "8%" }}>#</th><th scope="col" style={{ width: "16%" }}>Due date</th><th scope="col" style={{ width: "15%" }} className="cr-num">EMI</th><th scope="col" style={{ width: "15%" }} className="cr-num">Principal</th><th scope="col" style={{ width: "14%" }} className="cr-num">Interest</th><th scope="col" style={{ width: "16%" }} className="cr-num">Balance after</th><th scope="col" style={{ width: "16%" }}>Status</th></tr></thead>
            <tbody>
              <tr hidden={!keep0(ROWS0[0])}><td>1</td><td>14 Oct 2026</td><td className="cr-num">₹5,555</td><td className="cr-num">₹4,375</td><td className="cr-num">₹1,180</td><td className="cr-num">₹1,13,625</td><td><span className="cr-bdg cr-s-ok">Paid 14 Oct</span></td></tr>
              <tr hidden={!keep0(ROWS0[1])}><td>2</td><td>14 Nov 2026</td><td className="cr-num">₹5,555</td><td className="cr-num">₹4,419</td><td className="cr-num">₹1,136</td><td className="cr-num">₹1,09,206</td><td><span className="cr-bdg cr-s-ok">Paid 13 Nov</span></td></tr>
              <tr hidden={!keep0(ROWS0[2])}><td><b>3</b></td><td><b>14 Dec 2026</b></td><td className="cr-num"><b>₹5,555</b></td><td className="cr-num">₹4,463</td><td className="cr-num">₹1,092</td><td className="cr-num">₹1,04,744</td><td><span className="cr-bdg cr-s-rev">Due in 4 days</span></td></tr>
              <tr hidden={!keep0(ROWS0[3])}><td>4</td><td>14 Jan 2027</td><td className="cr-num">₹5,555</td><td className="cr-num">₹4,508</td><td className="cr-num">₹1,047</td><td className="cr-num">₹1,00,237</td><td><span className="cr-bdg cr-s-gr">Upcoming</span></td></tr>
              <tr hidden={!keep0(ROWS0[4])}><td>5</td><td>14 Feb 2027</td><td className="cr-num">₹5,555</td><td className="cr-num">₹4,553</td><td className="cr-num">₹1,002</td><td className="cr-num">₹95,685</td><td><span className="cr-bdg cr-s-gr">Upcoming</span></td></tr>
              {!ROWS0.some(keep0) && <tr><td colSpan={7} style={{ padding: "22px 12px", textAlign: "center", color: "#5b6b79" }}>No records match these filters.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="cr-pgn"><span>Showing 1–5 of 24</span><div style={{ display: "flex", gap: "6px" }}><button type="button" className="cr-pgb" aria-label="Previous page">‹</button><button type="button" className="cr-pgb cr-on" aria-current="page">1</button><button type="button" className="cr-pgb">2</button><button type="button" className="cr-pgb">…</button><button type="button" className="cr-pgb">5</button><button type="button" className="cr-pgb" aria-label="Next page">›</button></div></div>
      </section>
    </main>
  </div>
  );
}
