// State & District Allocation — GET /districts/overview, GET /districts, POST /districts/:id/assign (admin),
// DELETE /districts/:id/assign, PATCH /districts/:id, POST /districts. Franchisors see their own state read-only.
import { useEffect, useState } from "react";
import {
  useAssignDistrictMutation,
  useCreateDistrictMutation,
  useGetDistrictFranchiseesQuery,
  useGetDistrictOverviewQuery,
  useGetDistrictsQuery,
  useGetFranchisorOptionsQuery,
  useUnassignDistrictMutation,
  useUpdateDistrictMutation,
} from "../../../store/api/crmApi";
import { Badge, Empty, ErrorBox, Head, Kpi, Loading, Modal, Page, Pager, num, pct, query, useDownload, useToast } from "../kit";

function tileStyle(t) {
  const base = { display: "grid", placeItems: "center", minHeight: "44px", padding: "4px", borderRadius: "8px", fontSize: "11px", fontWeight: 600, textAlign: "center", lineHeight: 1.2, cursor: "pointer" };
  if (!t.franchisorId) return { ...base, background: "#ffffff", border: "1.5px dashed #b54708", color: "#93370d" };
  return { ...base, background: t.color, color: "#ffffff", boxShadow: t.mine ? "0 0 0 3px #ccebe6" : undefined };
}

