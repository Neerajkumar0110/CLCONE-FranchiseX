// Franchisor / Franchisee / Collaborator management + Users & Roles.
// GET /partners?type (admin: everyone; franchisor: own network), PATCH /partners/:id (admin;
// role changes only for a Super Admin).
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useGetFranchisorOptionsQuery, useGetPartnersQuery, useUpdatePartnerMutation } from "../../../store/api/crmApi";
import { useAuth } from "../../../store/hooks";
import { Badge, Empty, ErrorBox, Head, Modal, Page, Pager, dayY, inrShort, num, query, useToast } from "../kit";
import { isAdminRole, roleOf } from "../roles";
import ManageFranchisee from "../dash/ManageFranchisee";

const TITLE = { franchisor: "Franchisor Management", franchisee: "Franchisee Management", collaborator: "Collaborator Management", admin: "Users & Roles" };
const SUB = {
  franchisor: "Franchisor accounts, their districts and results.",
  franchisee: "Franchisees, their franchisor, district and results.",
  collaborator: "Collaborators and the candidates they referred.",
  admin: "Admin and Super Admin accounts. Give a role from any user's row.",
};

function EditPartner({ p, canChangeRole, onClose, toast }) {
  const [f, setF] = useState({ partnerStatus: p.status, enabled: p.enabled, accountType: p.accountType, role: p.role, franchisorId: p.franchisorId });
  const [update, { isLoading }] = useUpdatePartnerMutation();
  const { data: frs } = useGetFranchisorOptionsQuery({}, { skip: p.accountType !== "franchisee" });
  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));
  const save = async () => {
    const body = { id: p.id };
    if (f.partnerStatus !== p.status) body.partnerStatus = f.partnerStatus;
    if (f.enabled !== p.enabled) body.enabled = f.enabled;
    if (f.accountType !== p.accountType) body.accountType = f.accountType;
    if (canChangeRole && f.role !== p.role) body.role = f.role;
    if (p.accountType === "franchisee" && f.franchisorId !== p.franchisorId) body.franchisorId = f.franchisorId;
    if (Object.keys(body).length === 1) return onClose();
    if (body.role && !window.confirm(`Change ${p.fullName}'s role to ${body.role}?`)) return undefined;
    if (body.enabled === false && !window.confirm(`Disable ${p.fullName}? They are signed out at once.`)) return undefined;
    try {
      await update(body).unwrap();
      toast.show("Saved.");
      onClose();
    } catch (e) {
      toast.error(e);
    }
    return undefined;
  };
  return (
    <Modal title={`Manage · ${p.name}`} onClose={onClose}>
      <div className="cr-kv2"><span>Email</span><b>{p.email}</b></div>
      <div className="cr-f2">
        <div><label className="cr-lbl" htmlFor="ps">Partner status</label><select id="ps" className="cr-inp" value={f.partnerStatus} onChange={set("partnerStatus")}>{["Onboarding", "Active", "Inactive"].map((s) => <option key={s}>{s}</option>)}</select></div>
        <div><label className="cr-lbl" htmlFor="pt">Account type</label><select id="pt" className="cr-inp" value={f.accountType} onChange={set("accountType")}>{["franchisor", "franchisee", "collaborator"].map((s) => <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>)}</select></div>
        {canChangeRole && <div><label className="cr-lbl" htmlFor="pr">Role</label><select id="pr" className="cr-inp" value={f.role} onChange={set("role")}><option value="user">User</option><option value="admin">Admin</option><option value="superadmin">Super Admin</option></select></div>}
        {p.accountType === "franchisee" && (
          <div><label className="cr-lbl" htmlFor="pf">Franchisor</label><select id="pf" className="cr-inp" value={f.franchisorId || ""} onChange={set("franchisorId")}><option value="">None</option>{(frs || []).map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
        )}
      </div>
      <label htmlFor="pe" style={{ display: "flex", gap: "8px", alignItems: "center", fontSize: "13px" }}><input id="pe" type="checkbox" checked={f.enabled} onChange={set("enabled")} style={{ accentColor: "#0f766e" }} />Account enabled (can sign in)</label>
      <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
        <button type="button" className="cr-btn" onClick={onClose}>Cancel</button>
        <button type="button" className="cr-btn cr-p" disabled={isLoading} onClick={save}>{isLoading ? "Saving…" : "Save"}</button>
      </div>
    </Modal>
  );
}

