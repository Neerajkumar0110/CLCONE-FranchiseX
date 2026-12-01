import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  CheckCheck,
  ChevronDown,
  CircleHelp,
  ClipboardList,
  Clock3,
  Download,
  FileText,
  Headphones,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  Mail,
  MapPin,
  MessageSquareText,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Ticket,
  TrendingUp,
  UserRound,
  Users,
  Bookmark,
  ExternalLink,
} from "lucide-react";
import {
  DASHBOARD_ACTIVITY,
  DASHBOARD_APPLICATIONS,
  DASHBOARD_CHART,
  DASHBOARD_NOTIFICATIONS,
  DASHBOARD_REFERRALS,
} from "../../../data/userDashboardData";
import ReferralDashboard from "../../referrals/pages/ReferralDashboard";

const NAV_ITEMS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "applications", label: "My Applications", icon: ClipboardList },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "profile", label: "My Profile", icon: UserRound },
  { id: "referrals", label: "My Referrals", icon: Users },
  { id: "charts", label: "Analytics", icon: TrendingUp },
  { id: "support", label: "Support Center", icon: Headphones },
];
const statusClass = {
  "Under Review": "bg-sky-400/10 text-sky-300 ring-sky-400/20",
  "In Progress": "bg-violet-400/10 text-violet-300 ring-violet-400/20",
  Completed: "bg-emerald-400/10 text-emerald-300 ring-emerald-400/20",
  "Action Required": "bg-amber-400/10 text-amber-300 ring-amber-400/20",
  Contacted: "bg-sky-400/10 text-sky-300 ring-sky-400/20",
  Registered: "bg-violet-400/10 text-violet-300 ring-violet-400/20",
  Pending: "bg-amber-400/10 text-amber-300 ring-amber-400/20",
};

