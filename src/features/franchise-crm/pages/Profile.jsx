// My profile — GET /me, PATCH /me (name, phone, PIN, area, business details, payout bank)
import { useEffect, useState } from "react";
import { useGetStateDistrictsQuery, useGetStatesQuery, useGetSessionQuery } from "../../../store/api/crmApi";
import { useAuth } from "../../../store/hooks";
import { Badge, ErrorBox, Head, Page, dayY, useToast } from "../kit";
import { ROLE_LABEL, roleOf } from "../roles";

const err = (e) => (e ? <div className="cr-hint" style={{ color: "#b42318" }}>{e}</div> : null);

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const role = roleOf(user);
  const { data: session } = useGetSessionQuery();
  const toast = useToast();
  const [f, setF] = useState({});
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!user) return;
    setF({ fullName: user.fullName || "", phone: user.phone || "", pincode: user.pincode || "", location: user.location || "", bio: user.bio || "", businessName: user.businessName || "", existingWork: user.existingWork || "", gstin: user.gstin || "", state: user.state || "", district: user.district || "", bankName: "", holder: "", account: "", ifsc: "" });
  }, [user]);
  const { data: states } = useGetStatesQuery();
  const { data: districts } = useGetStateDistrictsQuery(f.state, { skip: !f.state });
  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value, ...(k === "state" ? { district: "" } : {}) }));
  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    setErrors({});
    const body = { fullName: f.fullName, phone: f.phone, pincode: f.pincode, location: f.location, bio: f.bio, businessName: f.businessName, existingWork: f.existingWork, gstin: f.gstin };
    if (f.state !== (user.state || "") || f.district !== (user.district || "")) Object.assign(body, { state: f.state, district: f.district });
    if (f.account) body.payoutBank = { bankName: f.bankName, holder: f.holder, account: f.account, ifsc: f.ifsc };
    try {
      await updateProfile(body);
      setF((v) => ({ ...v, account: "", bankName: "", holder: "", ifsc: "" }));
      toast.show("Profile saved.");
    } catch (er) {
      setErrors(er.errors || {});
      toast.error(er);
    } finally {
      setBusy(false);
    }
  };
  if (!user) return null;
  const payout = role === "collaborator" || role === "student";
  return (
    <Page crumb="My Profile" search={false}>
      <Head title="My profile" sub={`${ROLE_LABEL[role]} account · joined ${dayY(user.joinedAt)}`}>
        <Badge kind={user.partnerStatus}>{user.partnerStatus}</Badge>
      </Head>
      <form onSubmit={save} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        <section className="cr-cd">
          <div className="cr-ch"><h2>Personal details</h2><span>{user.email}</span></div>
          <div className="cr-f3">
            <div><label className="cr-lbl" htmlFor="fn">Full name</label><input id="fn" className="cr-inp" value={f.fullName || ""} onChange={set("fullName")} required />{err(errors.fullName)}</div>
            <div><label className="cr-lbl" htmlFor="ph">Phone</label><input id="ph" className="cr-inp" inputMode="tel" value={f.phone || ""} onChange={set("phone")} /></div>
            <div><label className="cr-lbl" htmlFor="em">Email (sign-in)</label><input id="em" className="cr-inp cr-ro" readOnly value={user.email} /><div className="cr-hint">Contact CLC to change your sign-in email.</div></div>
            <div><label className="cr-lbl" htmlFor="pin">PIN code</label><input id="pin" className="cr-inp" inputMode="numeric" maxLength={6} value={f.pincode || ""} onChange={set("pincode")} />{err(errors.pincode)}</div>
            <div><label className="cr-lbl" htmlFor="loc">City</label><input id="loc" className="cr-inp" value={f.location || ""} onChange={set("location")} /></div>
            <div>
              <label className="cr-lbl" htmlFor="st">State / district</label>
              <div style={{ display: "flex", gap: "6px" }}>
                <select id="st" className="cr-inp" value={f.state || ""} onChange={set("state")} disabled={role === "franchisor"}><option value="">State</option>{(states || []).map((s) => <option key={s.state}>{s.state}</option>)}</select>
                <label htmlFor="dt" className="cr-sr">District</label>
                <select id="dt" className="cr-inp" value={f.district || ""} onChange={set("district")} disabled={!f.state || role === "franchisor"}><option value="">District</option>{(districts || []).map((d) => <option key={d}>{d}</option>)}</select>
              </div>
              {err(errors.district)}
              <div className="cr-hint">{role === "franchisor" ? "Your districts are assigned by CLC." : "Your referrals go to this district's franchisor. Fixed after your first referral."}</div>
            </div>
          </div>
          <div style={{ marginTop: "14px" }}><label className="cr-lbl" htmlFor="bio">About</label><textarea id="bio" className="cr-inp" rows={3} style={{ padding: "10px 12px" }} value={f.bio || ""} onChange={set("bio")} /></div>
        </section>
        {role !== "student" && (
          <section className="cr-cd">
            <div className="cr-ch"><h2>Business details</h2></div>
            <div className="cr-f3">
              <div><label className="cr-lbl" htmlFor="bn">Business / franchise name</label><input id="bn" className="cr-inp" value={f.businessName || ""} onChange={set("businessName")} /></div>
              <div><label className="cr-lbl" htmlFor="wk">Existing work</label><input id="wk" className="cr-inp" value={f.existingWork || ""} onChange={set("existingWork")} /></div>
              <div><label className="cr-lbl" htmlFor="gs">GSTIN (optional)</label><input id="gs" className="cr-inp" value={f.gstin || ""} onChange={set("gstin")} />{err(errors.gstin)}</div>
            </div>
          </section>
        )}
        {payout && (
          <section className="cr-cd">
            <div className="cr-ch"><h2>Payout bank</h2><span>{user.payoutBank ? `${user.payoutBank.bankName} ${user.payoutBank.account}` : "Not added yet"}</span></div>
            <div className="cr-f3">
              <div><label className="cr-lbl" htmlFor="pbn">Bank name</label><input id="pbn" className="cr-inp" value={f.bankName || ""} onChange={set("bankName")} /></div>
              <div><label className="cr-lbl" htmlFor="pah">Account holder</label><input id="pah" className="cr-inp" value={f.holder || ""} onChange={set("holder")} /></div>
              <div><label className="cr-lbl" htmlFor="pac">Account number</label><input id="pac" className="cr-inp" inputMode="numeric" autoComplete="off" value={f.account || ""} onChange={set("account")} />{err(errors["payoutBank.account"])}</div>
              <div><label className="cr-lbl" htmlFor="pif">IFSC</label><input id="pif" className="cr-inp" value={f.ifsc || ""} onChange={set("ifsc")} />{err(errors["payoutBank.ifsc"])}</div>
            </div>
            <p className="cr-hint">Saved encrypted; only the last 4 digits are shown. A change needs re-verification by CLC.</p>
          </section>
        )}
        {session?.districts?.length > 0 && (
          <section className="cr-cd">
            <div className="cr-ch"><h2>Your districts</h2><span>Assigned by CLC</span></div>
            <p style={{ margin: 0, fontSize: "13px" }}>{session.districts.map((d) => `${d.name}, ${d.state}`).join(" · ")}</p>
          </section>
        )}
        {Object.keys(errors).length > 0 && <ErrorBox error={Object.values(errors).join(" · ")} />}
        <div style={{ display: "flex", justifyContent: "flex-end" }}><button type="submit" className="cr-btn cr-p" disabled={busy}>{busy ? "Saving…" : "Save profile"}</button></div>
      </form>
      {toast.node}
    </Page>
  );
}
