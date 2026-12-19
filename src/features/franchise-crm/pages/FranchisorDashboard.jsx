// Franchisor dashboard — GET /dashboard/franchisor. Every franchisee of the
// franchisor's state is listed and can be managed (drawer → PATCH /partners/:id).
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { BadgeIndianRupee, Building2, Crown, GraduationCap, Info, MapPinned, Phone, MapPin, Search, Send, Settings2, UsersRound, Users } from "lucide-react";
import { useGetDashboardQuery } from "../../../store/api/crmApi";
import { ErrorBox, Loading, Page, dayY, inrShort, num, signed, useToast } from "../kit";
import { Avatar, CountUp, DualBars, Donut, STATUS_COLORS, Stat, ago } from "../dash/parts";
import ManageFranchisee from "../dash/ManageFranchisee";
import { IndiaMap } from "../../../components/auth/StateMap";
import "../../../components/auth/stateMap.css";

const statusOf = (f) => (f.enabled ? f.status : "Disabled");
const FILTERS = [
  ["", "All"],
  ["Active", "Active"],
  ["Onboarding", "Onboarding"],
  ["Inactive", "Inactive"],
  ["Disabled", "Sign-in off"],
  ["free", "Not linked"],
];
const PAGE = 9;

function FranchiseeCard({ f, i, onManage }) {
  const st = statusOf(f);
  return (
    <article className="dx-fr" style={{ "--i": i, "--sc": STATUS_COLORS[st] }}>
      <div className="dx-fr-top">
        <Avatar name={f.name} />
        <div>
          <h3 title={f.name}>{f.name}</h3>
          <small>{f.owner}</small>
        </div>
        <span className="dx-pill"><i />{st === "Disabled" ? "Sign-in off" : st}</span>
      </div>
      <div className="dx-fr-meta">
        <span><MapPin size={13} />{f.district || "No district"}</span>
        {f.phone && <span><Phone size={13} />{f.phone}</span>}
        {f.linked ? <span className="dx-tag mine"><Crown size={11} />Under you</span> : <span className="dx-tag free">Not linked</span>}
      </div>
      <div className="dx-fr-st">
        <div><b>{num(f.referred)}</b><span>Referred</span></div>
        <div><b>{num(f.admitted)}</b><span>Admitted</span></div>
        <div><b>{inrShort(f.collected)}</b><span>Collected</span></div>
      </div>
      <div className="dx-fr-foot">
        <span title={`Joined ${dayY(f.joinedAt)}`}>{ago(f.lastLoginAt)}</span>
        <Link className="dx-btn dx-sm" to={`/account/tracking?franchisee=${f.id}`}>Candidates</Link>
        <button type="button" className="dx-btn dx-sm dx-pri" onClick={() => onManage(f)}><Settings2 size={14} />Manage</button>
      </div>
    </article>
  );
}

