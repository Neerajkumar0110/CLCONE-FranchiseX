// Settings (admins read, Super Admin edits) — GET/PATCH /settings
import { useEffect, useState } from "react";
import { useGetSettingsQuery, useUpdateSettingsMutation } from "../../../store/api/crmApi";
import { ErrorBox, Head, Loading, Page, useToast } from "../kit";

export default function Settings() {
  const { data: s, error, refetch } = useGetSettingsQuery();
  const [save, { isLoading }] = useUpdateSettingsMutation();
  const [f, setF] = useState(null);
  const [errors, setErrors] = useState({});
  const toast = useToast();
  useEffect(() => {
    if (!s) return;
    setF({
      candidateFee: s.fees.candidateFee, otherCharges: s.fees.otherCharges, noCostMaxMonths: s.emi.noCostMaxMonths, interestRate: s.emi.interestRate,
      tenures: s.emi.tenures.join(", "), collaborator: s.incentives.collaborator, student: s.incentives.student, payoutDay: s.incentives.payoutDay,
      franchisor: s.commission.franchisor, franchisee: s.commission.franchisee, technologies: s.technologies.join("\n"),
      programs: s.programs.map((p) => `${p.name} | ${p.months}`).join("\n"),
    });
  }, [s]);
  if (error) return <Page crumb="Settings"><ErrorBox error={error} onRetry={refetch} /></Page>;
  if (!s || !f) return <Page crumb="Settings"><Loading rows={8} /></Page>;
  const ro = !s.canEdit;
  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value }));
  const field = (k, label, hint, props = {}) => (
    <div>
      <label className="cr-lbl" htmlFor={k}>{label}</label>
      <input id={k} className={`cr-inp${ro ? " cr-ro" : ""}`} readOnly={ro} value={f[k]} onChange={set(k)} {...props} />
      {(errors[hint?.key] || hint?.text) && <div className="cr-hint" style={errors[hint?.key] ? { color: "#b42318" } : undefined}>{errors[hint?.key] || hint?.text}</div>}
    </div>
  );
  const onSave = async () => {
    setErrors({});
    try {
      await save({
        fees: { candidateFee: Number(f.candidateFee), otherCharges: Number(f.otherCharges) },
        emi: { noCostMaxMonths: Number(f.noCostMaxMonths), interestRate: Number(f.interestRate), tenures: f.tenures.split(/[,\s]+/).filter(Boolean).map(Number) },
        incentives: { collaborator: Number(f.collaborator), student: Number(f.student), payoutDay: Number(f.payoutDay) },
        commission: { franchisor: Number(f.franchisor), franchisee: Number(f.franchisee) },
        technologies: f.technologies.split("\n").map((x) => x.trim()).filter(Boolean),
        programs: f.programs.split("\n").map((l) => { const [name, months] = l.split("|"); return { name: (name || "").trim(), months: Number(months) }; }).filter((p) => p.name),
      }).unwrap();
      toast.show("Settings saved. New referrals use them; existing referrals keep their fees.");
    } catch (e) {
      setErrors(e.errors || {});
      toast.error(e);
    }
  };
  return (
    <Page crumb="Settings" search={false}>
      <Head title="Settings" sub={ro ? "Only a Super Admin can change these." : "Fees, EMI rules, incentives and programs. Confirm amounts with CLC finance before saving."}>
        {!ro && <button type="button" className="cr-btn cr-p" disabled={isLoading} onClick={onSave}>{isLoading ? "Saving…" : "Save settings"}</button>}
      </Head>
      <section className="cr-cd">
        <div className="cr-ch"><h2>Fees</h2></div>
        <div className="cr-f3">
          {field("candidateFee", "Candidate fee (₹)", { key: "fees.candidateFee" }, { inputMode: "numeric" })}
          {field("otherCharges", "Other charges (₹)", { key: "fees.otherCharges", text: "Kit + exam" }, { inputMode: "numeric" })}
        </div>
      </section>
      <section className="cr-cd">
        <div className="cr-ch"><h2>EMI rules</h2></div>
        <div className="cr-f3">
          {field("noCostMaxMonths", "No Cost EMI up to (months)", { key: "emi.noCostMaxMonths" }, { inputMode: "numeric" })}
          {field("interestRate", "Interest beyond that (% p.a., reducing)", { key: "emi.interestRate" }, { inputMode: "decimal" })}
          {field("tenures", "Tenures offered (months)", { key: "emi.tenures", text: "Comma separated, e.g. 6, 12, 18, 24, 36" })}
        </div>
      </section>
      <section className="cr-cd">
        <div className="cr-ch"><h2>Referral incentives &amp; commission</h2></div>
        <div className="cr-f3">
          {field("collaborator", "Collaborator, per admission (₹)", { key: "incentives.collaborator" }, { inputMode: "numeric" })}
          {field("student", "Student, after first fee (₹)", { key: "incentives.student" }, { inputMode: "numeric" })}
          {field("payoutDay", "Payout day of month", { key: "incentives.payoutDay" }, { inputMode: "numeric" })}
          {field("franchisor", "Franchisor commission (% of fees)", { key: "commission.franchisor", text: "0 = not set" }, { inputMode: "decimal" })}
          {field("franchisee", "Franchisee commission (% of fees)", { key: "commission.franchisee", text: "0 = not set" }, { inputMode: "decimal" })}
        </div>
      </section>
      <div className="cr-g2">
        <section className="cr-cd">
          <div className="cr-ch"><h2>Internship technologies</h2><span>One per line</span></div>
          <label htmlFor="tech" className="cr-sr">Technologies</label>
          <textarea id="tech" className={`cr-inp${ro ? " cr-ro" : ""}`} readOnly={ro} rows={8} style={{ padding: "10px 12px" }} value={f.technologies} onChange={set("technologies")} />
          {errors.technologies && <div className="cr-hint" style={{ color: "#b42318" }}>{errors.technologies}</div>}
        </section>
        <section className="cr-cd">
          <div className="cr-ch"><h2>Programs</h2><span>“Name | months” per line</span></div>
          <label htmlFor="prog" className="cr-sr">Programs</label>
          <textarea id="prog" className={`cr-inp${ro ? " cr-ro" : ""}`} readOnly={ro} rows={8} style={{ padding: "10px 12px" }} value={f.programs} onChange={set("programs")} />
          {errors.programs && <div className="cr-hint" style={{ color: "#b42318" }}>{errors.programs}</div>}
        </section>
      </div>
      {toast.node}
    </Page>
  );
}
