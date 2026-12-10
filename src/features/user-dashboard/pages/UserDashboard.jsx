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
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Camera,
  Pencil,
  Save,
  X,
} from "lucide-react";
import ReferralDashboard from "../../referrals/pages/ReferralDashboard";
import CountryPhoneInput from "../../../components/forms/CountryPhoneInput";
import {
  errorText,
  useSubmitConsultationFormMutation,
} from "../../../store/api/franchisexApi";
import { useAuth, useReferrals, useSubmissions } from "../../../store/hooks";

// ---------------------------------------------------------------- live data
// Everything on the dashboard comes from the API (me/submissions + referrals).
const DONE_STATUSES = [
  "Closed",
  "Completed",
  "Rejected",
  "Listed",
  "Approved",
  "Not Interested",
];
const shortDate = (value) =>
  value
    ? new Date(value).toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      })
    : "";

/** Last 6 months: applications sent and people referred per month. */
function monthlyChart(applications, referrals) {
  const now = new Date();
  const months = [];
  for (let i = 5; i >= 0; i -= 1) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push({
      key: `${d.getFullYear()}-${d.getMonth()}`,
      month: d.toLocaleString("en-IN", { month: "short" }),
      applications: 0,
      referrals: 0,
    });
  }
  const bump = (value, field) => {
    if (!value) return;
    const d = new Date(value);
    const row = months.find(
      (m) => m.key === `${d.getFullYear()}-${d.getMonth()}`,
    );
    if (row) row[field] += 1;
  };
  applications.forEach((a) => bump(a.createdAt, "applications"));
  referrals.forEach((r) => bump(r.createdAt, "referrals"));
  return months;
}

/** Newest first: applications sent, referrals made, account created. */
function recentActivity(user, applications, referrals) {
  const items = [
    ...applications.map((a) => ({
      id: `a-${a.id}`,
      kind: "application",
      title: `Submitted: ${a.title}`,
      at: a.createdAt,
    })),
    ...referrals.map((r) => ({
      id: `r-${r.id}`,
      kind: "referral",
      title: `Referred ${r.name}`,
      at: r.createdAt,
    })),
  ];
  if (user?.joinedAt)
    items.push({
      id: "joined",
      kind: "account",
      title: "Created your account",
      at: user.joinedAt,
    });
  return items
    .filter((i) => i.at)
    .sort((x, y) => String(y.at).localeCompare(String(x.at)));
}

/** One notification per application (its current status) + a welcome note. */
function buildNotifications(user, applications) {
  const list = applications.map((a) => ({
    id: `app-${a.id}-${a.status}`,
    type: "application",
    title: `${a.title}: ${a.status}`,
    message:
      a.status === "New"
        ? "Received — our team will review it and get in touch."
        : `Status updated to ${a.status}.`,
    date: shortDate(a.createdAt),
    at: a.createdAt,
  }));
  if (user?.joinedAt) {
    list.push({
      id: "welcome",
      type: "welcome",
      title: "Welcome to Career Lab",
      message: "Track your enquiries, applications and referrals here.",
      date: shortDate(user.joinedAt),
      at: user.joinedAt,
    });
  }
  return list.sort((x, y) =>
    String(y.at || "").localeCompare(String(x.at || "")),
  );
}

const READ_KEY = "franchisex_read_notifications";
function readIds() {
  try {
    return new Set(JSON.parse(localStorage.getItem(READ_KEY) || "[]"));
  } catch {
    return new Set();
  }
}

const NAV_ITEMS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "profile", label: "My Profile", icon: UserRound },
  { id: "applications", label: "My Applications", icon: ClipboardList },
  { id: "referrals", label: "My Referrals", icon: Users },
  { id: "notifications", label: "Notifications", icon: Bell },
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
  New: "bg-amber-400/10 text-amber-300 ring-amber-400/20",
  Qualified: "bg-violet-400/10 text-violet-300 ring-violet-400/20",
  Matched: "bg-violet-400/10 text-violet-300 ring-violet-400/20",
  Approved: "bg-emerald-400/10 text-emerald-300 ring-emerald-400/20",
  Listed: "bg-emerald-400/10 text-emerald-300 ring-emerald-400/20",
  Closed: "bg-slate-400/10 text-slate-300 ring-slate-400/20",
  Rejected: "bg-rose-400/10 text-rose-300 ring-rose-400/20",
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