export default function Partners() {
  const { type = "franchisee" } = useParams();
  const { user } = useAuth();
  const role = roleOf(user);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [edit, setEdit] = useState(null);
  const [fx, setFx] = useState(null); // franchisor managing a franchisee of their state
  const { data, error, isFetching, refetch } = useGetPartnersQuery({ type, q, status, page, limit: 20 });
  const toast = useToast();
  const title = role === "franchisor" && type === "collaborator" ? "Collaborators" : TITLE[type] || "Partners";
  const filterKey = { franchisor: "franchisor", franchisee: "franchisee" }[type] || "referrer";
  return (
    <Page crumb={title}>
      <Head title={title} sub={role === "franchisor" ? (type === "franchisee" ? "Every franchisee of your state. Use Manage to update their details, status or sign-in." : "Only partners in your districts are shown.") : SUB[type]} inline>
        <label htmlFor="pq" className="cr-sr">Search</label>
        <input id="pq" className="cr-inp cr-hsearch" placeholder="Name, email, district…" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
        {type !== "admin" && (
          <>
            <label htmlFor="pst" className="cr-sr">Status</label>
            <select id="pst" className="cr-sel" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}><option value="">All statuses</option><option>Onboarding</option><option>Active</option><option>Inactive</option></select>
          </>
        )}
      </Head>
      {type === "admin" && <p className="cr-hint" style={{ margin: 0 }}>To make someone an admin, open them in Franchisor / Franchisee / Collaborator management and change the role (Super Admin only).</p>}
      <ErrorBox error={error} onRetry={refetch} />
      <section className="cr-cd">
        <div className="cr-tw">
          <table className="cr-tbl" style={{ minWidth: "860px" }} aria-busy={isFetching}>
            <thead>
              <tr>
                <th scope="col" style={{ width: "24%" }}>Name</th>
                <th scope="col" style={{ width: "16%" }}>{type === "franchisor" ? "Districts" : "Area"}</th>
                {type === "franchisee" && <th scope="col" style={{ width: "14%" }}>Franchisor</th>}
                <th scope="col" className="cr-num">Referred</th>
                <th scope="col" className="cr-num">Admitted</th>
                <th scope="col" className="cr-num">Collected</th>
                <th scope="col">Status</th>
                <th scope="col">Joined</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {data?.items.map((p) => (
                <tr key={p.id}>
                  <td><b>{p.name}</b><span className="cr-sm2">{p.fullName !== p.name ? `${p.fullName} · ` : ""}{p.email}</span></td>
                  <td>{type === "franchisor" ? (p.districts ? `${p.districts}: ${p.districtNames.join(", ")}` : "None yet") : [p.district, p.state].filter(Boolean).join(", ") || "—"}</td>
                  {type === "franchisee" && <td>{p.franchisor || "—"}</td>}
                  <td className="cr-num">{num(p.stats.referred)}</td>
                  <td className="cr-num">{num(p.stats.admitted)}</td>
                  <td className="cr-num">{p.stats.collected === null ? <span className="cr-lock">Hidden</span> : inrShort(p.stats.collected)}</td>
                  <td>{p.enabled ? <Badge>{p.status}</Badge> : <span className="cr-bdg cr-s-doc">Disabled</span>}{p.role !== "user" && <span className="cr-sm2" style={{ textTransform: "capitalize" }}>{p.role}</span>}</td>
                  <td>{dayY(p.joinedAt)}</td>
                  <td style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                    {type !== "admin" && <Link className="cr-btn cr-sm" to={`/account/tracking${query({ [filterKey]: p.id })}`}>Referrals</Link>}
                    {data.canManage && (p.role === "user" || data.canChangeRole) && <button type="button" className="cr-btn cr-sm" onClick={() => setEdit(p)}>Manage</button>}
                    {!data.canManage && data.canManageFranchisee && p.accountType === "franchisee" && <button type="button" className="cr-btn cr-sm cr-p" onClick={() => setFx(p)}>Manage</button>}
                  </td>
                </tr>
              ))}
              {data && !data.items.length && <Empty cols={9}>No {type === "admin" ? "admin" : type} accounts{q || status ? " match these filters" : " yet"}.</Empty>}
              {!data && !error && <Empty cols={9}>Loading…</Empty>}
            </tbody>
          </table>
        </div>
        {data && <Pager page={data.page} limit={data.limit} total={data.total} onPage={setPage} />}
      </section>
      {edit && <EditPartner p={edit} canChangeRole={data?.canChangeRole} onClose={() => setEdit(null)} toast={toast} />}
      {fx && <ManageFranchisee p={fx} onClose={() => setFx(null)} toast={toast} />}
      {toast.node}
    </Page>
  );
}

export { isAdminRole };
