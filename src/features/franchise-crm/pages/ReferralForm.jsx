// Refer a candidate — one form for B2C Internship and Training.
// GET /candidates/form-options, POST /candidates (draft or submit), PATCH /candidates/:id,
// POST /candidates/:id/submit, POST /candidates/:id/documents/:kind (files), GET /ifsc/:code.
// Who referred, franchisor, state and district are set by the server from the login.
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import SearchSelect from "../components/SearchSelect";
import {
  useCreateCandidateMutation,
  useDeleteDraftMutation,
  useGetCandidateQuery,
  useGetDraftsQuery,
  useGetFormOptionsQuery,
  useGetEmiOptionsQuery,
  useGetStateDistrictsQuery,
  useGetStatesQuery,
  useLazyLookupIfscQuery,
  useRemoveDocMutation,
  useSubmitCandidateMutation,
  useUpdateCandidateMutation,
  useUploadDocMutation,
} from "../../../store/api/crmApi";
import { DocBadge, ErrorBox, Loading, Page, dateTime, inr, useToast } from "../kit";

const DOCS = [
  ["aadhaarFront", "Aadhaar front"],
  ["aadhaarBack", "Aadhaar back"],
  ["pan", "PAN card"],
];
const EMPTY = {
  name: "", dob: "", gender: "", email: "", phone: "", whatsapp: "", sameWa: true,
  technology: "", program: "", customDuration: false, durationMonths: 12, division: "B2C Internship",
  aadhaar: "", pan: "", panName: "", bankName: "", holder: "", account: "", ifsc: "",
  tenure: 18, emiSameAsBank: true, emiBankName: "", emiAccount: "", emiIfsc: "",
  candidateFee: "", otherCharges: "", consent: false, state: "", district: "",
};
const err = { color: "#b42318", fontSize: "12px", marginTop: "4px" };

function FieldError({ e }) {
  return e ? <div style={err} role="alert">{e}</div> : null;
}

function StepLink({ n, href, title, state }) {
  const done = state === "done";
  const now = state === "now";
  const circle = done
    ? { background: "#0f766e", color: "#fff" }
    : now
      ? { background: "#fff", color: "#0f766e", border: "2px solid #0f766e", boxShadow: "0 0 0 4px #ccebe6" }
      : { background: "#f1f5f9", color: "#5b6b79", border: "2px solid #cfd8e1" };
  return (
    <a href={href} style={{ display: "flex", gap: "10px", alignItems: "center", color: done || now ? "#0f1e2b" : "#3e4c59" }}>
      <i style={{ width: "30px", height: "30px", borderRadius: "50%", display: "grid", placeItems: "center", fontStyle: "normal", fontWeight: 700, flex: "0 0 auto", ...circle }}>{done ? "✓" : n}</i>
      <span style={{ fontSize: "12.5px", fontWeight: now ? 700 : 600, lineHeight: 1.25 }}>
        {title}
        <span className="cr-sm2">{done ? "Done" : now ? "In progress" : "Not started"}</span>
      </span>
    </a>
  );
}

function Secret({ id, label, value, onChange, placeholder, error, hint, inputMode }) {
  const [show, setShow] = useState(false);
  return (
    <div>
      <label className="cr-lbl" htmlFor={id}>{label}</label>
      <div style={{ display: "flex", gap: "8px" }}>
        <input id={id} className={`cr-inp cr-mask${error ? "" : value ? " cr-ok" : ""}`} type={show ? "text" : "password"} autoComplete="off" inputMode={inputMode} value={value} placeholder={placeholder} onChange={onChange} />
        <button type="button" className="cr-btn" aria-label={`${show ? "Hide" : "Show"} ${label}`} onClick={() => setShow((v) => !v)}>{show ? "Hide" : "Show"}</button>
      </div>
      <FieldError e={error} />
      {hint && <div className="cr-hint">{hint}</div>}
    </div>
  );
}