function Status({ value }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${statusClass[value] || "bg-slate-400/10 text-slate-300 ring-slate-400/20"}`}
    >
      {value}
    </span>
  );
}
function Panel({ children, className = "" }) {
  return (
    <section
      className={`rounded-2xl border border-blue-200/10 bg-[#0b1932]/90 shadow-[0_18px_55px_rgba(0,0,0,.18)] ${className}`}
    >
      {children}
    </section>
  );
}
function PanelHeading({ eyebrow, title, action }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        {eyebrow && (
          <p className="text-[10px] font-bold uppercase tracking-[.2em] text-blue-300">
            {eyebrow}
          </p>
        )}
        <h2 className="mt-1 text-lg font-bold text-white">{title}</h2>
      </div>
      {action}
    </div>
  );
}
function MetricCard({
  icon: Icon,
  label,
  value,
  detail,
  trend,
  tint = "blue",
}) {
  const tones = {
    blue: "from-blue-500/20 to-cyan-500/5 text-blue-300",
    violet: "from-violet-500/20 to-blue-500/5 text-violet-300",
    green: "from-emerald-500/20 to-teal-500/5 text-emerald-300",
    amber: "from-amber-500/20 to-orange-500/5 text-amber-300",
  };
  return (
    <div className="group rounded-2xl border border-blue-200/10 bg-gradient-to-br from-[#102448] to-[#09162d] p-4 transition duration-300 hover:-translate-y-1 hover:border-blue-300/30 hover:shadow-xl hover:shadow-blue-950/30 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-400">{label}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-white">
            {value}
          </p>
          <p className="mt-1 text-xs text-slate-500">{detail}</p>
        </div>
        <span
          className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${tones[tint]}`}
        >
          <Icon size={20} />
        </span>
      </div>
      {trend && (
        <p className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-300">
          <ArrowUpRight size={13} />
          {trend}
        </p>
      )}
    </div>
  );
}

function Overview({ user, setSection, notifications }) {
  const firstName = user.fullName?.split(" ")[0] || "there";
  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl border border-blue-300/15 bg-gradient-to-r from-[#123d82] via-[#1455a7] to-[#087fbd] p-6 shadow-xl shadow-blue-950/25 sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-2 -top-12 h-52 w-52 rounded-full border border-white/10" />
        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-bold tracking-[.18em] text-blue-50">
            <Sparkles size={12} /> YOUR CAREER LAB SPACE
          </span>
          <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
            Welcome back, {firstName} <span aria-hidden="true">✦</span>
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100/85">
            Your opportunities, applications and updates are all in one place.
            Keep moving towards your next big step.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              onClick={() => setSection("applications")}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-blue-800 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50"
            >
              Track applications <ArrowRight size={16} />
            </button>
            <Link
              to="/franchise"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Explore opportunities <ExternalLink size={15} />
            </Link>
          </div>
        </div>
        <div className="absolute bottom-5 right-8 hidden h-28 w-28 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white/80 md:flex">
          <BriefcaseBusiness size={42} />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          icon={FileText}
          label="Total applications"
          value="4"
          detail="Across all programmes"
          trend="2 updated this month"
        />
        <MetricCard
          icon={Clock3}
          label="In progress"
          value="2"
          detail="Currently being processed"
          tint="violet"
        />
        <MetricCard
          icon={Bell}
          label="Unread notifications"
          value={notifications.filter((n) => n.unread).length}
          detail="Updates waiting for you"
          tint="amber"
        />
        <MetricCard
          icon={Users}
          label="Total referrals"
          value="3"
          detail="People you have referred"
          tint="green"
        />
      </div>
      <div className="grid gap-5 xl:grid-cols-[1.35fr_.85fr]">
        <Panel className="p-5">
          <PanelHeading
            eyebrow="Your journey"
            title="Application activity"
            action={
              <button
                onClick={() => setSection("charts")}
                className="text-xs font-semibold text-blue-300 hover:text-white"
              >
                View analytics <ArrowRight className="ml-1 inline" size={13} />
              </button>
            }
          />
          <div className="mt-5 grid grid-cols-6 items-end gap-3 border-b border-blue-100/10 pb-3">
            {DASHBOARD_CHART.map((d) => (
              <div key={d.month} className="flex flex-col items-center gap-2">
                <div className="flex h-32 w-full items-end justify-center gap-1.5">
                  <div
                    title={`${d.views} opportunity views`}
                    className="w-3 rounded-t-md bg-gradient-to-t from-cyan-600 to-cyan-300/80 transition-all hover:brightness-125"
                    style={{ height: `${Math.max(12, (d.views / 23) * 100)}%` }}
                  />
                  <div
                    title={`${d.applications} applications`}
                    className="w-3 rounded-t-md bg-gradient-to-t from-blue-700 to-blue-400 transition-all hover:brightness-125"
                    style={{
                      height: `${Math.max(10, (d.applications / 4) * 75)}%`,
                    }}
                  />
                </div>
                <span className="text-[10px] text-slate-500">{d.month}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-5 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-2">
              <i className="h-2.5 w-2.5 rounded-sm bg-blue-400" /> Applications
            </span>
            <span className="inline-flex items-center gap-2">
              <i className="h-2.5 w-2.5 rounded-sm bg-cyan-300" /> Opportunity
              views
            </span>
          </div>
        </Panel>
        <Panel className="p-5">
          <PanelHeading
            eyebrow="Latest updates"
            title="Recent activity"
            action={<Activity size={17} className="text-blue-300" />}
          />
          <div className="mt-5 space-y-4">
            {DASHBOARD_ACTIVITY.slice(0, 4).map((item, i) => (
              <div key={item.id} className="flex gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-blue-500/10 text-blue-300">
                  {i === 0 ? (
                    <Search size={16} />
                  ) : i === 1 ? (
                    <FileText size={16} />
                  ) : i === 2 ? (
                    <UserRound size={16} />
                  ) : (
                    <Send size={16} />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-200">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">{item.date}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

function Applications({ applications, setApplications }) {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const filtered = applications.filter(
    (a) =>
      (filter === "All" || a.status === filter) &&
      `${a.id} ${a.title} ${a.category}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  return (
    <div className="space-y-5">
      <Panel className="p-5">
        <PanelHeading
          eyebrow="Application tracker"
          title="My Applications"
          action={
            <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-200">
              {applications.length} records
            </span>
          }
        />
        <p className="mt-2 text-sm text-slate-400">
          Follow the progress of your enquiries and programme applications.
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search applications..."
              className="w-full rounded-xl border border-blue-100/10 bg-[#07152d] py-3 pl-10 pr-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-400"
            />
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-xl border border-blue-100/10 bg-[#07152d] px-3 py-3 text-sm text-slate-200 outline-none"
          >
            <option>All</option>
            {[
              "Under Review",
              "In Progress",
              "Completed",
              "Action Required",
            ].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="mt-5 space-y-3">
          {filtered.map((a) => (
            <div
              key={a.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-blue-100/10 bg-[#0d2040] p-4 sm:flex-row sm:items-center"
            >
              <div className="flex gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-500/10 text-blue-300">
                  <FileText size={18} />
                </span>
                <div>
                  <p className="font-semibold text-white">{a.title}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {a.id} · {a.category} · Submitted {a.submitted}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Status value={a.status} />
                <button
                  onClick={() => setSelected(a)}
                  className="rounded-lg border border-blue-200/15 px-3 py-2 text-xs font-semibold text-blue-200 hover:border-blue-400/40 hover:bg-blue-500/10"
                >
                  Details
                </button>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <p className="rounded-xl border border-dashed border-blue-100/15 p-8 text-center text-sm text-slate-500">
              No applications match your search.
            </p>
          )}
        </div>
      </Panel>
      {selected && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/80 p-4"
          onMouseDown={(e) => e.target === e.currentTarget && setSelected(null)}
        >
          <div className="w-full max-w-lg rounded-2xl border border-blue-200/15 bg-[#0b1932] p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-blue-300">
                  {selected.id}
                </p>
                <h3 className="mt-2 text-xl font-bold text-white">
                  {selected.title}
                </h3>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-white/5"
              >
                <X size={19} />
              </button>
            </div>
            <div className="mt-5">
              <Status value={selected.status} />
              <p className="mt-4 text-sm leading-6 text-slate-300">
                {selected.detail}
              </p>
              <p className="mt-4 text-xs text-slate-500">
                Submitted on {selected.submitted}
              </p>
            </div>
            <button
              onClick={() => setSelected(null)}
              className="mt-6 w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white hover:bg-blue-500"
            >
              Close details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Notifications({ notifications, setNotifications }) {
  const unread = notifications.filter((n) => n.unread).length;
  return (
    <Panel className="p-5">
      <PanelHeading
        eyebrow="Stay in the loop"
        title="Notifications"
        action={
          <button
            onClick={() =>
              setNotifications((list) =>
                list.map((n) => ({ ...n, unread: false })),
              )
            }
            className="inline-flex items-center gap-2 rounded-lg border border-blue-100/10 px-3 py-2 text-xs font-semibold text-blue-200 hover:bg-blue-500/10"
          >
            <CheckCheck size={14} /> Mark all read
          </button>
        }
      />
      <p className="mt-2 text-sm text-slate-400">
        You have {unread} unread updates.
      </p>
      <div className="mt-5 space-y-3">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`flex gap-3 rounded-xl border p-4 ${n.unread ? "border-blue-400/20 bg-blue-500/[.07]" : "border-blue-100/10 bg-[#0d2040]/70"}`}
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-500/15 text-blue-300">
              {n.type === "application" ? (
                <FileText size={18} />
              ) : n.type === "welcome" ? (
                <Sparkles size={18} />
              ) : (
                <Bell size={18} />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-semibold text-white">{n.title}</p>
                {n.unread && <i className="h-2 w-2 rounded-full bg-blue-400" />}
              </div>
              <p className="mt-1 text-sm leading-6 text-slate-400">
                {n.message}
              </p>
              <p className="mt-2 text-[11px] text-slate-500">{n.date}</p>
            </div>
            {n.unread && (
              <button
                onClick={() =>
                  setNotifications((list) =>
                    list.map((item) =>
                      item.id === n.id ? { ...item, unread: false } : item,
                    ),
                  )
                }
                title="Mark as read"
                className="h-9 rounded-lg border border-blue-100/10 px-2 text-blue-300 hover:bg-blue-500/10"
              >
                <Check size={15} />
              </button>
            )}
          </div>
        ))}
      </div>
    </Panel>
  );
}

function Profile({ user }) {
  const [profile, setProfile] = useState({
    fullName: user.fullName || "",
    email: user.email || "",
    phone: user.phone || "",
    location: user.location || "",
    bio: user.bio || "",
  });
  const [saved, setSaved] = useState(false);
  const update = (key, value) => {
    setProfile((p) => ({ ...p, [key]: value }));
    setSaved(false);
  };
  const field = (label, key, type = "text") => (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold text-slate-300">
        {label}
      </span>
      <input
        type={type}
        value={profile[key]}
        onChange={(e) => update(key, e.target.value)}
        className="w-full rounded-xl border border-blue-100/10 bg-[#07152d] px-3.5 py-3 text-sm text-white outline-none focus:border-blue-400"
      />
    </label>
  );
  return (
    <div className="grid gap-5 xl:grid-cols-[.75fr_1.25fr]">
      <Panel className="p-6">
        <div className="mx-auto grid h-24 w-24 place-items-center rounded-3xl border border-blue-200/20 bg-gradient-to-br from-blue-500 to-cyan-400 text-3xl font-bold text-white shadow-lg shadow-blue-950/40">
          {profile.fullName
            .split(" ")
            .map((s) => s[0])
            .slice(0, 2)
            .join("")
            .toUpperCase()}
        </div>
        <h3 className="mt-4 text-center text-xl font-bold text-white">
          {profile.fullName}
        </h3>
        <p className="mt-1 text-center text-sm text-slate-400">
          {user.role || "User"} account
        </p>
        <div className="mt-6 space-y-3 border-t border-blue-100/10 pt-5 text-sm text-slate-400">
          <p className="flex items-center gap-2">
            <Mail size={15} className="text-blue-300" />
            {profile.email}
          </p>
          <p className="flex items-center gap-2">
            <MapPin size={15} className="text-blue-300" />
            {profile.location || "Location not added"}
          </p>
          <p className="flex items-center gap-2">
            <CalendarDays size={15} className="text-blue-300" />
            Member since {user.joinedAt || "2026"}
          </p>
        </div>
        <div className="mt-6 rounded-xl border border-emerald-400/15 bg-emerald-400/[.06] p-3">
          <p className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
            <ShieldCheck size={15} /> Demo profile
          </p>
          <p className="mt-1 text-[11px] leading-5 text-slate-500">
            Profile edits are preview-only until a backend profile service is
            connected.
          </p>
        </div>
      </Panel>
      <Panel className="p-5 sm:p-6">
        <PanelHeading
          eyebrow="Personal information"
          title="Edit your profile"
        />
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSaved(true);
          }}
          className="mt-5 grid gap-4 sm:grid-cols-2"
        >
          {field("Full name", "fullName")}
          {field("Email address", "email", "email")}
          {field("Phone number", "phone")}
          {field("Location", "location")}
          <label className="block sm:col-span-2">
            <span className="mb-2 block text-xs font-semibold text-slate-300">
              About you
            </span>
            <textarea
              rows="4"
              value={profile.bio}
              onChange={(e) => update("bio", e.target.value)}
              className="w-full resize-y rounded-xl border border-blue-100/10 bg-[#07152d] px-3.5 py-3 text-sm text-white outline-none focus:border-blue-400"
            />
          </label>
          <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
            <button className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-500">
              Save changes
            </button>
            {saved && (
              <span className="text-xs font-medium text-emerald-300">
                Preview updated successfully.
              </span>
            )}
          </div>
        </form>
      </Panel>
    </div>
  );
}

function Referrals() {
  const [copied, setCopied] = useState(false);
  const code = "CLASHU2026";
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}/referral/${code}`,
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className="space-y-5">
      <Panel className="overflow-hidden p-5 sm:p-6">
        <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-blue-300">
              Grow together
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white">
              Share opportunities. Build connections.
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
              Invite people to explore Career Lab opportunities. Your referral
              code and activity below are sample data for this demo.
            </p>
          </div>
          <div className="rounded-2xl border border-blue-300/20 bg-blue-500/10 p-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-blue-200">
              Your referral code
            </p>
            <div className="mt-2 flex items-center gap-3">
              <b className="text-2xl tracking-wider text-white">{code}</b>
              <button
                onClick={copy}
                className="rounded-lg bg-blue-600 p-2 text-white hover:bg-blue-500"
                title="Copy referral link"
              >
                {copied ? <Check size={17} /> : <Bookmark size={17} />}
              </button>
            </div>
            <p className="mt-2 text-[11px] text-blue-200">
              {copied
                ? "Referral link copied"
                : "Click the icon to copy your link"}
            </p>
          </div>
        </div>
      </Panel>
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          icon={Users}
          label="People referred"
          value="3"
          detail="Sample referral records"
        />
        <MetricCard
          icon={Activity}
          label="Link visits"
          value="18"
          detail="Demo visit count"
          tint="violet"
        />
        <MetricCard
          icon={CheckCheck}
          label="Registered"
          value="1"
          detail="Demo registrations"
          tint="green"
        />
      </div>
      <Panel className="p-5">
        <PanelHeading eyebrow="Referral activity" title="People you referred" />
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[620px] text-left text-sm">
            <thead className="text-[10px] uppercase tracking-wider text-slate-500">
              <tr>
                <th className="pb-3 font-semibold">Name / ID</th>
                <th className="pb-3 font-semibold">Opportunity</th>
                <th className="pb-3 font-semibold">Date</th>
                <th className="pb-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {DASHBOARD_REFERRALS.map((r) => (
                <tr key={r.id} className="border-t border-blue-100/10">
                  <td className="py-4">
                    <p className="font-semibold text-white">{r.name}</p>
                    <p className="text-[11px] text-slate-500">{r.id}</p>
                  </td>
                  <td className="py-4 text-slate-300">{r.opportunity}</td>
                  <td className="py-4 text-slate-400">{r.date}</td>
                  <td className="py-4">
                    <Status value={r.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[11px] text-slate-500">
          Referral metrics and records shown here are illustrative and are not
          connected to the separate franchisor referral workspace.
        </p>
      </Panel>
    </div>
  );
}

function Analytics() {
  const max = Math.max(...DASHBOARD_CHART.map((d) => d.views));
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          icon={TrendingUp}
          label="Opportunity views"
          value="80"
          detail="Illustrative six-month total"
          trend="Growing interest"
        />
        <MetricCard
          icon={FileText}
          label="Applications submitted"
          value="13"
          detail="Illustrative six-month total"
          tint="violet"
        />
        <MetricCard
          icon={ArrowUpRight}
          label="Activity score"
          value="82%"
          detail="Demo engagement indicator"
          tint="green"
        />
      </div>
      <Panel className="p-5 sm:p-6">
        <PanelHeading
          eyebrow="Performance snapshot"
          title="Monthly engagement"
          action={
            <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-200">
              Jun – Nov 2026
            </span>
          }
        />
        <div className="mt-6 flex h-64 items-end gap-3 border-b border-l border-blue-100/10 px-3 pb-2 sm:gap-6">
          {DASHBOARD_CHART.map((d) => (
            <div
              key={d.month}
              className="flex h-full flex-1 flex-col items-center justify-end gap-2"
            >
              <div className="flex h-[88%] w-full items-end justify-center gap-1.5">
                <div
                  className="w-[38%] rounded-t-lg bg-gradient-to-t from-cyan-700 to-cyan-300 transition hover:brightness-125"
                  style={{ height: `${(d.views / max) * 100}%` }}
                  title={`${d.views} views`}
                />
                <div
                  className="w-[38%] rounded-t-lg bg-gradient-to-t from-blue-800 to-blue-400 transition hover:brightness-125"
                  style={{
                    height: `${Math.max(8, (d.applications / 4) * 100)}%`,
                  }}
                  title={`${d.applications} applications`}
                />
              </div>
              <span className="text-[10px] text-slate-500">{d.month}</span>
            </div>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-5 text-xs text-slate-400">
          <span className="inline-flex items-center gap-2">
            <i className="h-2.5 w-2.5 rounded bg-cyan-300" /> Opportunity views
          </span>
          <span className="inline-flex items-center gap-2">
            <i className="h-2.5 w-2.5 rounded bg-blue-400" /> Applications
          </span>
        </div>
      </Panel>
      <Panel className="p-5">
        <PanelHeading eyebrow="Insight" title="Your activity at a glance" />
        <p className="mt-3 text-sm leading-6 text-slate-400">
          Your sample activity shows more opportunity views in November than in
          June. Keep your profile updated and check application notifications
          regularly. These figures are static demonstration values, not live
          analytics.
        </p>
      </Panel>
    </div>
  );
}

function Support() {
  const [form, setForm] = useState({
    subject: "Application status",
    message: "",
    priority: "Normal",
  });
  const [tickets, setTickets] = useState([
    {
      id: "TKT-2041",
      subject: "How can I update my application?",
      status: "Resolved",
      date: "Nov 20, 2026",
    },
  ]);
  const [sent, setSent] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    if (!form.message.trim()) return;
    setTickets((t) => [
      {
        id: `TKT-${Math.floor(2000 + Math.random() * 7000)}`,
        subject: form.subject,
        status: "Submitted (demo)",
        date: "Just now",
      },
      ...t,
    ]);
    setForm((f) => ({ ...f, message: "" }));
    setSent(true);
  };
  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_.9fr]">
      <Panel className="p-5">
        <PanelHeading
          eyebrow="We can help"
          title="Create a support request"
          action={<CircleHelp size={18} className="text-blue-300" />}
        />
        <p className="mt-2 text-sm text-slate-400">
          Tell us what you need help with. Your request will be added to this
          local demo view.
        </p>
        <form onSubmit={submit} className="mt-5 space-y-4">
          <label className="block">
            <span className="mb-2 block text-xs font-semibold text-slate-300">
              Topic
            </span>
            <select
              value={form.subject}
              onChange={(e) =>
                setForm((f) => ({ ...f, subject: e.target.value }))
              }
              className="w-full rounded-xl border border-blue-100/10 bg-[#07152d] px-3.5 py-3 text-sm text-white outline-none focus:border-blue-400"
            >
              {[
                "Application status",
                "Account and profile",
                "Franchise enquiry",
                "Referral support",
                "Other question",
              ].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-2 block text-xs font-semibold text-slate-300">
              Priority
            </span>
            <select
              value={form.priority}
              onChange={(e) =>
                setForm((f) => ({ ...f, priority: e.target.value }))
              }
              className="w-full rounded-xl border border-blue-100/10 bg-[#07152d] px-3.5 py-3 text-sm text-white outline-none focus:border-blue-400"
            >
              <option>Normal</option>
              <option>High</option>
              <option>Low</option>
            </select>
          </label>
          <label className="block">
            <span className="mb-2 block text-xs font-semibold text-slate-300">
              Describe your issue
            </span>
            <textarea
              required
              rows="5"
              value={form.message}
              onChange={(e) => {
                setForm((f) => ({ ...f, message: e.target.value }));
                setSent(false);
              }}
              placeholder="Write your message here..."
              className="w-full resize-y rounded-xl border border-blue-100/10 bg-[#07152d] px-3.5 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-400"
            />
          </label>
          <button className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-500">
            <Send size={15} /> Submit request
          </button>
          {sent && (
            <p className="text-xs text-emerald-300">
              Demo ticket added below. No email or admin notification was sent.
            </p>
          )}
        </form>
      </Panel>
      <Panel className="p-5">
        <PanelHeading eyebrow="Your requests" title="Support tickets" />
        <div className="mt-5 space-y-3">
          {tickets.map((t) => (
            <div
              key={t.id}
              className="rounded-xl border border-blue-100/10 bg-[#0d2040] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold tracking-wider text-blue-300">
                  {t.id}
                </span>
                <Status value={t.status} />
              </div>
              <p className="mt-2 text-sm font-semibold text-white">
                {t.subject}
              </p>
              <p className="mt-2 text-[11px] text-slate-500">{t.date}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-xl border border-blue-100/10 bg-blue-500/[.06] p-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-blue-200">
            <MessageSquareText size={16} /> Need a quick answer?
          </p>
          <p className="mt-2 text-xs leading-5 text-slate-400">
            You can also use the Career Advice assistant on the website for
            general questions.
          </p>
        </div>
      </Panel>
    </div>
  );
}

export default function UserDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user] = useState(() => {
    try {
      return JSON.parse(
        sessionStorage.getItem("franchisex_current_user") || "null",
      );
    } catch {
      return null;
    }
  });
  const validSections = NAV_ITEMS.map((item) => item.id);
  const requestedSection = new URLSearchParams(location.search).get("section");
  const [section, setSection] = useState(
    validSections.includes(requestedSection) ? requestedSection : "overview",
  );
  useEffect(() => {
    if (validSections.includes(requestedSection)) setSection(requestedSection);
  }, [requestedSection]);
  const [applications] = useState(DASHBOARD_APPLICATIONS);
  const [notifications, setNotifications] = useState(DASHBOARD_NOTIFICATIONS);
  const unread = useMemo(
    () => notifications.filter((n) => n.unread).length,
    [notifications],
  );
  if (!user)
    return (
      <main className="min-h-[60vh] px-4 py-20 text-center text-white">
        <div className="mx-auto max-w-lg rounded-3xl border border-blue-200/10 bg-[#0b1932] p-8">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-blue-500/15 text-blue-300">
            <LockKeyholeFallback />
          </span>
          <h1 className="mt-5 text-2xl font-bold">
            Please sign in to continue
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Your user dashboard is available after signing in with the demo
            account.
          </p>
          <button
            onClick={() => navigate("/", { state: { openLogin: true } })}
            className="mt-6 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-500"
          >
            Go to sign in
          </button>
        </div>
      </main>
    );
  const active = NAV_ITEMS.find((n) => n.id === section) || NAV_ITEMS[0];
  const content =
    section === "overview" ? (
      <Overview
        user={user}
        setSection={setSection}
        notifications={notifications}
      />
    ) : section === "applications" ? (
      <Applications applications={applications} />
    ) : section === "notifications" ? (
      <Notifications
        notifications={notifications}
        setNotifications={setNotifications}
      />
    ) : section === "profile" ? (
      <Profile user={user} />
    ) : section === "referrals" ? (
      <ReferralDashboard embedded />
    ) : section === "charts" ? (
      <Analytics />
    ) : (
      <Support />
    );
  return (
    <main className="min-h-[80vh] bg-[radial-gradient(ellipse_at_15%_0%,rgba(29,78,216,.14),transparent_38%),radial-gradient(ellipse_at_100%_30%,rgba(8,145,178,.08),transparent_35%)] px-3 py-7 text-slate-100 sm:px-5 lg:px-7">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-bold tracking-[.2em] text-blue-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.7)]" />{" "}
              MEMBER PORTAL
            </div>
            <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Your Dashboard
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Manage your Career Lab activity and opportunities
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSection("notifications")}
              className="relative rounded-xl border border-blue-100/10 bg-[#0b1932] p-3 text-slate-300 hover:border-blue-400/30"
            >
              <Bell size={18} />
              {unread > 0 && (
                <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-blue-500 px-1 text-[9px] font-bold text-white">
                  {unread}
                </span>
              )}
            </button>
            <div className="hidden items-center gap-2 rounded-xl border border-blue-100/10 bg-[#0b1932] px-3 py-2 sm:flex">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 text-xs font-bold text-white">
                {user.fullName?.[0] || "U"}
              </span>
              <span>
                <b className="block text-xs text-white">{user.fullName}</b>
                <small className="text-[10px] text-slate-500">
                  {user.role || "User"}
                </small>
              </span>
              <ChevronDown size={14} className="text-slate-500" />
            </div>
          </div>
        </div>
        <div className="space-y-5">
          <nav
            aria-label="Account sections"
            className="flex w-full flex-wrap items-center gap-2 rounded-2xl border border-blue-100/10 bg-[#09162d]/95 p-3 shadow-lg shadow-blue-950/20"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSection(item.id)}
                aria-current={section === item.id ? "page" : undefined}
                className={`inline-flex min-h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border px-3 py-2.5 text-xs font-semibold transition sm:px-4 sm:text-sm ${section === item.id ? "border-blue-300/30 bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-950/30" : "border-transparent bg-[#0d2040] text-slate-400 hover:border-blue-300/20 hover:bg-blue-500/10 hover:text-white"}`}
              >
                <item.icon size={16} />
                <span>{item.label}</span>
                {item.id === "notifications" && unread > 0 && (
                  <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px]">
                    {unread}
                  </span>
                )}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                sessionStorage.removeItem("franchisex_current_user");
                window.dispatchEvent(new Event("franchisex-auth-change"));
                navigate("/");
              }}
              className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-rose-400/15 bg-rose-500/[.06] px-3 py-2.5 text-xs font-semibold text-rose-300 transition hover:border-rose-400/35 hover:bg-rose-500/15 sm:px-4 sm:text-sm"
            >
              <LogOut size={16} /> Sign out
            </button>
          </nav>
          <div className="min-w-0 w-full">
            <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>Dashboard</span>
              <span>/</span>
              <span className="font-semibold text-blue-200">
                {active.label}
              </span>
            </div>
            {content}
            <p className="mt-5 text-center text-[10px] text-slate-600">
              Demo dashboard · Data is static and changes are temporary in this
              browser session.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
function LockKeyholeFallback() {
  return <ShieldCheck size={24} />;
}
