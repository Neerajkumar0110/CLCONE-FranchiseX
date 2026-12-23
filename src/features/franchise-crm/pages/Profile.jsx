// My profile — GET /me, PATCH /me (name, phone, PIN, area, business details, payout bank)
import { PinStatus, matchState, usePincodeLookup } from "../../../hooks/usePincodeLookup";
import { useEffect, useRef, useState } from "react";
import { useGetStateDistrictsQuery, useGetStatesQuery, useGetSessionQuery } from "../../../store/api/crmApi";
import { useAuth } from "../../../store/hooks";
import { Badge, ErrorBox, Page, dayY, useToast } from "../kit";
import { initialsOf, useAvatar } from "../avatar";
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
  const [editing, setEditing] = useState(false);
  const avatar = useAvatar(user);
  const pick = useRef(null);
  const load = () => {
    if (!user) return;
    setF({ fullName: user.fullName || "", phone: user.phone || "", pincode: user.pincode || "", location: user.location || "", bio: user.bio || "", businessName: user.businessName || "", existingWork: user.existingWork || "", gstin: user.gstin || "", state: user.state || "", district: user.district || "", bankName: "", holder: "", account: "", ifsc: "" });
  };
  useEffect(() => {
    if (!editing) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, editing]);
  const { data: states } = useGetStatesQuery();
  const { data: districts } = useGetStateDistrictsQuery(f.state, { skip: !f.state });
  // PIN code first: it fills City, State and Country automatically.
  const { status: pinStatus, handlePin } = usePincodeLookup();
  const [country, setCountry] = useState("India");
  const onPin = (value) =>
    handlePin(value, ({ pin, city, state, country: c }) => {
      setF((v) => {
        const next = { ...v, pincode: pin };
        if (city) next.location = city;
        if (state !== undefined && role !== "franchisor") {
          const hit = matchState(state, (states || []).map((x) => x.state));
          if (hit && hit !== v.state) Object.assign(next, { state: hit, district: "" });
        }
        return next;
      });
      if (c) setCountry(c);
    });
  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value, ...(k === "state" ? { district: "" } : {}) }));
  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    setErrors({});
    const body = { fullName: f.fullName, phone: f.phone, pincode: f.pincode, location: f.location, bio: f.bio, businessName: f.businessName, existingWork: f.existingWork, gstin: f.gstin };
    if (f.state !== (user.state || "") || f.district !== (user.district || "")) Object.assign(body, { state: f.state, district: f.district });
    if (f.bankName || f.holder || f.account || f.ifsc) {
      const missing = Object.entries({ bankName: "bank name", holder: "account holder", account: "account number", ifsc: "IFSC" }).filter(([k]) => !String(f[k]).trim());
      if (missing.length) {
        setErrors(Object.fromEntries(missing.map(([k, label]) => [`payoutBank.${k}`, `Enter the ${label}.`])));
        setBusy(false);
        return;
      }
      body.payoutBank = { bankName: f.bankName, holder: f.holder, account: f.account, ifsc: f.ifsc };
    }
    try {
      await updateProfile(body);
      setF((v) => ({ ...v, account: "", bankName: "", holder: "", ifsc: "" }));
      setEditing(false);
      toast.show("Profile saved.");
    } catch (er) {
      setErrors(er.errors || {});
      toast.error(er);
    } finally {
      setBusy(false);
    }
  };
  const onPhoto = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) return toast.error("Choose a JPG or PNG image.");
    try {
      await avatar.change(file);
      toast.show("Profile picture updated.");
    } catch (er) {
      toast.error(er.message || "Could not update the picture.");
    }
    return undefined;
  };
  const cancel = () => {
    setErrors({});
    setEditing(false);
  };
  if (!user) return null;
  const payout = role === "collaborator";
  return (
    <Page crumb={user.fullName || "Profile"} search={false}>
      <div className="cr-hrow">
        <div style={{ display: "flex", alignItems: "center", gap: "16px", minWidth: 0 }}>
          <div style={{ position: "relative", flex: "0 0 auto" }}>
            <span className="cr-av" style={{ width: "72px", height: "72px", fontSize: "24px", overflow: "hidden" }}>
              {avatar.src ? <img src={avatar.src} alt={`${user.fullName || "Your"} profile picture`} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : initialsOf(user)}
            </span>
            {editing && (
              <>
                <input ref={pick} id="avatar-file" type="file" accept="image/jpeg,image/png,image/webp" className="cr-sr" onChange={onPhoto} />
                <button type="button" className="cr-btn cr-sm" aria-label="Change profile picture" title="Change picture" onClick={() => pick.current?.click()} style={{ position: "absolute", right: "-8px", bottom: "-6px", minHeight: "28px", padding: "0 8px", borderRadius: "999px" }}>
                  {avatar.src ? "Change" : "Add"}
                </button>
              </>
            )}
          </div>
          <div style={{ minWidth: 0 }}>
            <h1 className="cr-ttl" style={{ overflowWrap: "anywhere" }}>{user.fullName || user.email}</h1>
            <p className="cr-sub">{`${ROLE_LABEL[role]} account · joined ${dayY(user.joinedAt)}`}</p>
            {editing && avatar.src && <button type="button" className="cr-btn cr-sm" style={{ marginTop: "6px", color: "#b42318" }} onClick={avatar.remove}>Remove picture</button>}
          </div>
        </div>
        <div className="cr-acts">
          <Badge kind={user.partnerStatus}>{user.partnerStatus}</Badge>
          {!editing && <button type="button" className="cr-btn cr-p" onClick={() => setEditing(true)}>Edit</button>}
        </div>
      </div>
      <form onSubmit={save}>
        <fieldset disabled={!editing || busy} className={editing ? "" : "cr-view"} style={{ border: 0, padding: 0, margin: 0, minWidth: 0, display: "flex", flexDirection: "column", gap: "18px" }}>
        <section className="cr-cd">
          <div className="cr-ch"><h2>Personal details</h2><span>{user.email}</span></div>
          <div className="cr-f3">
            <div><label className="cr-lbl" htmlFor="fn">Full name</label><input id="fn" className="cr-inp" value={f.fullName || ""} onChange={set("fullName")} required />{err(errors.fullName)}</div>
            <div><label className="cr-lbl" htmlFor="ph">Phone</label><input id="ph" className="cr-inp" inputMode="tel" value={f.phone || ""} onChange={set("phone")} /></div>
            <div><label className="cr-lbl" htmlFor="em">Email (sign-in)</label><input id="em" className="cr-inp cr-ro" readOnly value={user.email} /><div className="cr-hint">Contact CLC to change your sign-in email.</div></div>
            <div><label className="cr-lbl" htmlFor="pin">PIN code</label><input id="pin" className="cr-inp" inputMode="numeric" maxLength={6} autoComplete="postal-code" value={f.pincode || ""} onChange={(e) => onPin(e.target.value)} />{err(errors.pincode)}<PinStatus status={pinStatus} /></div>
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
            <div><label className="cr-lbl" htmlFor="ctry">Country</label><input id="ctry" className="cr-inp" value={country} onChange={(e) => setCountry(e.target.value)} /></div>
          </div>
          <div style={{ marginTop: "14px" }}><label className="cr-lbl" htmlFor="bio">About</label><textarea id="bio" className="cr-inp" rows={3} style={{ padding: "10px 12px" }} value={f.bio || ""} onChange={set("bio")} /></div>
        </section>
        {(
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
              <div><label className="cr-lbl" htmlFor="pbn">Bank name</label><input id="pbn" className="cr-inp" value={f.bankName || ""} onChange={set("bankName")} />{err(errors["payoutBank.bankName"])}</div>
              <div><label className="cr-lbl" htmlFor="pah">Account holder</label><input id="pah" className="cr-inp" value={f.holder || ""} onChange={set("holder")} />{err(errors["payoutBank.holder"])}</div>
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
        </fieldset>
        {Object.keys(errors).length > 0 && <ErrorBox error={Object.values(errors).join(" · ")} />}
        {editing && (
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "18px" }}>
            <button type="button" className="cr-btn" disabled={busy} onClick={cancel}>Cancel</button>
            <button type="submit" className="cr-btn cr-p" disabled={busy}>{busy ? "Saving…" : "Save profile"}</button>
          </div>
        )}
      </form>
      {toast.node}
    </Page>
  );
}