export default function ReferralForm() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const draftId = params.get("draft") || "";
  const { data: opts, error: optsError, refetch } = useGetFormOptionsQuery();
  const { data: drafts } = useGetDraftsQuery();
  const { data: draft } = useGetCandidateQuery(draftId, { skip: !draftId });
  const [create] = useCreateCandidateMutation();
  const [update] = useUpdateCandidateMutation();
  const [submit] = useSubmitCandidateMutation();
  const [removeDraft] = useDeleteDraftMutation();
  const [uploadDoc] = useUploadDocMutation();
  const [removeDoc] = useRemoveDocMutation();
  const [lookupIfsc] = useLazyLookupIfscQuery();
  const toast = useToast();

  const [f, setF] = useState(EMPTY);
  const [id, setId] = useState(draftId);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState("");
  const [savedAt, setSavedAt] = useState(null);
  const [docs, setDocs] = useState({});
  const [uploading, setUploading] = useState({});
  const [ifscInfo, setIfscInfo] = useState("");
  const fileRefs = useRef({});

  // defaults from the options, then from a resumed draft
  useEffect(() => {
    if (!opts) return;
    setF((v) => ({
      ...v,
      technology: v.technology || opts.technologies[0] || "",
      program: v.program || opts.programs[0]?.name || "",
      durationMonths: v.durationMonths || opts.programs[0]?.months || 12,
      tenure: v.tenure || opts.emi.noCostMaxMonths,
      candidateFee: v.candidateFee === "" ? opts.fees.candidateFee : v.candidateFee,
      otherCharges: v.otherCharges === "" ? opts.fees.otherCharges : v.otherCharges,
      state: v.state || opts.referrer.districts?.[0]?.state || "",
      district: v.district || opts.referrer.districts?.[0]?.district || "",
    }));
  }, [opts]);
  useEffect(() => {
    if (!draft) return;
    setId(draft.id);
    setF((v) => ({
      ...v,
      name: draft.name, dob: draft.dob ? String(draft.dob).slice(0, 10) : "", gender: draft.gender, email: draft.email,
      phone: draft.phone, whatsapp: draft.whatsapp, sameWa: !draft.whatsapp || draft.whatsapp === draft.phone,
      technology: draft.technology || v.technology, program: draft.program || v.program, customDuration: draft.customDuration, durationMonths: draft.durationMonths, division: draft.division || v.division,
      aadhaar: draft.identity.aadhaar || "", pan: draft.identity.pan || "", panName: draft.identity.panName || "",
      bankName: draft.bank.bankName || "", holder: draft.bank.holder || "", account: draft.bank.account || "", ifsc: draft.bank.ifsc || "",
      tenure: draft.fees?.tenure || v.tenure, emiSameAsBank: draft.emiBank.sameAsBank !== false, emiBankName: draft.emiBank.bankName || "", emiAccount: draft.emiBank.account || "", emiIfsc: draft.emiBank.ifsc || "",
      candidateFee: draft.fees?.candidateFee ?? v.candidateFee, otherCharges: draft.fees?.otherCharges ?? v.otherCharges, consent: draft.consent,
      state: draft.state || v.state, district: draft.district || v.district,
    }));
    setDocs(draft.docs || {});
    setSavedAt(draft.updatedAt);
  }, [draft]);

  const total = (Number(f.candidateFee) || 0) + (Number(f.otherCharges) || 0);
  const { data: emiAdmin } = useGetEmiOptionsQuery({ total }, { skip: !opts?.fees.editable || !total });
  const emiOptions = (opts?.fees.editable ? emiAdmin?.options : opts?.emi.options) || [];
  const plan = emiOptions.find((o) => o.tenure === Number(f.tenure)) || emiOptions[0];
  const noCost = emiOptions.filter((o) => o.noCost).at(-1);

  const set = (k) => (e) => {
    const v = e?.target ? (e.target.type === "checkbox" ? e.target.checked : e.target.value) : e;
    setF((x) => {
      const next = { ...x, [k]: v };
      if (k === "phone" && x.sameWa) next.whatsapp = v;
      if (k === "sameWa" && v) next.whatsapp = x.phone;
      if (k === "name" && (!x.panName || x.panName === x.name.toUpperCase())) next.panName = String(v).toUpperCase();
      if (k === "name" && (!x.holder || x.holder === x.name.toUpperCase())) next.holder = String(v).toUpperCase();
      if (k === "program") {
        const p = opts?.programs.find((pp) => pp.name === v);
        if (p && !x.customDuration) next.durationMonths = p.months;
      }
      return next;
    });
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  // IFSC → bank + branch hint
  useEffect(() => {
    const code = String(f.ifsc).toUpperCase();
    if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(code)) {
      setIfscInfo("");
      return undefined;
    }
    const t = setTimeout(async () => {
      try {
        const r = await lookupIfsc(code, true).unwrap();
        setIfscInfo(`${r.bank} · ${r.branch}${r.city ? `, ${r.city}` : ""}`);
        setF((x) => (x.bankName ? x : { ...x, bankName: r.bank }));
      } catch {
        setIfscInfo("IFSC not found. Please check it.");
      }
    }, 400);
    return () => clearTimeout(t);
  }, [f.ifsc, lookupIfsc]);

  const body = () => {
    const b = {
      name: f.name, dob: f.dob || null, gender: f.gender, email: f.email, phone: f.phone, whatsapp: f.sameWa ? f.phone : f.whatsapp,
      technology: f.technology, program: f.program, customDuration: f.customDuration, durationMonths: Number(f.durationMonths), division: f.division,
      aadhaar: f.aadhaar, pan: f.pan, panName: f.panName, bankName: f.bankName, holder: f.holder, account: f.account, ifsc: f.ifsc,
      tenure: Number(f.tenure), emiSameAsBank: f.emiSameAsBank, consent: f.consent,
    };
    if (!f.emiSameAsBank) Object.assign(b, { emiBankName: f.emiBankName, emiAccount: f.emiAccount, emiIfsc: f.emiIfsc });
    if (opts?.fees.editable) Object.assign(b, { candidateFee: Number(f.candidateFee), otherCharges: Number(f.otherCharges) });
    if (opts?.referrer.pickDistrict && f.state && f.district) Object.assign(b, { state: f.state, district: f.district });
    return b;
  };

  const saveDraft = async (quiet) => {
    setBusy("draft");
    setErrors({});
    try {
      const r = id ? await update({ id, ...body() }).unwrap() : await create({ ...body(), draft: true }).unwrap();
      setId(r.id);
      setSavedAt(r.updatedAt || new Date().toISOString());
      if (!draftId || draftId !== r.id) setParams({ draft: r.id }, { replace: true });
      if (!quiet) toast.show("Draft saved.");
      return r.id;
    } catch (e) {
      setErrors(e.errors || {});
      toast.error(e);
      return null;
    } finally {
      setBusy("");
    }
  };

  const onFile = async (kind, file) => {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) return toast.error("The file is larger than 5 MB.");
    if (!/\.(jpe?g|png|pdf)$/i.test(file.name)) return toast.error("Upload a JPG, PNG or PDF file.");
    const cid = id || (await saveDraft(true));
    if (!cid) return undefined;
    setUploading((u) => ({ ...u, [kind]: file.name }));
    try {
      await uploadDoc({ id: cid, kind, file }).unwrap();
      setDocs((d) => ({ ...d, [kind]: { status: "Uploaded", name: file.name, size: file.size } }));
      toast.show(`${DOCS.find((d) => d[0] === kind)[1]} uploaded.`);
    } catch (e) {
      toast.error(e);
    } finally {
      setUploading((u) => ({ ...u, [kind]: "" }));
    }
    return undefined;
  };

  const onRemove = async (kind) => {
    try {
      await removeDoc({ id, kind }).unwrap();
      setDocs((d) => ({ ...d, [kind]: { status: "Missing" } }));
    } catch (e) {
      toast.error(e);
    }
  };

  const onSubmit = async () => {
    setBusy("submit");
    setErrors({});
    try {
      const r = id ? await submit({ id, ...body() }).unwrap() : await create(body()).unwrap();
      toast.show(`Referral submitted: ${r.code}`);
      navigate(`/account/candidate/${r.id}`, { replace: true, state: { submitted: r.code } });
    } catch (e) {
      setErrors(e.errors || {});
      toast.error(e);
      const first = Object.keys(e.errors || {})[0];
      if (first) document.getElementById({ dob: "dob", gender: "g1", technology: "tech", account: "acn", holder: "ahn", bankName: "bkn", consent: "cons" }[first] || first)?.focus();
    } finally {
      setBusy("");
    }
  };

  const steps = useMemo(() => {
    const p1 = f.name && f.email && f.phone && f.dob && f.gender;
    const p2 = f.technology && f.program && f.division;
    const p3 = (f.aadhaar && f.pan) && DOCS.every(([k]) => ["Uploaded", "Verified"].includes(docs[k]?.status));
    const p4 = f.bankName && f.holder && f.account && f.ifsc;
    const p5 = f.tenure && f.consent;
    const done = [p1, p2, p3, p4, p5];
    const first = done.findIndex((x) => !x);
    return done.map((d, i) => (d ? "done" : i === first ? "now" : "todo"));
  }, [f, docs]);

  if (optsError) return <Page crumb="Refer a Candidate"><ErrorBox error={optsError} onRetry={refetch} /></Page>;
  if (!opts) return <Page crumb="Refer a Candidate"><Loading rows={8} /></Page>;
  const ref = opts.referrer;
  const roleWord = { franchisor: "Franchisor", franchisee: "Franchisee", collaborator: "Collaborator", student: "Student", admin: "CLC team", superadmin: "CLC team" }[ref.type] || ref.type;

  return (
    <Page crumb={ref.type === "student" ? "Refer a Student" : "Refer a Candidate"} maxWidth="1080px" search={false}>
      <div className="cr-hrow">
        <div>
          <h1 className="cr-ttl">{ref.type === "student" ? "Refer a friend" : "Refer a candidate"}</h1>
          <p className="cr-sub">One form for B2C Internship and Training. Every franchisor, franchisee, collaborator and student with referral access uses it.</p>
        </div>
        <div className="cr-acts">
          {drafts?.length > 0 && (
            <>
              <label htmlFor="drs" className="cr-sr">Open a draft</label>
              <select id="drs" className="cr-sel" value={id} onChange={(e) => { const v = e.target.value; if (v) navigate(`/account/referral-form?draft=${v}`); else { setId(""); setF(EMPTY); setDocs({}); setSavedAt(null); setParams({}, { replace: true }); } }}>
                <option value="">New referral</option>
                {drafts.map((d) => <option key={d.id} value={d.id}>Draft · {d.name} · {dateTime(d.updatedAt)}</option>)}
              </select>
            </>
          )}
          <span className="cr-bdg cr-s-gr" style={{ height: "30px", padding: "0 12px", fontSize: "12px" }}>{savedAt ? `Draft saved ${dateTime(savedAt)}` : "Not saved yet"}</span>
        </div>
      </div>

      <nav aria-label="Form steps" className="cr-cd" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "10px", padding: "14px" }}>
        {["Personal", "Program", "Identity documents", "Bank details", "Fees & EMI"].map((t, i) => <StepLink key={t} n={i + 1} href={`#p${i + 1}`} title={t} state={steps[i]} />)}
      </nav>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center", padding: "12px 14px", borderRadius: "12px", background: "#fff", border: "1px solid #e2e8f0", fontSize: "12.5px", color: "#3e4c59" }}>
        <span><span style={{ color: "#5b6b79" }}>Referred by</span> <b>{ref.name}</b> ({roleWord})</span>
        <span><span style={{ color: "#5b6b79" }}>Franchisor</span> <b>{ref.franchisor || "Not assigned"}</b></span>
        {ref.pickDistrict ? (
          <span style={{ display: "inline-flex", gap: "6px", alignItems: "center" }}>
            <label htmlFor="rd" style={{ color: "#5b6b79" }}>District</label>
            <select id="rd" className="cr-sel" style={{ minHeight: "32px" }} value={`${f.state}|${f.district}`} onChange={(e) => { const [s, d] = e.target.value.split("|"); setF((x) => ({ ...x, state: s, district: d })); }}>
              {!ref.districts.length && <option value="|">{ref.type === "franchisor" ? "No district assigned" : "Choose state & district below"}</option>}
              {ref.districts.map((d) => <option key={`${d.state}|${d.district}`} value={`${d.state}|${d.district}`}>{d.district}, {d.state}</option>)}
            </select>
            <FieldError e={errors.district} />
          </span>
        ) : (
          <span><span style={{ color: "#5b6b79" }}>State / district</span> <b>{[ref.state, ref.district].filter(Boolean).join(" · ") || "Not set — add it in My profile"}</b></span>
        )}
        <span className="cr-lock">Filled from your login</span>
      </div>
      {ref.pickDistrict && !ref.districts.length && ref.type !== "franchisor" && <AdminDistrictPicker f={f} setF={setF} />}

      <section id="p1" className="cr-cd">
        <div className="cr-ch"><h2>1 · Personal information</h2><span className={`cr-bdg ${steps[0] === "done" ? "cr-s-ok" : "cr-s-gr"}`}>{steps[0] === "done" ? "Complete" : "Required"}</span></div>
        <div className="cr-f3">
          <div style={{ gridColumn: "span 2" }}>
            <label className="cr-lbl" htmlFor="name">Candidate name (as per PAN card) *</label>
            <input id="name" className={`cr-inp${f.name && !errors.name ? " cr-ok" : ""}`} value={f.name} onChange={set("name")} style={{ textTransform: "uppercase" }} autoComplete="off" />
            <FieldError e={errors.name} />
            <div className="cr-hint">Capital letters, exactly as printed on PAN.</div>
          </div>
          <div><label className="cr-lbl" htmlFor="dob">Date of birth *</label><input id="dob" type="date" className="cr-inp" value={f.dob} max={new Date().toISOString().slice(0, 10)} onChange={set("dob")} /><FieldError e={errors.dob} /></div>
          <div><label className="cr-lbl" htmlFor="email">Email ID *</label><input id="email" type="email" className="cr-inp" value={f.email} onChange={set("email")} autoComplete="off" /><FieldError e={errors.email} /></div>
          <div><label className="cr-lbl" htmlFor="phone">Phone number *</label><input id="phone" className="cr-inp" inputMode="tel" placeholder="10-digit mobile" value={f.phone} onChange={set("phone")} /><FieldError e={errors.phone} /></div>
          <div>
            <label className="cr-lbl" htmlFor="whatsapp">WhatsApp number *</label>
            <input id="whatsapp" className="cr-inp" inputMode="tel" value={f.sameWa ? f.phone : f.whatsapp} readOnly={f.sameWa} onChange={set("whatsapp")} />
            <label htmlFor="same" style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "6px", fontSize: "12px", color: "#3e4c59" }}><input id="same" type="checkbox" checked={f.sameWa} onChange={set("sameWa")} style={{ accentColor: "#0f766e" }} />Same as phone</label>
            <FieldError e={errors.whatsapp} />
          </div>
        </div>
        <fieldset style={{ border: 0, padding: 0, margin: "14px 0 0" }}>
          <legend className="cr-lbl">Gender *</legend>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {opts.genders.map((g, i) => (
              <label key={g} htmlFor={`g${i + 1}`} className="cr-rc" style={{ display: "flex", gap: "8px", alignItems: "center", padding: "0 14px", minHeight: "40px", borderRadius: "10px", fontSize: "13.5px" }}>
                <input id={`g${i + 1}`} type="radio" name="g" checked={f.gender === g} onChange={() => set("gender")(g)} style={{ accentColor: "#0f766e" }} />{g}
              </label>
            ))}
          </div>
          <FieldError e={errors.gender} />
        </fieldset>
      </section>

      <section id="p2" className="cr-cd">
        <div className="cr-ch"><h2>2 · Internship &amp; program details</h2><span className={`cr-bdg ${steps[1] === "done" ? "cr-s-ok" : "cr-s-gr"}`}>{steps[1] === "done" ? "Complete" : "Required"}</span></div>
        <div className="cr-f2">
          <div>
            <SearchSelect id="tech" label="Internship technology *" options={opts.technologies} value={f.technology} onChange={(v) => set("technology")(v)} placeholder="Search technology…" />
            <FieldError e={errors.technology} />
            <div className="cr-hint">List comes from the CLC internship website.</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div>
              <label className="cr-lbl" htmlFor="program">Program name *</label>
              <select id="program" className="cr-inp" value={f.program} onChange={set("program")}>{opts.programs.map((p) => <option key={p.name}>{p.name}</option>)}</select>
              <FieldError e={errors.program} />
            </div>
            <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
              <legend className="cr-lbl">Program duration *</legend>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px" }}>
                <label htmlFor="d1" className="cr-rc" style={{ display: "flex", gap: "10px", alignItems: "flex-start", padding: "12px", borderRadius: "12px" }}>
                  <input id="d1" type="radio" name="dur" checked={!f.customDuration} onChange={() => setF((x) => ({ ...x, customDuration: false, durationMonths: opts.programs.find((p) => p.name === x.program)?.months || 12 }))} style={{ accentColor: "#0f766e", marginTop: "2px" }} />
                  <span><b style={{ fontSize: "13.5px" }}>{opts.programs.find((p) => p.name === f.program)?.months || 12} months</b><span className="cr-sm2">Default for this program</span></span>
                </label>
                <label htmlFor="d2" className="cr-rc" style={{ display: "flex", gap: "10px", alignItems: "flex-start", padding: "12px", borderRadius: "12px" }}>
                  <input id="d2" type="radio" name="dur" checked={f.customDuration} onChange={() => setF((x) => ({ ...x, customDuration: true, durationMonths: opts.customDurations[0] }))} style={{ accentColor: "#0f766e", marginTop: "2px" }} />
                  <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <b style={{ fontSize: "13.5px" }}>Custom</b>
                    {f.customDuration ? (
                      <select aria-label="Custom duration" className="cr-sel" style={{ minHeight: "30px" }} value={f.durationMonths} onChange={set("durationMonths")}>{opts.customDurations.map((m) => <option key={m} value={m}>{m} months</option>)}</select>
                    ) : (
                      <span className="cr-sm2">{opts.customDurations.join(", ")} months</span>
                    )}
                  </span>
                </label>
              </div>
              <FieldError e={errors.durationMonths} />
            </fieldset>
            <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
              <legend className="cr-lbl">Division *</legend>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px" }}>
                {opts.divisions.map((dv, i) => (
                  <label key={dv} htmlFor={`v${i + 1}`} className="cr-rc" style={{ display: "flex", gap: "10px", alignItems: "center", padding: "0 12px", minHeight: "44px", borderRadius: "12px", fontSize: "13.5px", fontWeight: 600 }}>
                    <input id={`v${i + 1}`} type="radio" name="div" checked={f.division === dv} onChange={() => set("division")(dv)} style={{ accentColor: "#0f766e" }} />{dv}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        </div>
      </section>

      <section id="p3" className="cr-cd" style={steps[2] === "now" ? { borderColor: "#99e0d6", boxShadow: "0 0 0 3px #e6f4f2" } : undefined}>
        <div className="cr-ch"><h2>3 · Identity verification documents</h2><span className="cr-lock">Encrypted · masked after saving</span></div>
        <div className="cr-f2">
          <Secret id="aadhaar" label="Aadhaar number *" value={f.aadhaar} onChange={set("aadhaar")} inputMode="numeric" placeholder="12 digits" error={errors.aadhaar} hint="Only the last 4 digits are visible after saving." />
          <div>
            <Secret id="pan" label="PAN card number *" value={f.pan} onChange={(e) => set("pan")({ target: { value: e.target.value.toUpperCase(), type: "text" } })} placeholder="ABCDE1234F" error={errors.pan} />
            <label className="cr-lbl" htmlFor="panName" style={{ marginTop: "10px" }}>Name on PAN (update / correct)</label>
            <input id="panName" className="cr-inp" value={f.panName} onChange={(e) => set("panName")({ target: { value: e.target.value.toUpperCase(), type: "text" } })} />
            <div className="cr-hint">{f.panName && f.name && f.panName !== f.name.toUpperCase() ? "Differs from the candidate name — check before submitting." : "Matches the candidate name."}</div>
          </div>
        </div>
        <div className="cr-g3" style={{ marginTop: "16px", gap: "14px" }}>
          {DOCS.map(([kind, label]) => {
            const d = docs[kind] || { status: "Missing" };
            const up = uploading[kind];
            const has = ["Uploaded", "Verified"].includes(d.status);
            return (
              <div key={kind} style={{ border: "1px solid #e2e8f0", borderRadius: "12px", overflow: "hidden" }}>
                <div style={{ height: "110px", background: up ? "#f8fafc" : has ? "repeating-linear-gradient(135deg,#eef2f6 0 10px,#f8fafc 10px 20px)" : "#f8fafc", display: "grid", placeItems: "center", fontSize: "12px", color: "#3e4c59", fontWeight: 600, textAlign: "center", padding: "0 10px" }}>
                  {up ? `Uploading ${up}…` : has ? `${label} · stored encrypted` : "No file yet"}
                </div>
                <div style={{ padding: "10px 12px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}><b style={{ fontSize: "13px" }}>{label}</b><DocBadge status={up ? "Uploaded" : d.status} /></span>
                  {(d.name || d.reason) && <span className="cr-sm2">{d.reason ? `Rejected: ${d.reason}` : `${d.name}${d.size ? ` · ${(d.size / 1048576).toFixed(1)} MB` : ""}`}</span>}
                  <input ref={(el) => (fileRefs.current[kind] = el)} id={`file-${kind}`} type="file" accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf" className="cr-sr" onChange={(e) => { onFile(kind, e.target.files?.[0]); e.target.value = ""; }} />
                  <span style={{ display: "flex", gap: "8px" }}>
                    <button type="button" className="cr-btn cr-sm" disabled={Boolean(up) || d.status === "Verified"} onClick={() => fileRefs.current[kind]?.click()}>{has ? "Replace" : "Upload"}</button>
                    {has && d.status !== "Verified" && <button type="button" className="cr-btn cr-sm" style={{ color: "#b42318" }} onClick={() => onRemove(kind)}>Remove</button>}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        <p className="cr-hint" style={{ marginTop: "10px" }}>JPG, PNG or PDF, up to 5 MB each. Photos must show all four corners. Uploading saves a draft first.</p>
      </section>

      <section id="p4" className="cr-cd">
        <div className="cr-ch"><h2>4 · Bank details</h2><span className={`cr-bdg ${steps[3] === "done" ? "cr-s-ok" : "cr-s-gr"}`}>{steps[3] === "done" ? (f.holder && f.panName && f.holder === f.panName ? "Name matches PAN" : "Complete") : "Required"}</span></div>
        <div className="cr-f2">
          <div><label className="cr-lbl" htmlFor="bkn">Bank name *</label><input id="bkn" className="cr-inp" value={f.bankName} onChange={set("bankName")} /><FieldError e={errors.bankName} /></div>
          <div><label className="cr-lbl" htmlFor="ahn">Account holder name *</label><input id="ahn" className={`cr-inp${f.holder && f.holder === f.panName ? " cr-ok" : ""}`} value={f.holder} onChange={(e) => set("holder")({ target: { value: e.target.value.toUpperCase(), type: "text" } })} /><FieldError e={errors.holder} /></div>
          <Secret id="acn" label="Bank account number *" value={f.account} onChange={set("account")} inputMode="numeric" error={errors.account} />
          <div><label className="cr-lbl" htmlFor="ifsc">IFSC code *</label><input id="ifsc" className={`cr-inp cr-mask${ifscInfo && !ifscInfo.includes("not found") ? " cr-ok" : ""}`} value={f.ifsc} onChange={(e) => set("ifsc")({ target: { value: e.target.value.toUpperCase(), type: "text" } })} maxLength={11} /><FieldError e={errors.ifsc} /><div className="cr-hint">{ifscInfo || "Bank and branch appear from the IFSC."}</div></div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "14px", padding: "12px", borderRadius: "10px", background: "#e8eefd", color: "#1e3a8a", fontSize: "13px" }}>The verification team checks the bank details against PAN after you submit.</div>
      </section>

      <section id="p5" className="cr-cd">
        <div className="cr-ch"><h2>5 · Fees &amp; payment details</h2><span>{f.program} · {f.durationMonths} months</span></div>
        <div className="cr-f3">
          <div><label className="cr-lbl" htmlFor="cf">Candidate fees</label><input id="cf" className={`cr-inp cr-num${opts.fees.editable ? "" : " cr-ro"}`} readOnly={!opts.fees.editable} inputMode="numeric" value={opts.fees.editable ? f.candidateFee : inr(f.candidateFee)} onChange={set("candidateFee")} /></div>
          <div><label className="cr-lbl" htmlFor="oc">Other charges (kit, exam)</label><input id="oc" className={`cr-inp cr-num${opts.fees.editable ? "" : " cr-ro"}`} readOnly={!opts.fees.editable} inputMode="numeric" value={opts.fees.editable ? f.otherCharges : inr(f.otherCharges)} onChange={set("otherCharges")} /></div>
          <div><label className="cr-lbl" htmlFor="tf">Total fees</label><input id="tf" className="cr-inp cr-ro cr-num" value={inr(total)} readOnly /></div>
        </div>
        {!opts.fees.editable && <p className="cr-hint">Fees are set by CLC finance.</p>}
        <fieldset style={{ border: 0, padding: 0, margin: "16px 0 0" }}>
          <legend className="cr-lbl">EMI tenure</legend>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "10px" }}>
            {emiOptions.map((o) => {
              const longestFree = o.noCost && o.tenure === noCost?.tenure;
              return (
                <label key={o.tenure} htmlFor={`e${o.tenure}`} className={`cr-rc cr-rc-ring${longestFree ? " cr-rc-rec" : ""}`} style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "10px 12px", borderRadius: "12px" }}>
                  <span style={{ display: "flex", gap: "8px", alignItems: "center" }}><input id={`e${o.tenure}`} type="radio" name="emi" checked={Number(f.tenure) === o.tenure} onChange={() => set("tenure")(o.tenure)} style={{ accentColor: "#0f766e" }} /><b style={{ fontSize: "13.5px" }}>{o.tenure} months</b></span>
                  <span className="cr-sm2" style={longestFree ? { color: "#0b7a55", fontWeight: 700 } : !o.noCost ? { color: "#b54708", fontWeight: 700 } : undefined}>{inr(o.emi)} / mo · {longestFree ? "No Cost EMI" : o.noCost ? "no cost" : "interest added"}</span>
                </label>
              );
            })}
          </div>
          <FieldError e={errors.tenure} />
        </fieldset>
        {plan && (
          <div className="cr-g2" style={{ marginTop: "16px", gap: "14px" }}>
            <div style={{ padding: "16px", borderRadius: "12px", background: "#0b2230", color: "#ffffff", display: "flex", flexDirection: "column", gap: "10px" }}>
              <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: ".12em", color: "#5eead4" }}>{plan.tenure}-MONTH EMI · BREAKDOWN</span>
              <span style={{ display: "flex", justifyContent: "space-between", fontSize: "13.5px" }}><span style={{ color: "#cbd5e1" }}>Total fees</span><b>{inr(plan.total)}</b></span>
              <span style={{ display: "flex", justifyContent: "space-between", fontSize: "13.5px" }}><span style={{ color: "#cbd5e1" }}>{plan.interest ? `Interest (${plan.rate}% p.a., reducing)` : "Interest · No Cost EMI"}</span><b style={{ color: plan.interest ? "#fdba74" : "#5eead4" }}>{plan.interest ? `+ ${inr(plan.interest)}` : "₹0"}</b></span>
              <span style={{ display: "flex", justifyContent: "space-between", fontSize: "15px", paddingTop: "10px", borderTop: "1px solid rgba(255,255,255,.18)" }}><span>Final payable</span><b>{inr(plan.finalPayable)}</b></span>
              <span style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}><span style={{ color: "#cbd5e1", fontSize: "13.5px" }}>Monthly EMI × {plan.tenure}</span><b style={{ fontFamily: "'Space Grotesk', Inter, sans-serif", fontSize: "26px", color: "#5eead4" }}>{inr(plan.emi)}</b></span>
              <span style={{ fontSize: "11.5px", color: "#94a3b8" }}>Up to {opts.emi.noCostMaxMonths} months is No Cost EMI. The rate is set by CLC finance.</span>
            </div>
            {noCost && (
              <div style={{ padding: "16px", borderRadius: "12px", border: "1px solid #e2e8f0", display: "flex", flexDirection: "column", gap: "10px" }}>
                <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: ".12em", color: "#0b5f58" }}>COMPARE · {noCost.tenure}-MONTH NO COST EMI</span>
                <span style={{ display: "flex", justifyContent: "space-between", fontSize: "13.5px" }}><span style={{ color: "#5b6b79" }}>Interest</span><b style={{ color: "#0b7a55" }}>₹0</b></span>
                <span style={{ display: "flex", justifyContent: "space-between", fontSize: "13.5px" }}><span style={{ color: "#5b6b79" }}>Final payable</span><b>{inr(noCost.finalPayable)}</b></span>
                <span style={{ display: "flex", justifyContent: "space-between", fontSize: "13.5px" }}><span style={{ color: "#5b6b79" }}>Monthly EMI × {noCost.tenure}</span><b>{inr(noCost.emi)}</b></span>
                <span style={{ padding: "10px", borderRadius: "8px", background: "#fef0e6", color: "#93370d", fontSize: "12.5px" }}>
                  {plan.tenure > noCost.tenure
                    ? `${plan.tenure} months costs ${inr(plan.interest)} more but lowers each EMI by ${inr(noCost.emi - plan.emi)}.`
                    : plan.tenure === noCost.tenure
                      ? `${noCost.tenure} months is the longest No Cost EMI: no interest at all.`
                      : `${noCost.tenure} months lowers each EMI by ${inr(plan.emi - noCost.emi)} and still costs nothing extra.`}
                </span>
              </div>
            )}
          </div>
        )}
        <label htmlFor="sb" style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "14px", fontSize: "12.5px", color: "#3e4c59" }}><input id="sb" type="checkbox" checked={f.emiSameAsBank} onChange={set("emiSameAsBank")} style={{ accentColor: "#0f766e" }} />EMI bank is the same as the bank details in step 4</label>
        {!f.emiSameAsBank && (
          <div className="cr-f3" style={{ marginTop: "12px" }}>
            <div><label className="cr-lbl" htmlFor="eb">EMI bank name</label><input id="eb" className="cr-inp" value={f.emiBankName} onChange={set("emiBankName")} /></div>
            <Secret id="ea" label="EMI bank account number" value={f.emiAccount} onChange={set("emiAccount")} inputMode="numeric" error={errors.emiAccount} />
            <div><label className="cr-lbl" htmlFor="ei">EMI bank IFSC</label><input id="ei" className="cr-inp cr-mask" value={f.emiIfsc} onChange={(e) => set("emiIfsc")({ target: { value: e.target.value.toUpperCase(), type: "text" } })} /><FieldError e={errors.emiIfsc} /></div>
          </div>
        )}
      </section>

      <div className="cr-cd" style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <label htmlFor="cons" style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "13px", color: "#3e4c59", maxWidth: "620px" }}><input id="cons" type="checkbox" checked={f.consent} onChange={set("consent")} style={{ accentColor: "#0f766e", marginTop: "2px" }} />The candidate agreed to share these details with CLC for admission and fee processing.</label>
          <FieldError e={errors.consent} />
        </div>
        <div className="cr-acts">
          <button type="button" className="cr-btn" disabled={Boolean(busy)} onClick={() => saveDraft(false)}>{busy === "draft" ? "Saving…" : "Save draft"}</button>
          {id && (
            <button
              type="button"
              className="cr-btn"
              style={{ color: "#b42318" }}
              disabled={Boolean(busy)}
              onClick={async () => {
                if (!window.confirm("Delete this draft?")) return;
                try {
                  await removeDraft(id).unwrap();
                  setId("");
                  setF(EMPTY);
                  setDocs({});
                  setSavedAt(null);
                  setParams({}, { replace: true });
                  toast.show("Draft deleted.");
                } catch (e) {
                  toast.error(e);
                }
              }}
            >
              Delete draft
            </button>
          )}
          <Link to="/account" className="cr-btn">Back</Link>
          <button type="button" className="cr-btn cr-p" disabled={Boolean(busy)} onClick={onSubmit}>{busy === "submit" ? "Submitting…" : "Submit referral"}</button>
        </div>
      </div>
      {Object.values(errors).some(Boolean) && <ErrorBox error={`Please fix: ${Object.values(errors).filter(Boolean).join(" · ")}`} />}
      {toast.node}
    </Page>
  );
}

/** Admins (no districts of their own) choose any state + district. */
function AdminDistrictPicker({ f, setF }) {
  const { data: states } = useGetStatesQuery();
  const { data: districts } = useGetStateDistrictsQuery(f.state, { skip: !f.state });
  return (
    <div className="cr-cd" style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}>
      <label className="cr-lbl" htmlFor="ast" style={{ margin: 0 }}>Candidate's state</label>
      <select id="ast" className="cr-sel" value={f.state} onChange={(e) => setF((x) => ({ ...x, state: e.target.value, district: "" }))}><option value="">Choose state</option>{(states || []).map((s) => <option key={s.state}>{s.state}</option>)}</select>
      <label className="cr-lbl" htmlFor="adi" style={{ margin: 0 }}>District</label>
      <select id="adi" className="cr-sel" value={f.district} disabled={!f.state} onChange={(e) => setF((x) => ({ ...x, district: e.target.value }))}><option value="">Choose district</option>{(districts || []).map((d) => <option key={d}>{d}</option>)}</select>
      <span className="cr-hint">The district's franchisor gets the referral.</span>
    </div>
  );
}
