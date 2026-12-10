// Student referral dashboard — GET /dashboard/student + notifications
import { Link } from "react-router-dom";
import { useGetDashboardQuery, useGetNotificationsQuery, useMarkNotificationReadMutation } from "../../../store/api/crmApi";
import { Badge, Empty, ErrorBox, Kpi, Loading, Page, dateTime, day, inr, num, signed } from "../kit";

const STEPS = ["Referred", "Documents", "Verified", "Admitted", "First fee paid"];
/** How far a referral has come: 1..5 (0 = rejected). */
function progress(c) {
  if (c.stage === "Rejected") return 0;
  if (c.incentive?.status || (c.stage === "Admitted" && c.paid)) return 5;
  if (c.stage === "Admitted") return 4;
  if (["Approved", "Admission in Progress"].includes(c.stage)) return 3;
  if (c.stage === "Verification Pending") return 2;
  return 1;
}

function Steps({ c }) {
  const at = progress(c);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "6px", fontSize: "11.5px", color: "#5b6b79", textAlign: "center" }}>
      {STEPS.map((s, i) => {
        const done = i < at;
        const now = i === at - 1;
        return (
          <span key={s}>
            <i style={{ display: "block", height: "6px", borderRadius: "3px", background: done ? (now && at < 5 ? "#5fb3aa" : "#0f766e") : "#e2e8f0", marginBottom: "6px" }} />
            {now ? <b style={{ color: "#0f1e2b" }}>{s}</b> : s}
          </span>
        );
      })}
    </div>
  );
}

export default function StudentReferral() {
  const { data: d, error, refetch } = useGetDashboardQuery({ role: "student" });
  const { data: notes } = useGetNotificationsQuery({ limit: 6 });
  const [mark] = useMarkNotificationReadMutation();
  const k = d?.kpis;
  const active = d ? d.items.filter((c) => !["Admitted", "Rejected"].includes(c.stage)) : [];
  const closed = d ? d.items.filter((c) => ["Admitted", "Rejected"].includes(c.stage)) : [];
  return (
    <Page crumb="Student Referral">
      <section style={{ display: "flex", flexWrap: "wrap", gap: "20px", alignItems: "center", justifyContent: "space-between", padding: "24px", borderRadius: "16px", background: "#0b2230", color: "#ffffff" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "6px", maxWidth: "620px" }}>
          <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: ".14em", color: "#5eead4" }}>{d?.profile.district ? `INTERNX-AI · ${d.profile.district.toUpperCase()}` : "INTERNX-AI"}</span>
          <h1 className="cr-ttl" style={{ color: "#ffffff" }}>Know someone who wants to learn AI?</h1>
          <p style={{ margin: 0, fontSize: "14px", color: "#cbd5e1", lineHeight: 1.55 }}>Refer a friend to CLC's internship or training. You earn {d ? inr(d.perAdmission) : "an incentive"} when they take admission and pay their first fee.</p>
        </div>
        <Link to="/account/referral-form" className="cr-btn cr-p" style={{ minHeight: "48px", padding: "0 20px", fontSize: "15px", background: "#14b8a6", borderColor: "#14b8a6", color: "#04201d" }}>Refer a Student</Link>
      </section>

      <ErrorBox error={error} onRetry={refetch} />
      {!d && !error && <Loading rows={4} />}
      {k && (
        <div className="cr-k4">
          <Kpi label="Students referred" value={num(k.referrals)} note={`${signed(k.referralsThisMonth)} this month`} />
          <Kpi label="Admitted" value={num(k.admitted)} note={`${num(k.inProgress)} in progress`} tone="n" />
          <Kpi label="Incentives earned" value={inr(k.earned)} note={`${inr(k.paid)} paid`} tone="n" />
          <Kpi label="Waiting" value={inr(k.pending)} note={k.nextPayout ? `Pays on ${day(k.nextPayout)}` : "Nothing waiting"} tone="w" />
        </div>
      )}

      {d && (
        <div className="cr-gx">
          <section className="cr-cd">
            <div className="cr-ch"><h2>My referrals</h2><span>Status of every friend you referred</span></div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {active.map((c) => (
                <div key={c.id} style={{ padding: "14px", borderRadius: "12px", border: "1px solid #e2e8f0", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px" }}>
                    <span><Link to={`/account/candidate/${c.id}`}><b>{c.name}</b></Link><span className="cr-sm2">{c.code} · {c.program} · referred {day(c.createdAt)}</span></span>
                    <Badge>{c.stage}</Badge>
                  </div>
                  <Steps c={c} />
                </div>
              ))}
              {!d.items.length && <Empty>No referrals yet. Tap “Refer a Student” to refer your first friend.</Empty>}
              {closed.length > 0 && (
                <div className="cr-tw">
                  <table className="cr-tbl" style={{ minWidth: "560px" }}>
                    <thead><tr><th scope="col" style={{ width: "30%" }}>Friend</th><th scope="col" style={{ width: "30%" }}>Program</th><th scope="col" style={{ width: "20%" }}>Admission</th><th scope="col" style={{ width: "20%" }} className="cr-num">Incentive</th></tr></thead>
                    <tbody>
                      {closed.map((c) => (
                        <tr key={c.id}>
                          <td><b>{c.name}</b><span className="cr-sm2">Referred {day(c.createdAt)}</span></td>
                          <td>{c.program}</td>
                          <td>{c.stage === "Rejected" ? <span className="cr-bdg cr-s-gr">Not joined</span> : <Badge>Admitted</Badge>}</td>
                          <td className="cr-num">
                            {c.incentive?.status ? (
                              <>
                                <b>{inr(c.incentive.amount)}</b>
                                <span className="cr-sm2">{c.incentive.status === "Paid" ? `Paid ${day(c.incentive.paidAt)}` : `Due ${day(c.incentive.dueOn)}`}</span>
                              </>
                            ) : (
                              <span style={{ color: "#5b6b79" }}>{c.stage === "Rejected" ? "—" : "After first fee"}</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>
          <section className="cr-cd">
            <div className="cr-ch"><h2>Notifications</h2>{notes?.unread > 0 && <button type="button" className="cr-btn cr-sm" onClick={() => mark("all")}>Mark all read</button>}</div>
            {notes?.items.map((n) => (
              <div key={n.id} className="cr-kv2" style={{ flexDirection: "column", gap: "2px" }}>
                <b style={{ color: "#0f1e2b", fontSize: "13.5px", fontWeight: n.read ? 600 : 700 }}>{n.title}</b>
                <span>{n.body ? `${n.body} · ` : ""}{dateTime(n.createdAt)}</span>
              </div>
            ))}
            {notes && !notes.items.length && <Empty>No notifications yet.</Empty>}
          </section>
        </div>
      )}
    </Page>
  );
}