function Overview({
  user,
  setSection,
  notifications,
  applications = [],
  referrals = [],
}) {
  const firstName = user.fullName?.split(" ")[0] || "there";
  const chart = monthlyChart(applications, referrals);
  const peak = Math.max(
    1,
    ...chart.map((d) => Math.max(d.applications, d.referrals)),
  );
  const activity = recentActivity(user, applications, referrals).slice(0, 4);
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
          value={applications.length}
          detail="Across all programmes"
        />
        <MetricCard
          icon={Clock3}
          label="In progress"
          value={
            applications.filter((a) => !DONE_STATUSES.includes(a.status)).length
          }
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
          value={referrals.length}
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
            {chart.map((d) => (
              <div key={d.key} className="flex flex-col items-center gap-2">
                <div className="flex h-32 w-full items-end justify-center gap-1.5">
                  <div
                    title={`${d.referrals} referrals`}
                    className="w-3 rounded-t-md bg-gradient-to-t from-cyan-600 to-cyan-300/80 transition-all hover:brightness-125"
                    style={{
                      height: `${Math.max(4, (d.referrals / peak) * 100)}%`,
                    }}
                  />
                  <div
                    title={`${d.applications} applications`}
                    className="w-3 rounded-t-md bg-gradient-to-t from-blue-700 to-blue-400 transition-all hover:brightness-125"
                    style={{
                      height: `${Math.max(4, (d.applications / peak) * 100)}%`,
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
              <i className="h-2.5 w-2.5 rounded-sm bg-cyan-300" /> Referrals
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
            {activity.length === 0 && (
              <p className="text-sm text-slate-500">
                No activity yet. Send an enquiry or refer someone to get
                started.
              </p>
            )}
            {activity.map((item) => (
              <div key={item.id} className="flex gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-blue-500/10 text-blue-300">
                  {item.kind === "application" ? (
                    <FileText size={16} />
                  ) : item.kind === "referral" ? (
                    <Send size={16} />
                  ) : (
                    <UserRound size={16} />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-200">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    {shortDate(item.at)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

function Applications({ applications, location, navigate, loading, error }) {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const selectedId = new URLSearchParams(location.search).get("application");
  const selected =
    applications.find((application) => application.id === selectedId) || null;
  const openDetails = (application) => {
    navigate(
      `/account?section=applications&application=${encodeURIComponent(application.id)}`,
    );
  };
  const closeDetails = () => {
    navigate("/account?section=applications");
  };
  const filtered = applications.filter(
    (a) =>
      (filter === "All" || a.status === filter) &&
      `${a.id} ${a.title} ${a.category}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  return (
    <div className="space-y-5">
      {!selected && (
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
              {[...new Set(applications.map((a) => a.status))].map((s) => (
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
                    onClick={() => openDetails(a)}
                    className="rounded-lg border border-blue-200/15 px-3 py-2 text-xs font-semibold text-blue-200 hover:border-blue-400/40 hover:bg-blue-500/10"
                  >
                    Details
                  </button>
                </div>
              </div>
            ))}
            {filtered.length === 0 && (
              <p className="rounded-xl border border-dashed border-blue-100/15 p-8 text-center text-sm text-slate-500">
                {loading
                  ? "Loading your applications..."
                  : error
                    ? error
                    : applications.length === 0
                      ? "You have not submitted any forms yet."
                      : "No applications match your search."}
              </p>
            )}
          </div>
        </Panel>
      )}
      {selected && (
        <Panel className="p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[.2em] text-blue-300">
                Application details
              </p>
              <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                {selected.title}
              </h2>
              <p className="mt-2 text-xs text-slate-500">
                {selected.id} · {selected.category}
              </p>
            </div>
            <button
              type="button"
              onClick={closeDetails}
              className="inline-flex items-center gap-2 rounded-xl border border-blue-200/15 px-3 py-2 text-sm font-semibold text-blue-200 transition hover:bg-blue-500/10"
            >
              <ArrowRight className="rotate-180" size={16} /> Back to
              applications
            </button>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-blue-100/10 bg-[#0d2040] p-4">
              <p className="text-xs text-slate-500">Current status</p>
              <div className="mt-2">
                <Status value={selected.status} />
              </div>
            </div>
            <div className="rounded-xl border border-blue-100/10 bg-[#0d2040] p-4">
              <p className="text-xs text-slate-500">Submitted on</p>
              <p className="mt-2 text-sm font-semibold text-white">
                {selected.submitted || "Not available"}
              </p>
            </div>
            <div className="rounded-xl border border-blue-100/10 bg-[#0d2040] p-4 sm:col-span-2">
              <p className="text-xs text-slate-500">Application category</p>
              <p className="mt-2 text-sm font-semibold text-white">
                {selected.category || "Not specified"}
              </p>
            </div>
          </div>
          <div className="mt-5 rounded-xl border border-blue-100/10 bg-[#0d2040] p-4">
            <h3 className="text-sm font-semibold text-white">Latest update</h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              {selected.detail ||
                "Your application has been received. The Career Lab team will share an update when its status changes."}
            </p>
          </div>
        </Panel>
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

function Profile({ user, onSave }) {
  const [profile, setProfile] = useState({
    fullName: user.fullName || user.name || "",
    email: user.email || "",
    phone: user.phone || "",
    location: user.location || "",
    bio: user.bio || "",
    company: user.company || "",
    website: user.website || "",
    profileImage:
      user.profileImage || user.avatar || user.photoURL || user.image || "",
  });
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [imageError, setImageError] = useState(false);
  const update = (key, value) => {
    setProfile((p) => ({ ...p, [key]: value }));
    setSaved(false);
  };
  const completionFields = [
    profile.fullName,
    profile.email,
    profile.phone,
    profile.location,
    profile.bio,
    profile.company,
    profile.website,
  ];
  const completion = Math.round(
    (completionFields.filter((value) => String(value || "").trim()).length /
      completionFields.length) *
      100,
  );
  const initials =
    profile.fullName
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "U";
  const field = (label, key, type = "text", placeholder = "") => (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold text-slate-300">
        {label}
      </span>
      {!editing || key === "email" ? (
        <div className="min-h-[44px] rounded-xl border border-blue-100/10 bg-[#07152d]/70 px-3.5 py-3 text-sm text-slate-300">
          {profile[key] || (
            <span className="text-slate-600">Not added yet</span>
          )}
        </div>
      ) : key === "phone" ? (
        <CountryPhoneInput
          value={profile[key]}
          onChange={(value) => update(key, value)}
        />
      ) : (
        <input
          type={type}
          value={profile[key]}
          placeholder={placeholder}
          onChange={(e) => update(key, e.target.value)}
          className="w-full rounded-xl border border-blue-100/10 bg-[#07152d] px-3.5 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400"
        />
      )}
    </label>
  );
  const handleImage = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    if (file.size > 2 * 1024 * 1024) {
      window.alert("Please choose an image smaller than 2 MB.");
      event.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      update("profileImage", String(reader.result));
      setImageError(false);
    };
    reader.readAsDataURL(file);
  };
  const submit = async (event) => {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setSaveError("");
    try {
      await onSave(profile); // PATCH /me
      setEditing(false);
      setSaved(true);
    } catch (error) {
      setSaveError(errorText(error));
    } finally {
      setSaving(false);
    }
  };
  return (
    <div className="space-y-5">
      <div className="relative overflow-hidden rounded-3xl border border-blue-300/15 bg-gradient-to-r from-[#10356f] via-[#124b91] to-[#087fae] p-5 sm:p-7">
        <div className="pointer-events-none absolute -right-10 -top-24 h-64 w-64 rounded-full border border-white/10" />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-cyan-200">
              Your account
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              My Profile
            </h2>
            <p className="mt-2 max-w-xl text-sm text-blue-100/80">
              Manage your personal information and keep your Career Lab profile
              up to date.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setEditing((value) => !value);
              setSaved(false);
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            {editing ? <X size={16} /> : <Pencil size={16} />}{" "}
            {editing ? "Cancel editing" : "Edit profile"}
          </button>
        </div>
      </div>
      <div className="grid gap-5 xl:grid-cols-[.78fr_1.22fr]">
        <div className="space-y-5">
          <Panel className="p-6 sm:p-7">
            <div className="flex flex-col items-center text-center">
              <div className="relative">
                <div className="grid h-28 w-28 place-items-center overflow-hidden rounded-full border-4 border-blue-300/25 bg-gradient-to-br from-blue-500 to-cyan-400 text-3xl font-bold text-white shadow-xl shadow-blue-950/40">
                  {profile.profileImage && !imageError ? (
                    <img
                      src={profile.profileImage}
                      alt="Profile"
                      onError={() => setImageError(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    initials
                  )}
                </div>
                {editing && (
                  <label
                    htmlFor="profile-photo-upload"
                    title="Upload profile photo"
                    className="absolute bottom-0 right-0 grid h-9 w-9 cursor-pointer place-items-center rounded-full border-2 border-[#0b1932] bg-blue-500 text-white shadow-lg transition hover:bg-cyan-500"
                  >
                    <Camera size={16} />
                  </label>
                )}
                <input
                  id="profile-photo-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImage}
                  className="hidden"
                  disabled={!editing}
                />
              </div>
              <h3 className="mt-4 text-xl font-bold text-white">
                {profile.fullName || "Your name"}
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                {profile.email || "Add your email address"}
              </p>
              <span className="mt-3 rounded-full border border-blue-300/20 bg-blue-500/10 px-3 py-1 text-[11px] font-semibold text-blue-200">
                {/franchisor/i.test(
                  `${user.accountType || ""} ${user.role || ""}`,
                )
                  ? "Franchisor Account"
                  : "Franchisee Account"}
              </span>
            </div>
            <div className="mt-6 border-t border-blue-100/10 pt-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-white">
                  Profile completion
                </p>
                <strong className="text-lg text-cyan-300">{completion}%</strong>
              </div>
              <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-[#07152d]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500"
                  style={{ width: `${completion}%` }}
                />
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-500">
                {completion === 100
                  ? "Great! Your profile is complete."
                  : "Complete the remaining details to make your profile more informative."}
              </p>
            </div>
            <div className="mt-5 space-y-3 border-t border-blue-100/10 pt-5 text-sm text-slate-400">
              <p className="flex items-center gap-2 break-all">
                <Mail size={15} className="shrink-0 text-blue-300" />
                {profile.email || "Email not added"}
              </p>
              <p className="flex items-center gap-2">
                <MapPin size={15} className="shrink-0 text-blue-300" />
                {profile.location || "Location not added"}
              </p>
              <p className="flex items-center gap-2">
                <CalendarDays size={15} className="shrink-0 text-blue-300" />
                Member since {user.joinedAt || "2026"}
              </p>
            </div>
          </Panel>
          <Panel className="p-5">
            <p className="text-xs font-bold uppercase tracking-[.16em] text-blue-300">
              Profile tip
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Add a clear photo, contact details and a short introduction so the
              Career Lab team can identify and assist you more easily.
            </p>
          </Panel>
        </div>
        <Panel className="p-5 sm:p-6">
          <PanelHeading
            eyebrow="Personal information"
            title="Profile details"
          />
          <form onSubmit={submit} className="mt-5 grid gap-4 sm:grid-cols-2">
            {field("Full name", "fullName", "text", "Enter your full name")}
            {field("Email address", "email", "email", "name@example.com")}
            {field("Phone number", "phone", "text", "Phone number")}
            {field("Location", "location", "text", "City, State, Country")}
            {field(
              "Company / Brand name",
              "company",
              "text",
              "Your company or brand",
            )}
            {field(
              "Website / Portfolio",
              "website",
              "url",
              "https://example.com",
            )}
            <label className="block sm:col-span-2">
              <span className="mb-2 block text-xs font-semibold text-slate-300">
                About you
              </span>
              {editing ? (
                <textarea
                  rows="5"
                  value={profile.bio}
                  placeholder="Write a short introduction..."
                  onChange={(e) => update("bio", e.target.value)}
                  className="w-full resize-y rounded-xl border border-blue-100/10 bg-[#07152d] px-3.5 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400"
                />
              ) : (
                <div className="min-h-[112px] rounded-xl border border-blue-100/10 bg-[#07152d]/70 px-3.5 py-3 text-sm leading-6 text-slate-300">
                  {profile.bio || (
                    <span className="text-slate-600">Not added yet</span>
                  )}
                </div>
              )}
            </label>
            {editing && (
              <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-500"
                >
                  <Save size={16} /> {saving ? "Saving..." : "Save changes"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProfile({
                      fullName: user.fullName || user.name || "",
                      email: user.email || "",
                      phone: user.phone || "",
                      location: user.location || "",
                      bio: user.bio || "",
                      company: user.company || "",
                      website: user.website || "",
                      profileImage:
                        user.profileImage ||
                        user.avatar ||
                        user.photoURL ||
                        user.image ||
                        "",
                    });
                    setEditing(false);
                  }}
                  className="rounded-xl border border-blue-100/15 px-4 py-3 text-sm font-semibold text-slate-300 hover:bg-white/5"
                >
                  Discard
                </button>
              </div>
            )}
            {saved && (
              <p className="text-xs font-medium text-emerald-300 sm:col-span-2">
                Profile updated successfully.
              </p>
            )}
            {saveError && (
              <p
                role="alert"
                className="text-xs font-medium text-rose-300 sm:col-span-2"
              >
                {saveError}
              </p>
            )}
            {!editing && (
              <p className="text-xs text-slate-500 sm:col-span-2">
                Select “Edit profile” to update your information or upload a
                profile photo.
              </p>
            )}
          </form>
        </Panel>
      </div>
    </div>
  );
}

function Analytics({ applications = [], referrals = [] }) {
  const chart = monthlyChart(applications, referrals);
  const max = Math.max(
    1,
    ...chart.map((d) => Math.max(d.applications, d.referrals)),
  );
  const visits = referrals.reduce((sum, r) => sum + (r.clicks || 0), 0);
  const joined = referrals.filter((r) =>
    ["Registered", "Converted"].includes(r.status),
  ).length;
  const range = `${chart[0].month} – ${chart[chart.length - 1].month} ${new Date().getFullYear()}`;
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          icon={TrendingUp}
          label="Referral link visits"
          value={visits}
          detail="Clicks on your referral links"
        />
        <MetricCard
          icon={FileText}
          label="Applications submitted"
          value={applications.length}
          detail="All your enquiries and forms"
          tint="violet"
        />
        <MetricCard
          icon={ArrowUpRight}
          label="Referrals registered"
          value={joined}
          detail={`Out of ${referrals.length} people referred`}
          tint="green"
        />
      </div>
      <Panel className="p-5 sm:p-6">
        <PanelHeading
          eyebrow="Performance snapshot"
          title="Monthly engagement"
          action={
            <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-200">
              {range}
            </span>
          }
        />
        <div className="mt-6 flex h-64 items-end gap-3 border-b border-l border-blue-100/10 px-3 pb-2 sm:gap-6">
          {chart.map((d) => (
            <div
              key={d.key}
              className="flex h-full flex-1 flex-col items-center justify-end gap-2"
            >
              <div className="flex h-[88%] w-full items-end justify-center gap-1.5">
                <div
                  className="w-[38%] rounded-t-lg bg-gradient-to-t from-cyan-700 to-cyan-300 transition hover:brightness-125"
                  style={{
                    height: `${Math.max(2, (d.referrals / max) * 100)}%`,
                  }}
                  title={`${d.referrals} referrals`}
                />
                <div
                  className="w-[38%] rounded-t-lg bg-gradient-to-t from-blue-800 to-blue-400 transition hover:brightness-125"
                  style={{
                    height: `${Math.max(2, (d.applications / max) * 100)}%`,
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
            <i className="h-2.5 w-2.5 rounded bg-cyan-300" /> Referrals
          </span>
          <span className="inline-flex items-center gap-2">
            <i className="h-2.5 w-2.5 rounded bg-blue-400" /> Applications
          </span>
        </div>
      </Panel>
      <Panel className="p-5">
        <PanelHeading eyebrow="Insight" title="Your activity at a glance" />
        <p className="mt-3 text-sm leading-6 text-slate-400">
          {applications.length || referrals.length
            ? `You have sent ${applications.length} application${applications.length === 1 ? "" : "s"} and referred ${referrals.length} ${referrals.length === 1 ? "person" : "people"}; your referral links were opened ${visits} time${visits === 1 ? "" : "s"}. Keep your profile updated and check notifications for status changes.`
            : "No activity yet. Send an enquiry from the Contact, Become a Franchisee or List Your Brand page, or share a referral link — it will show here."}
        </p>
      </Panel>
    </div>
  );
}

function Support({ user, applications = [] }) {
  const [form, setForm] = useState({
    subject: "Application status",
    message: "",
    priority: "Normal",
  });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [submitConsultationForm] = useSubmitConsultationFormMutation();
  // the user's real support requests (sent from here earlier)
  const tickets = applications
    .filter((a) => a.title.includes("Support:"))
    .map((a) => ({
      id: String(a.id).slice(-6).toUpperCase(),
      subject: a.title.replace(/^Consultation — Support:\s*/, ""),
      status: a.status,
      date: a.submitted,
    }));
  const submit = async (e) => {
    e.preventDefault();
    if (!form.message.trim() || sending) return;
    setSending(true);
    setError("");
    try {
      // POST /forms/consultation — reaches the team like any enquiry
      await submitConsultationForm({
        name: user?.fullName || user?.email || "Website user",
        email: user?.email || "",
        phone: user?.phone || "Not provided",
        interest: `Support: ${form.subject}`,
        message: `[${form.priority} priority] ${form.message.trim()}`,
      }).unwrap();
      setForm((f) => ({ ...f, message: "" }));
      setSent(true);
    } catch (err) {
      setError(errorText(err));
    } finally {
      setSending(false);
    }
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
          Tell us what you need help with. Our team gets your request and
          replies by email or phone.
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
          <button
            disabled={sending}
            className="support-submit-button inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-500"
          >
            <Send size={15} /> {sending ? "Sending…" : "Submit request"}
          </button>
          {sent && (
            <p className="text-xs text-emerald-300">
              Request sent. Our team will get back to you soon.
            </p>
          )}
          {error && (
            <p className="text-xs text-red-300" role="alert">
              {error}
            </p>
          )}
        </form>
      </Panel>
      <Panel className="p-5">
        <PanelHeading eyebrow="Your requests" title="Support tickets" />
        <div className="mt-5 space-y-3">
          {tickets.length === 0 && (
            <p className="text-sm text-slate-500">No support requests yet.</p>
          )}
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
  const { user, authReady, logout, updateProfile } = useAuth();
  const {
    applications,
    loading: applicationsLoading,
    error: applicationsError,
  } = useSubmissions();
  const { referrals } = useReferrals();
  const validSections = NAV_ITEMS.map((item) => item.id);
  const requestedSection = new URLSearchParams(location.search).get("section");
  const [section, setSection] = useState(
    validSections.includes(requestedSection) ? requestedSection : "overview",
  );
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarHoverExpanded, setSidebarHoverExpanded] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const isSidebarCollapsed = sidebarCollapsed && !sidebarHoverExpanded;
  useEffect(() => {
    if (validSections.includes(requestedSection)) setSection(requestedSection);
  }, [requestedSection]);

  // Keep the page from scrolling behind the mobile drawer while it is open.
  useEffect(() => {
    if (!mobileSidebarOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileSidebarOpen]);
  const [readSet, setReadSet] = useState(readIds);
  const notifications = useMemo(
    () =>
      buildNotifications(user, applications).map((n) => ({
        ...n,
        unread: !readSet.has(n.id),
      })),
    [user, applications, readSet],
  );
  // Notifications() calls setNotifications(list => list with unread:false)
  const setNotifications = (update) => {
    const next = typeof update === "function" ? update(notifications) : update;
    const ids = new Set(readSet);
    next.forEach((n) => {
      if (!n.unread) ids.add(n.id);
    });
    setReadSet(ids);
    try {
      localStorage.setItem(READ_KEY, JSON.stringify([...ids].slice(-500)));
    } catch {
      // storage blocked: read state lasts for this visit only
    }
  };
  const unread = useMemo(
    () => notifications.filter((n) => n.unread).length,
    [notifications],
  );
  // Wait until Redux has finished checking the saved session.
  if (!authReady) {
    return (
      <main className="min-h-screen grid place-items-center bg-[#071329] text-white">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-400/20 border-t-blue-500" />
          <p className="text-sm text-slate-300">Checking your session...</p>
        </div>
      </main>
    );
  }

  // Show login option if no authenticated user exists.
  if (!user) {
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
            Your dashboard is available after you sign in.
          </p>

          <button
            onClick={() =>
              navigate("/", {
                state: { openLogin: true },
              })
            }
            className="mt-6 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-500"
          >
            Go to sign in
          </button>
        </div>
      </main>
    );
  }
  const active = NAV_ITEMS.find((n) => n.id === section) || NAV_ITEMS[0];
  const content =
    section === "overview" ? (
      <Overview
        user={user}
        setSection={setSection}
        notifications={notifications}
        applications={applications}
        referrals={referrals}
      />
    ) : section === "applications" ? (
      <Applications
        applications={applications}
        location={location}
        navigate={navigate}
        loading={applicationsLoading}
        error={applicationsError}
      />
    ) : section === "notifications" ? (
      <Notifications
        notifications={notifications}
        setNotifications={setNotifications}
      />
    ) : section === "profile" ? (
      <Profile user={user} onSave={updateProfile} />
    ) : section === "referrals" ? (
      <ReferralDashboard embedded />
    ) : section === "charts" ? (
      <Analytics applications={applications} referrals={referrals} />
    ) : (
      <Support user={user} applications={applications} />
    );
  const accountTypeLabel = /franchisor/i.test(
    `${user.accountType || ""} ${user.role || ""}`,
  )
    ? "Franchisor Account"
    : "Franchisee Account";
  const displayName = user.fullName || user.name || user.email || "Member";
  const avatarImage =
    user.profileImage || user.avatar || user.photoURL || user.image;
  const signOut = () => {
    logout();
    navigate("/");
  };
  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_15%_0%,rgba(29,78,216,.14),transparent_38%),radial-gradient(ellipse_at_100%_30%,rgba(8,145,178,.08),transparent_35%)] text-slate-100">
      <header className="sticky top-0 z-40 border-b border-blue-100/10 bg-[#071329]/95 px-4 py-3 shadow-lg shadow-black/20 backdrop-blur-xl sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (window.innerWidth >= 1024) setSidebarCollapsed((v) => !v);
                else setMobileSidebarOpen((v) => !v);
              }}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-blue-200/15 bg-[#102344] text-blue-100 transition hover:bg-blue-500/20"
              aria-label="Toggle dashboard sidebar"
            >
              <Menu size={21} />
            </button>
            <div className="min-w-0">
              <p className="text-[10px] font-bold tracking-[.2em] text-blue-300">
                CAREER LAB CONSULTING
              </p>
              <h1 className="truncate text-lg font-bold text-white sm:text-xl">
                Dashboard
              </h1>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setSection("profile");
                navigate("/account?section=profile");
              }}
              title="Open my profile"
              className="group flex items-center gap-2.5 rounded-xl p-1.5 text-left transition hover:bg-blue-500/10"
            >
              {avatarImage ? (
                <img
                  src={avatarImage}
                  alt={displayName}
                  className="h-10 w-10 rounded-full border border-blue-300/30 object-cover"
                />
              ) : (
                <span className="grid h-10 w-10 place-items-center rounded-full border border-blue-300/30 bg-gradient-to-br from-blue-500 to-cyan-500 text-sm font-bold text-white">
                  {displayName.trim().charAt(0).toUpperCase()}
                </span>
              )}
              <span className="hidden min-w-0 sm:block">
                <span className="block max-w-[170px] truncate text-sm font-semibold text-white">
                  {displayName}
                </span>
                <span className="block text-[11px] text-blue-300">
                  {accountTypeLabel}
                </span>
              </span>
            </button>
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center gap-2 rounded-xl border border-rose-400/20 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-300 transition hover:bg-rose-500/20 sm:px-4 sm:text-sm"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </div>
      </header>
      <div className="mx-auto flex max-w-[1700px]">
        <aside
          onMouseEnter={() => {
            if (sidebarCollapsed) setSidebarHoverExpanded(true);
          }}
          onMouseLeave={() => setSidebarHoverExpanded(false)}
          className={`${mobileSidebarOpen ? "fixed left-0 top-[65px] bottom-0 z-[70] flex w-[min(85vw,270px)] flex-col overflow-x-hidden overflow-y-auto overscroll-contain bg-[#08162d] shadow-2xl shadow-black/40" : "hidden"} lg:sticky lg:top-[65px] lg:z-auto lg:flex lg:h-[calc(100vh-65px)] lg:shrink-0 ${isSidebarCollapsed ? "lg:w-[78px]" : "lg:w-[270px]"} flex-col border-r border-blue-100/10 bg-[#08162d]/[.98] p-3 transition-[width,transform] duration-200`}
        >
          <div className="mb-4 flex items-center justify-between px-2 pt-2">
            <span
              className={`${isSidebarCollapsed ? "lg:hidden" : ""} text-[10px] font-bold tracking-[.18em] text-slate-500`}
            >
              WORKSPACE MENU
            </span>
            <button
              type="button"
              onClick={() => {
                setSidebarCollapsed((v) => !v);
                setSidebarHoverExpanded(false);
              }}
              className="hidden rounded-lg p-2 text-slate-400 hover:bg-blue-500/10 hover:text-white lg:block"
              aria-label="Collapse or expand sidebar"
            >
              {isSidebarCollapsed ? (
                <PanelLeftOpen size={18} />
              ) : (
                <PanelLeftClose size={18} />
              )}
            </button>
          </div>
          <nav
            aria-label="Dashboard sections"
            style={{
              // Override the site's global mobile `nav` rules. Those rules
              // position every nav absolutely below its header, which pushed
              // dashboard links out of the visible sidebar.
              display: "flex",
              position: "static",
              top: "auto",
              right: "auto",
              left: "auto",
              flexDirection: "column",
              flex: "0 0 auto",
              width: "100%",
              margin: 0,
              padding: 0,
              border: 0,
              background: "transparent",
              gap: "0.375rem",
            }}
            className="relative z-[71] !flex flex-col gap-1.5 bg-[#08162d]"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                title={isSidebarCollapsed ? item.label : undefined}
                onClick={() => {
                  setSection(item.id);
                  setMobileSidebarOpen(false);
                  navigate(`/account?section=${item.id}`);
                }}
                aria-current={section === item.id ? "page" : undefined}
                className={`relative z-[72] flex min-h-11 items-center gap-3 rounded-xl bg-transparent px-3 py-2.5 text-left text-sm font-semibold text-slate-200 opacity-100 transition ${isSidebarCollapsed ? "lg:justify-center lg:px-2" : ""} ${section === item.id ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-950/30" : "text-slate-400 hover:bg-blue-500/10 hover:text-white"}`}
              >
                <item.icon size={19} className="shrink-0" />
                <span className={isSidebarCollapsed ? "lg:hidden" : ""}>
                  {item.label}
                </span>
                {item.id === "notifications" && unread > 0 && (
                  <span
                    className={`${isSidebarCollapsed ? "absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full border-2 border-[#08162d] bg-rose-500 px-1 text-[9px] font-bold text-white" : "ml-auto rounded-full bg-white/15 px-2 py-0.5 text-[10px]"}`}
                  >
                    {unread}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </aside>
        {mobileSidebarOpen && (
          <button
            type="button"
            aria-label="Close dashboard menu"
            onClick={() => setMobileSidebarOpen(false)}
            className="fixed inset-x-0 bottom-0 top-[65px] z-[60] bg-black/55 lg:hidden"
          />
        )}
        <section className="min-w-0 flex-1 px-3 py-6 sm:px-5 lg:px-8 lg:py-8">
          <div className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span>Dashboard</span>
            <span>/</span>
            <span className="font-semibold text-blue-200">{active.label}</span>
          </div>
          {content}
        </section>
      </div>
    </main>
  );
}
function LockKeyholeFallback() {
  return <ShieldCheck size={24} />;
}