export default function FranchisorDashboard() {
  const [state, setState] = useState("");
  const [q, setQ] = useState("");
  const [flt, setFlt] = useState("");
  const [shown, setShown] = useState(PAGE);
  const [edit, setEdit] = useState(null);
  const toast = useToast();
  const { data: d, error, refetch } = useGetDashboardQuery({ role: "franchisor", state });
  const k = d?.kpis;
  const all = useMemo(() => d?.franchisees || [], [d]);

  const counts = useMemo(() => {
    const c = { "": all.length, free: 0, Active: 0, Onboarding: 0, Inactive: 0, Disabled: 0 };
    for (const f of all) {
      c[statusOf(f)] = (c[statusOf(f)] || 0) + 1;
      if (!f.linked) c.free += 1;
    }
    return c;
  }, [all]);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return all.filter((f) => {
      if (flt === "free" ? f.linked : flt && statusOf(f) !== flt) return false;
      return !s || [f.name, f.owner, f.email, f.phone, f.district].some((x) => (x || "").toLowerCase().includes(s));
    });
  }, [all, q, flt]);
  const openDistricts = d ? d.myDistricts.filter((x) => !x.hasFranchisee).map((x) => x.district) : [];
  const districtsWithFr = new Set(all.map((f) => f.district).filter(Boolean)).size;
  const maxAdm = d ? Math.max(1, ...d.myDistricts.map((x) => x.admissions)) : 1;
  const first = (d?.me?.name || "").split(" ")[0];

  return (
    <Page crumb="Franchisor Dashboard">
      <div className="dx">
        <ErrorBox error={error} onRetry={refetch} />
        {!d && !error && <Loading rows={6} />}

        {d && (
          <section className="dx-hero" aria-label="State overview">
            <span className="dx-aur a1" /><span className="dx-aur a2" /><span className="dx-aur a3" />
            <div className="dx-hero-l">
              <span className="dx-eyebrow"><Crown size={14} />Franchisor · {d.state || "No state yet"}</span>
              <h1>Welcome back, <em>{first || "Franchisor"}</em></h1>
              <p>
                {d.state
                  ? `Every franchisee of ${d.state} is listed below. Open any one to update their details, status or sign-in, and link them to you.`
                  : "Your state is not set yet. CLC will set it, then the franchisees of your state show here."}
              </p>
              <div className="dx-chips">
                <span className="dx-chip" style={{ "--i": 0 }}><i />{num(all.length)} franchisee{all.length === 1 ? "" : "s"} in state</span>
                <span className="dx-chip" style={{ "--i": 1, "--c": "#fcd34d" }}><i />{num(k.unassignedInState)} of {num(k.districtsInState)} districts open</span>
                <span className="dx-chip" style={{ "--i": 2, "--c": "#a5b4fc" }}><i />{d.sole ? "Only franchisor here" : `${num(k.franchisorsInState)} franchisors in state`}</span>
                {d.me?.since && <span className="dx-chip" style={{ "--i": 3, "--c": "#93c5fd" }}><i />Since {dayY(d.me.since)}</span>}
              </div>
              <div className="dx-acts">
                <Link to="/account/referral-form" className="dx-btn dx-pri"><Send size={15} />Refer a candidate</Link>
                <Link to="/account/districts" className="dx-btn"><MapPinned size={15} />District allocation</Link>
                {d.states?.length > 1 && (
                  <>
                    <label htmlFor="fst" className="cr-sr">State</label>
                    <select id="fst" value={state || d.state} onChange={(e) => { setState(e.target.value); setShown(PAGE); }}>
                      {d.states.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </>
                )}
              </div>
            </div>
            <div className="dx-hero-r">
              <IndiaMap stateName={d.state} franchisors={[{ name: d.me?.name || "You" }]} />
            </div>
          </section>
        )}

        {k && (
          <div className="dx-stats">
            <Stat i={0} icon={Users} label="Franchisees in your state" value={all.length} note={`${signed(k.myFranchiseesThisMonth)} joined this month`} />
            <Stat i={1} icon={UsersRound} tone="green" label="Active franchisees" value={counts.Active} note={`${num(counts.Onboarding)} onboarding`} />
            <Stat i={2} icon={Send} tone="blue" label="Candidates referred" value={k.referredMe} note={`State total: ${num(k.referredState)}`} />
            <Stat i={3} icon={GraduationCap} tone="violet" label="Admissions" value={k.admissionsMe} note={`State total: ${num(k.admissionsState)}`} />
            <Stat i={4} icon={BadgeIndianRupee} tone="amber" label="Revenue collected" value={k.revenue} format={inrShort} note={`${inrShort(k.pending)} pending`} />
            <Stat i={5} icon={Building2} tone="rose" label="Districts covered" value={districtsWithFr} note={`${num(k.districtsInState)} districts in state`} />
          </div>
        )}

        {d && (
          <div className="dx-row">
            <section className="dx-card" style={{ "--i": 0 }}>
              <div className="dx-card-h"><h2>Activity in {d.state || "your state"}</h2><span>Last 6 months</span></div>
              <DualBars a={d.monthly || []} b={d.monthlyAdm || []} />
            </section>
            <section className="dx-card" style={{ "--i": 1 }}>
              <div className="dx-card-h"><h2>Franchisee status</h2><span>{num(all.length)} total</span></div>
              <Donut
                sub="franchisees"
                parts={[
                  { label: "Active", value: counts.Active, color: STATUS_COLORS.Active },
                  { label: "Onboarding", value: counts.Onboarding, color: STATUS_COLORS.Onboarding },
                  { label: "Inactive", value: counts.Inactive, color: STATUS_COLORS.Inactive },
                  { label: "Sign-in off", value: counts.Disabled, color: STATUS_COLORS.Disabled },
                ]}
              />
            </section>
          </div>
        )}

        {d && (
          <section className="dx-card" style={{ "--i": 2 }} aria-label="Franchisees in your state">
            <div className="dx-card-h">
              <h2><Users size={18} />Franchisees in {d.state || "your state"}</h2>
              <span>{list.length === all.length ? `${num(all.length)} total` : `${num(list.length)} of ${num(all.length)}`}</span>
            </div>
            <div className="dx-tools">
              <div className="dx-search">
                <Search size={16} />
                <label htmlFor="fxq" className="cr-sr">Search franchisees</label>
                <input id="fxq" placeholder="Search name, owner, phone, district…" value={q} onChange={(e) => { setQ(e.target.value); setShown(PAGE); }} />
              </div>
              <div className="dx-fchips" role="tablist" aria-label="Filter">
                {FILTERS.map(([v, label]) => (
                  <button key={v || "all"} type="button" role="tab" aria-selected={flt === v} className={`dx-fchip${flt === v ? " on" : ""}`} onClick={() => { setFlt(v); setShown(PAGE); }}>
                    {label}<b>{num(counts[v])}</b>
                  </button>
                ))}
              </div>
            </div>
            {list.length ? (
              <>
                <div className="dx-grid">
                  {list.slice(0, shown).map((f, i) => <FranchiseeCard key={f.id} f={f} i={i % PAGE} onManage={setEdit} />)}
                </div>
                {list.length > shown && (
                  <div className="dx-more"><button type="button" className="dx-btn" onClick={() => setShown((n) => n + PAGE)}>Show more ({num(list.length - shown)} left)</button></div>
                )}
              </>
            ) : (
              <div className="dx-empty">
                <b>{all.length ? "No franchisee matches" : "No franchisee in your state yet"}</b>
                {all.length ? "Try another search or filter." : "Franchisees who sign up with a PIN code in your state appear here automatically."}
              </div>
            )}
          </section>
        )}

        {d && (
          <div className="dx-row">
            <section className="dx-card" style={{ "--i": 3 }} aria-label="Who manages which district">
              <div className="dx-card-h">
                <h2><MapPinned size={18} />District allocation</h2>
                <Link to="/account/districts" className="dx-btn dx-sm">Open allocation →</Link>
              </div>
              <div className="cr-tw">
                <table className="cr-tbl dx-tbl">
                  <thead><tr><th scope="col" style={{ width: "26%" }}>Franchisor</th><th scope="col">Districts</th><th scope="col" className="cr-num">Referred</th><th scope="col" className="cr-num">Revenue</th></tr></thead>
                  <tbody>
                    {d.allocation.map((a) => {
                      const s = a.mine ? { background: "#fffbeb" } : undefined;
                      return (
                        <tr key={a.id}>
                          <td style={s}><b>{a.name}</b>{a.mine && <span className="cr-sm2">You</span>}</td>
                          <td style={s}>{a.districts.join(", ")}</td>
                          <td className="cr-num" style={s}>{num(a.referred)}</td>
                          <td className="cr-num" style={s}>{a.revenue === null ? <span className="cr-lock">Hidden</span> : <b>{inrShort(a.revenue)}</b>}</td>
                        </tr>
                      );
                    })}
                    {!d.allocation.length && (
                      <tr><td colSpan={4} style={{ color: "#64748b" }}>No district is assigned to a franchisor in {d.state || "this state"} yet. {num(d.unassigned.length)} districts are open.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
            <section className="dx-card" style={{ "--i": 4 }} aria-label="Admissions by your districts">
              <div className="dx-card-h"><h2>Your districts</h2><span>Admissions</span></div>
              {d.myDistricts.length ? (
                d.myDistricts.slice(0, 8).map((x, i) => (
                  <div className="dx-hb" key={x.district}>
                    <span title={x.district}>{x.district}</span>
                    <i style={{ "--w": `${Math.max(3, (x.admissions / maxAdm) * 100)}%`, "--i": i }} />
                    <b><CountUp value={x.admissions} /></b>
                  </div>
                ))
              ) : (
                <div className="dx-empty"><b>No district assigned yet</b>CLC assigns districts. Till then you still see all franchisees of your state.</div>
              )}
              {openDistricts.length > 0 && (
                <>
                  <p className="dx-note">No franchisee yet in:</p>
                  <div className="dx-dist-open">{openDistricts.slice(0, 10).map((x) => <span key={x}>{x}</span>)}</div>
                </>
              )}
            </section>
          </div>
        )}

        {d && (
          <div className="dx-info">
            <Info size={16} />
            <span>You can change a franchisee's business name, owner name, phone, district, status and sign-in, and link them to you. Account type and roles are changed only by CLC.</span>
          </div>
        )}
      </div>
      {edit && <ManageFranchisee p={edit} districts={d?.districtNames} onClose={() => setEdit(null)} toast={toast} />}
      {toast.node}
    </Page>
  );
}