function AssignPanel({ d, state, canManage, onClose, toast }) {
  const [q, setQ] = useState(d.franchisor || "");
  const [pick, setPick] = useState(d.franchisorId || "");
  const [eff, setEff] = useState(d.effectiveFrom ? String(d.effectiveFrom).slice(0, 10) : new Date().toISOString().slice(0, 10));
  const [target, setTarget] = useState(String(d.admissionTarget || ""));
  const [mapped, setMapped] = useState([]);
  const { data: opts } = useGetFranchisorOptionsQuery({ q, state }, { skip: !canManage });
  const { data: frs } = useGetDistrictFranchiseesQuery(d.id);
  const [assign, { isLoading }] = useAssignDistrictMutation();
  const [unassign] = useUnassignDistrictMutation();
  const [updateD] = useUpdateDistrictMutation();
  useEffect(() => setMapped((frs || []).filter((f) => f.franchisorId === d.franchisorId && d.franchisorId).map((f) => f.id)), [frs, d.franchisorId]);
  const chosen = opts?.find((o) => o.id === pick);
  const save = async () => {
    const replace = d.franchisorId && d.franchisorId !== pick;
    if (replace && !window.confirm(`${d.name} belongs to ${d.franchisor}. Move it to ${chosen?.name || "the new franchisor"}? Past referrals keep their owner.`)) return;
    try {
      const r = await assign({ id: d.id, franchisorId: pick, effectiveFrom: eff, admissionTarget: target, franchiseeIds: mapped, replace: Boolean(replace) }).unwrap();
      const prev = d.franchisorId;
      toast.show(`${d.name} assigned to ${r.franchisor}.`, {
        action: {
          label: "Undo",
          run: async () => {
            try {
              if (prev) await assign({ id: d.id, franchisorId: prev, replace: true }).unwrap();
              else await unassign(d.id).unwrap();
              toast.show(`${d.name} change undone.`);
            } catch (e) {
              toast.error(e);
            }
          },
        },
        ms: 9000,
      });
      onClose();
    } catch (e) {
      toast.error(e);
    }
  };
  if (!canManage) {
    return (
      <section className="cr-cd" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <div><span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: ".12em", color: "#0b5f58" }}>DISTRICT</span><h2 style={{ fontFamily: "'Space Grotesk', Inter, sans-serif", fontSize: "18px", margin: "4px 0 0" }}>{d.name}, {state}</h2></div>
        <div className="cr-kv2"><span>Franchisor</span><b>{d.franchisor || "Unassigned"}</b></div>
        <div className="cr-kv2"><span>Franchisees</span><b>{num(d.franchisees)}</b></div>
        <div className="cr-kv2"><span>Admissions</span><b>{num(d.admissions)}{d.admissionTarget ? ` of ${num(d.admissionTarget)} target` : ""}</b></div>
        {(frs || []).map((f) => <div key={f.id} className="cr-kv2"><span>{f.name}</span><Badge>{f.status}</Badge></div>)}
        <p className="cr-hint">Only CLC admins change allocation. Ask them for a new district.</p>
        <div><button type="button" className="cr-btn" onClick={onClose}>Close</button></div>
      </section>
    );
  }
  return (
    <section className="cr-cd" style={{ display: "flex", flexDirection: "column", gap: "14px", borderColor: "#99e0d6" }}>
      <div><span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: ".12em", color: "#0b5f58" }}>{d.franchisorId ? "CHANGE FRANCHISOR" : "ASSIGN DISTRICT"}</span><h2 style={{ fontFamily: "'Space Grotesk', Inter, sans-serif", fontSize: "18px", margin: "4px 0 0" }}>{d.name}, {state}</h2></div>
      <div>
        <label className="cr-lbl" htmlFor="pick">Franchisor</label>
        <input id="pick" className="cr-inp" value={q} placeholder="Search franchisor…" onChange={(e) => { setQ(e.target.value); setPick(""); }} style={{ borderColor: pick ? "#0f766e" : undefined }} autoComplete="off" />
        {!pick && (
          <div role="listbox" aria-label="Franchisors" style={{ display: "flex", flexDirection: "column", gap: "2px", marginTop: "6px", maxHeight: "180px", overflowY: "auto", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "4px" }}>
            {(opts || []).map((o) => (
              <button key={o.id} type="button" role="option" aria-selected={false} onClick={() => { setPick(o.id); setQ(o.name); }} style={{ textAlign: "left", padding: "8px 10px", border: 0, borderRadius: "8px", background: "transparent", font: "inherit", fontSize: "13px", cursor: "pointer" }}>
                <b>{o.name}</b> <span style={{ color: "#5b6b79" }}>· {o.districts} districts{o.districtNames.length ? ` (${o.districtNames.join(", ")})` : ""}</span>
              </button>
            ))}
            {opts && !opts.length && <span style={{ padding: "8px", fontSize: "12.5px", color: "#5b6b79" }}>No franchisor account matches. Franchisors sign up on the website first.</span>}
          </div>
        )}
        {chosen && <div className="cr-hint">{chosen.name} runs {chosen.districts} district{chosen.districts === 1 ? "" : "s"}{chosen.districtNames.length ? ` (${chosen.districtNames.join(", ")})` : ""}.</div>}
      </div>
      <div className="cr-f2">
        <div><label className="cr-lbl" htmlFor="eff">Effective from</label><input id="eff" type="date" className="cr-inp" value={eff} onChange={(e) => setEff(e.target.value)} /></div>
        <div><label className="cr-lbl" htmlFor="tgt">Admission target / yr</label><input id="tgt" className="cr-inp" inputMode="numeric" value={target} onChange={(e) => setTarget(e.target.value.replace(/[^\d]/g, ""))} /></div>
      </div>
      <div>
        <span className="cr-lbl">Map franchisees (optional)</span>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {(frs || []).map((f) => {
            const on = mapped.includes(f.id);
            return (
              <button key={f.id} type="button" aria-pressed={on} className={`cr-bdg ${on ? "cr-s-pro" : "cr-s-gr"}`} style={{ height: "30px", padding: "0 12px", fontSize: "12px", border: 0, cursor: "pointer" }} onClick={() => setMapped((m) => (on ? m.filter((x) => x !== f.id) : [...m, f.id]))}>
                {f.name} {on ? "✕" : "+"}
              </button>
            );
          })}
          {frs && !frs.length && <span className="cr-hint">No franchisee has signed up in {d.name} yet.</span>}
        </div>
      </div>
      <div style={{ padding: "12px", borderRadius: "10px", background: "#fef0e6", border: "1px solid #f9c9a6", fontSize: "12.5px", color: "#93370d" }}>Assigning notifies the franchisor and opens {d.name} for their franchisees' referrals. Past referrals keep their old owner.</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "flex-end" }}>
        {d.franchisorId && <button type="button" className="cr-btn" style={{ color: "#b42318" }} onClick={async () => { if (!window.confirm(`Remove ${d.franchisor} from ${d.name}?`)) return; try { await unassign(d.id).unwrap(); toast.show(`${d.name} is unassigned.`); onClose(); } catch (e) { toast.error(e); } }}>Unassign</button>}
        {d.franchisorId && target !== String(d.admissionTarget || "") && pick === d.franchisorId && <button type="button" className="cr-btn" onClick={async () => { const before = d.admissionTarget; try { await updateD({ id: d.id, admissionTarget: Number(target) || 0 }).unwrap(); toast.show(`${d.name} admission target updated to ${Number(target) || 0}`, { action: { label: "Undo", run: () => updateD({ id: d.id, admissionTarget: before }) } }); onClose(); } catch (e) { toast.error(e); } }}>Save target only</button>}
        <button type="button" className="cr-btn" onClick={onClose}>Cancel</button>
        <button type="button" className="cr-btn cr-p" disabled={!pick || isLoading} onClick={save}>{isLoading ? "Saving…" : d.franchisorId ? "Save change" : "Assign district"}</button>
      </div>
    </section>
  );
}

function AddDistrict({ state, onClose, toast }) {
  const [name, setName] = useState("");
  const [create, { isLoading }] = useCreateDistrictMutation();
  return (
    <Modal title={`Add a district to ${state}`} onClose={onClose}>
      <div><label className="cr-lbl" htmlFor="nd">District name</label><input id="nd" className="cr-inp" value={name} onChange={(e) => setName(e.target.value)} /></div>
      <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
        <button type="button" className="cr-btn" onClick={onClose}>Cancel</button>
        <button type="button" className="cr-btn cr-p" disabled={!name.trim() || isLoading} onClick={async () => { try { await create({ state, name }).unwrap(); toast.show(`${name} added.`); onClose(); } catch (e) { toast.error(e); } }}>Add district</button>
      </div>
    </Modal>
  );
}

export default function DistrictAllocation() {
  const [state, setState] = useState("");
  const [status, setStatus] = useState("");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(null);
  const [adding, setAdding] = useState(false);
  const { data: ov, error, refetch } = useGetDistrictOverviewQuery({ state });
  const st = state || ov?.state || "";
  const { data: tbl, isFetching } = useGetDistrictsQuery({ state: st, status, q, page, limit: 10 }, { skip: !st });
  const toast = useToast();
  const dl = useDownload(toast);
  const canManage = tbl?.canManage;
  const openTile = (t) => {
    const row = tbl?.items.find((r) => r.id === t.id);
    setOpen(row || { id: t.id, name: t.name, franchisorId: t.franchisorId, franchisor: t.franchisor, franchisees: 0, admissions: 0, admissionTarget: 0 });
  };
  const k = ov?.kpis;
  const top = ov ? ov.legend.slice(0, 4) : [];
  const rest = ov ? ov.legend.slice(4) : [];

  return (
    <Page crumb="District & State">
      <Head title="State & District Allocation" sub="Give each district to one franchisor. Unassigned districts take no referrals from franchisees.">
        <label htmlFor="state" className="cr-lbl" style={{ margin: 0 }}>State</label>
        <select id="state" className="cr-sel" style={{ minWidth: "200px" }} value={st} onChange={(e) => { setState(e.target.value); setPage(1); setOpen(null); }}>{(ov?.states || [st]).filter(Boolean).map((s) => <option key={s}>{s}</option>)}</select>
        {canManage && <button type="button" className="cr-btn" onClick={() => setAdding(true)}>Add district</button>}
        <button type="button" className="cr-btn" disabled={dl.busy} onClick={() => dl.run(`/districts/export.csv${query({ state: st })}`, "districts.csv")}>Export</button>
      </Head>
      <ErrorBox error={error} onRetry={refetch} />
      {!ov && !error && <Loading rows={5} />}
      {k && (
        <div className="cr-k4">
          <Kpi label="Districts" value={num(k.districts)} note={st} tone="n" />
          <Kpi label="Assigned" value={num(k.assigned)} note={`${pct(k.assigned, k.districts)}%`} />
          <Kpi label="Unassigned" value={num(k.unassigned)} note="Open for franchisors" tone="w" />
          <Kpi label="Franchisors" value={num(k.franchisors)} note={`${num(k.franchisees)} franchisees under them`} tone="n" />
        </div>
      )}
      {ov && (
        <section className="cr-cd">
          <div className="cr-ch"><h2>District map · {st}</h2><span>Schematic tiles, A–Z. Colour = franchisor. Click a tile.</span></div>
          <div style={{ overflowX: "auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(11, minmax(0, 1fr))", gap: "6px", minWidth: "880px" }}>
              {ov.tiles.map((t) => (
                <button key={t.id} type="button" title={`${t.name}: ${t.franchisor || "Unassigned"}`} style={{ ...tileStyle(t), border: tileStyle(t).border || 0, font: "inherit", fontSize: "11px" }} onClick={() => openTile(t)}>{t.name}</button>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "14px", fontSize: "12px", color: "#3e4c59" }}>
            {top.map((l) => <span key={l.id} style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}><i style={{ width: "12px", height: "12px", borderRadius: "3px", background: l.color }} />{l.name}{l.mine ? " (you)" : ""} · {l.districts}</span>)}
            {rest.length > 0 && <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}><i style={{ width: "12px", height: "12px", borderRadius: "3px", background: "#475569" }} />{rest.length} other franchisors · {rest.reduce((a, x) => a + x.districts, 0)}</span>}
            <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}><i style={{ width: "12px", height: "12px", borderRadius: "3px", background: "#ffffff", border: "1.5px dashed #b54708" }} />Unassigned · {k.unassigned}</span>
          </div>
        </section>
      )}
      <div className="cr-gx">
        <section className="cr-cd">
          <div className="cr-ch">
            <h2>Districts</h2>
            <div className="cr-acts">
              <label htmlFor="dsq" className="cr-sr">Search district</label>
              <input id="dsq" className="cr-inp" style={{ minHeight: "36px", width: "160px" }} placeholder="Search…" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
              <label htmlFor="fs" className="cr-sr">Status</label>
              <select id="fs" className="cr-sel" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
                <option value="">All · {num(tbl?.counts.all || 0)}</option>
                <option value="Assigned">Assigned · {num(tbl?.counts.Assigned || 0)}</option>
                <option value="Unassigned">Unassigned · {num(tbl?.counts.Unassigned || 0)}</option>
              </select>
            </div>
          </div>
          <div className="cr-tw">
            <table className="cr-tbl" style={{ minWidth: "680px" }} aria-busy={isFetching}>
              <thead><tr><th scope="col" style={{ width: "18%" }}>District</th><th scope="col" style={{ width: "26%" }}>Franchisor</th><th scope="col" style={{ width: "14%" }}>Status</th><th scope="col" style={{ width: "13%" }} className="cr-num">Franchisees</th><th scope="col" style={{ width: "13%" }} className="cr-num">Admissions</th><th scope="col" style={{ width: "16%" }}>Action</th></tr></thead>
              <tbody>
                {tbl?.items.map((d) => {
                  const s = open?.id === d.id ? { background: "#f3fbf8" } : !d.franchisorId ? { background: "#fff8f1" } : undefined;
                  return (
                    <tr key={d.id}>
                      <td style={s}><b>{d.name}</b></td>
                      <td style={s}>{d.franchisor || <span style={{ color: "#5b6b79" }}>—</span>}</td>
                      <td style={s}><Badge>{d.status}</Badge></td>
                      <td className="cr-num" style={s}>{num(d.franchisees)}</td>
                      <td className="cr-num" style={s}>{num(d.admissions)}{d.admissionTarget ? <span className="cr-sm2">target {d.admissionTarget}</span> : null}</td>
                      <td style={s}><button type="button" className={`cr-btn cr-sm${!d.franchisorId && canManage ? " cr-p" : ""}`} onClick={() => setOpen(d)}>{canManage ? (d.franchisorId ? "Change" : "Assign") : "View"}</button></td>
                    </tr>
                  );
                })}
                {tbl && !tbl.items.length && <Empty cols={6}>No records match these filters.</Empty>}
              </tbody>
            </table>
          </div>
          {tbl && <Pager page={tbl.page} limit={tbl.limit} total={tbl.total} onPage={setPage} />}
        </section>
        {open ? <AssignPanel key={open.id} d={open} state={st} canManage={canManage} onClose={() => setOpen(null)} toast={toast} /> : <section className="cr-cd"><Empty>{canManage ? "Pick a district (table or map) to assign or change its franchisor." : "Pick a district to see its details."}</Empty></section>}
      </div>
      {adding && <AddDistrict state={st} onClose={() => setAdding(false)} toast={toast} />}
      {toast.node}
    </Page>
  );
}
