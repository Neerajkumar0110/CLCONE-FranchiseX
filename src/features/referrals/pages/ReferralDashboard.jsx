import { useMemo, useState } from "react";
import CountryPhoneInput from "../../../components/forms/CountryPhoneInput";
import { Link } from "react-router-dom";
import {
  ArrowDownToLine,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  Check,
  CheckCircle2,
  Clock3,
  Copy,
  ExternalLink,
  Filter,
  Handshake,
  Plus,
  Search,
  Share2,
  Sparkles,
  Trash2,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { getPortal, REFERRAL_PORTALS } from "../lib/referralConfig";
import { useReferrals } from "../../../context/ReferralContext";

const statusStyles = {
  Pending: "border-amber-400/25 bg-amber-400/10 text-amber-200",
  Contacted: "border-sky-400/25 bg-sky-400/10 text-sky-200",
  Registered: "border-violet-400/25 bg-violet-400/10 text-violet-200",
  Converted: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200",
};
const inputClass =
  "w-full rounded-xl border border-blue-200/15 bg-[#07152d] px-3.5 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/15";

function Metric({ icon: Icon, label, value, detail, tone = "blue" }) {
  const tones = {
    blue: "from-blue-500/20 to-cyan-500/5 text-blue-300",
    violet: "from-violet-500/20 to-blue-500/5 text-violet-300",
    green: "from-emerald-500/20 to-teal-500/5 text-emerald-300",
    amber: "from-amber-500/20 to-orange-500/5 text-amber-300",
  };
  return (
    <div className="rounded-2xl border border-blue-100/10 bg-[#0b1932]/90 p-5 shadow-[0_18px_45px_rgba(0,0,0,.16)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.15em] text-slate-400">
            {label}
          </p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-white">
            {value}
          </p>
          <p className="mt-1 text-xs text-slate-500">{detail}</p>
        </div>
        <span
          className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${tones[tone]}`}
        >
          <Icon size={20} />
        </span>
      </div>
    </div>
  );
}

export default function ReferralDashboard({ embedded = false }) {
  const {
    referrals,
    loading,
    error: apiError,
    clearError,
    createReferral: createReferralApi,
    updateReferral,
    removeReferral: removeReferralApi,
  } = useReferrals();
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [copied, setCopied] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    audience: "Student",
    opportunity: "internship",
    notes: "",
    consent: false,
  });
  const baseUrl = window.location.origin;

  const stats = useMemo(
    () => ({
      total: referrals.length,
      clicks: referrals.reduce((sum, item) => sum + (item.clicks || 0), 0),
      active: referrals.filter((item) =>
        ["Pending", "Contacted", "Registered"].includes(item.status),
      ).length,
      converted: referrals.filter((item) => item.status === "Converted").length,
    }),
    [referrals],
  );

  const filtered = useMemo(
    () =>
      referrals.filter((item) => {
        const matchesSearch =
          `${item.name} ${item.email} ${item.code} ${getPortal(item.opportunity).label}`
            .toLowerCase()
            .includes(search.toLowerCase());
        return (
          matchesSearch &&
          (statusFilter === "All" || item.status === statusFilter)
        );
      }),
    [referrals, search, statusFilter],
  );

  const updateForm = (key, value) =>
    setForm((current) => ({ ...current, [key]: value }));

  // POST /referrals
  const createReferral = async (event) => {
    event.preventDefault();
    if (!form.consent || saving) return;
    setSaving(true);
    const record = await createReferralApi({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      audience: form.audience,
      opportunity: form.opportunity,
      notes: form.notes.trim(),
    });
    setSaving(false);
    if (!record) return; // error text is shown by the toast below
    setForm({
      name: "",
      email: "",
      phone: "",
      audience: "Student",
      opportunity: "internship",
      notes: "",
      consent: false,
    });
    setShowForm(false);
    setCopied(`created:${record.code}`);
  };

  // DELETE /referrals/:id
  const removeReferral = async (item) => {
    if (!window.confirm(`Delete the referral for ${item.name}?`)) return;
    await removeReferralApi(item.id);
  };
  const referralUrl = (item) => `${baseUrl}/referral/${item.code}`;
  const copyLink = async (item) => {
    const textToCopy = referralUrl(item);

    try {
      // Clipboard API is available only in secure contexts in many browsers.
      if (navigator.clipboard?.writeText && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(textToCopy);
          setCopied(item.code);
          return;
        } catch {
          // Continue with the compatibility fallback below.
        }
      }

      // Fallback for browsers/hosts where navigator.clipboard is unavailable.
      const textArea = document.createElement("textarea");
      textArea.value = textToCopy;
      textArea.setAttribute("readonly", "");
      textArea.style.position = "fixed";
      textArea.style.left = "-9999px";
      textArea.style.top = "0";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      textArea.setSelectionRange(0, textArea.value.length);
      const copiedSuccessfully = document.execCommand("copy");
      document.body.removeChild(textArea);

      if (!copiedSuccessfully) throw new Error("Clipboard copy was rejected");
      setCopied(item.code);
    } catch {
      setCopied("copy-error");
    }
  };
  const shareLink = (item) => {
    const portal = getPortal(item.opportunity);
    const message = `Hi ${item.name}, I thought this ${portal.label} opportunity from Career Lab Consulting might be useful for you: ${referralUrl(item)}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };
  const exportCsv = () => {
    const rows = [
      [
        "Name",
        "Email",
        "Phone",
        "Audience",
        "Opportunity",
        "Referral Code",
        "Status",
        "Clicks",
        "Created At",
      ],
      ...filtered.map((item) => [
        item.name,
        item.email,
        item.phone,
        item.audience,
        getPortal(item.opportunity).label,
        item.code,
        item.status,
        item.clicks || 0,
        item.createdAt,
      ]),
    ];
    const csv = rows
      .map((row) =>
        row
          .map((cell) => `"${String(cell ?? "").replaceAll('"', '""')}"`)
          .join(","),
      )
      .join("\n");
    const url = URL.createObjectURL(
      new Blob([csv], { type: "text/csv;charset=utf-8" }),
    );
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "franchisex-referrals.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main
      className={
        embedded
          ? "w-full text-slate-100"
          : "min-h-screen bg-transparent px-4 pb-20 pt-10 text-slate-100 sm:px-6 lg:px-8"
      }
    >
      <div className={embedded ? "w-full" : "mx-auto max-w-7xl"}>
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1.5 text-[11px] font-bold tracking-[.2em] text-blue-300">
              <Sparkles size={13} />{" "}
              {embedded ? "MEMBER REFERRAL CENTER" : "FRANCHISOR WORKSPACE"}
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {embedded ? "My Referral Dashboard" : "Referral Dashboard"}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
              Refer students, job seekers, freelancers and businesses to Career
              Lab Consulting opportunities. Track referral activity and manage
              outcomes.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/franchise"
              className="inline-flex items-center gap-2 rounded-xl border border-blue-200/15 px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:border-blue-400/40 hover:text-white"
            >
              <ExternalLink size={16} /> Explore portals
            </Link>
            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-400 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-900/30 transition hover:-translate-y-0.5 hover:shadow-blue-500/20"
            >
              <Plus size={17} /> New referral
            </button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Metric
            icon={Users}
            label="Total referrals"
            value={stats.total}
            detail="People you've referred"
          />
          <Metric
            icon={TrendingUp}
            label="Link clicks"
            value={stats.clicks}
            detail="Tracked on this browser"
            tone="violet"
          />
          <Metric
            icon={Clock3}
            label="In progress"
            value={stats.active}
            detail="Pending, contacted or registered"
            tone="amber"
          />
          <Metric
            icon={BadgeCheck}
            label="Converted"
            value={stats.converted}
            detail="Marked as successful"
            tone="green"
          />
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
          <section className="rounded-2xl border border-blue-100/10 bg-[#0b1932]/80 p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-500/10 text-blue-300">
                <Handshake size={20} />
              </span>
              <div>
                <h2 className="font-bold text-white">
                  Refer the right opportunity
                </h2>
                <p className="text-xs text-slate-400">
                  Choose a portal based on what the person needs.
                </p>
              </div>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {REFERRAL_PORTALS.map((portal) => (
                <button
                  key={portal.value}
                  onClick={() => {
                    setForm((current) => ({
                      ...current,
                      opportunity: portal.value,
                      audience: portal.audience,
                    }));
                    setShowForm(true);
                  }}
                  className="group flex items-center justify-between rounded-xl border border-blue-100/10 bg-[#07152d]/70 p-4 text-left transition hover:-translate-y-0.5 hover:border-blue-400/35 hover:bg-blue-500/[.07]"
                >
                  <span>
                    <span className="block text-sm font-semibold text-slate-100">
                      {portal.label}
                    </span>
                    <span className="mt-1 block text-xs text-slate-500">
                      Best for: {portal.audience}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={17}
                    className="text-slate-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-300"
                  />
                </button>
              ))}
            </div>
          </section>
          <section className="relative overflow-hidden rounded-2xl border border-blue-300/15 bg-gradient-to-br from-[#123b7a] via-[#0b2550] to-[#08162e] p-6">
            <div className="pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full border border-blue-200/10" />
            <div className="pointer-events-none absolute -right-2 -top-8 h-36 w-36 rounded-full border border-blue-200/10" />
            <div className="relative">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-blue-100">
                <BriefcaseBusiness size={21} />
              </span>
              <h2 className="mt-5 text-xl font-bold text-white">
                Grow your referral network
              </h2>
              <p className="mt-2 text-sm leading-6 text-blue-100/75">
                Share a unique link for every person. Keep a record of
                conversations, update the referral status and update each
                referral as it progresses.
              </p>
              <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-blue-100">
                <CheckCircle2 size={15} /> Unique referral code per lead
              </div>
              <div className="mt-2 flex items-center gap-2 text-xs font-semibold text-blue-100">
                <CheckCircle2 size={15} /> Referral status tracking
              </div>
            </div>
          </section>
        </div>

        <section className="mt-8 overflow-hidden rounded-2xl border border-blue-100/10 bg-[#0b1932]/85">
          <div className="flex flex-col gap-4 border-b border-blue-100/10 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-bold text-white">Your referrals</h2>
              <p className="mt-1 text-xs text-slate-400">
                Manage leads, share referral links and update outcomes.
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <label className="relative">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search referrals..."
                  className={`${inputClass} pl-9 sm:w-56`}
                />
              </label>
              <label className="relative">
                <Filter
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className={`${inputClass} pl-9 sm:w-40`}
                >
                  <option>All</option>
                  {["Pending", "Contacted", "Registered", "Converted"].map(
                    (status) => (
                      <option key={status}>{status}</option>
                    ),
                  )}
                </select>
              </label>
              <button
                onClick={exportCsv}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-200/15 px-3.5 py-2.5 text-sm font-semibold text-slate-300 transition hover:border-blue-400/40 hover:text-white"
              >
                <ArrowDownToLine size={16} /> Export CSV
              </button>
            </div>
          </div>
          {filtered.length ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left text-sm">
                <thead className="bg-[#07152d]/70 text-[11px] uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Referred person</th>
                    <th className="px-4 py-3 font-semibold">Opportunity</th>
                    <th className="px-4 py-3 font-semibold">Referral link</th>
                    <th className="px-4 py-3 font-semibold">Clicks</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-5 py-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-blue-100/[.07]">
                  {filtered.map((item) => (
                    <tr
                      key={item.id}
                      className="transition hover:bg-blue-500/[.035]"
                    >
                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-100">
                          {item.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {item.email} · {item.audience}
                        </p>
                      </td>
                      <td className="px-4 py-4">
                        <p className="text-slate-200">
                          {getPortal(item.opportunity).label}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {new Date(item.createdAt).toLocaleDateString()}
                        </p>
                      </td>
                      <td className="px-4 py-4">
                        <span className="rounded-md bg-blue-500/10 px-2 py-1 font-mono text-xs text-blue-200">
                          {item.code}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-slate-300">
                        {item.clicks || 0}
                      </td>
                      <td className="px-4 py-4">
                        <select
                          aria-label={`Update ${item.name} status`}
                          value={item.status}
                          onChange={(e) =>
                            updateReferral(item.id, { status: e.target.value })
                          }
                          className={`rounded-full border px-3 py-1.5 text-xs font-semibold outline-none ${statusStyles[item.status] || statusStyles.Pending} bg-[#0b1932]`}
                        >
                          {[
                            "Pending",
                            "Contacted",
                            "Registered",
                            "Converted",
                          ].map((status) => (
                            <option key={status}>{status}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => copyLink(item)}
                            type="button"
                            title="Copy referral link"
                            aria-label={`Copy referral link for ${item.name}`}
                            className="grid h-8 w-8 place-items-center rounded-lg border border-blue-100/10 text-slate-400 transition hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-blue-200"
                          >
                            <Copy size={14} />
                          </button>
                          <button
                            onClick={() => shareLink(item)}
                            type="button"
                            title="Share on WhatsApp"
                            aria-label={`Share ${item.name}'s referral on WhatsApp`}
                            className="grid h-8 w-8 place-items-center rounded-lg border border-blue-100/10 text-slate-400 transition hover:border-emerald-400/40 hover:bg-emerald-500/10 hover:text-emerald-300"
                          >
                            <Share2 size={14} />
                          </button>
                          <a
                            href={item.destination}
                            target="_blank"
                            rel="noreferrer"
                            title="Open destination portal"
                            aria-label={`Open ${getPortal(item.opportunity).label} portal`}
                            className="grid h-8 w-8 place-items-center rounded-lg border border-blue-100/10 text-slate-400 transition hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-blue-200"
                          >
                            <ExternalLink size={14} />
                          </a>
                          <button
                            onClick={() => removeReferral(item)}
                            type="button"
                            title="Delete referral"
                            aria-label={`Delete referral for ${item.name}`}
                            className="grid h-8 w-8 place-items-center rounded-lg border border-blue-100/10 text-slate-400 transition hover:border-rose-400/40 hover:bg-rose-500/10 hover:text-rose-300"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="px-6 py-14 text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-blue-500/10 text-blue-300">
                <Users size={24} />
              </span>
              <h3 className="mt-4 font-semibold text-white">
                {loading
                  ? "Loading your referrals..."
                  : referrals.length
                    ? "No matching referrals"
                    : "Your referral list is empty"}
              </h3>
              <p className="mx-auto mt-1 max-w-md text-sm text-slate-400">
                {loading
                  ? "Please wait a moment."
                  : referrals.length
                    ? "Try changing your search or status filter."
                    : "Create your first referral to generate a unique shareable link and start tracking it."}
              </p>
              {!referrals.length && !loading && (
                <button
                  onClick={() => setShowForm(true)}
                  className="mt-5 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-500"
                >
                  <Plus size={15} className="mr-1 inline" /> Create first
                  referral
                </button>
              )}
            </div>
          )}
        </section>
        <p className="mt-5 text-center text-[11px] leading-5 text-slate-500">
          Prototype storage: referral records and click counts are saved in this
          browser only. Connect a secure backend and franchisor authentication
          before using this for real customers or cross-device tracking.
        </p>
      </div>

      {showForm && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-[#020817]/85 px-3 pb-6 pt-0 backdrop-blur-md sm:px-6"
          onMouseDown={(event) =>
            event.target === event.currentTarget && setShowForm(false)
          }
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="new-referral-title"
            className="referral-drop w-full max-w-2xl overflow-hidden rounded-b-2xl border border-t-0 border-blue-300/20 bg-[#0b1932] shadow-[0_30px_100px_rgba(0,0,0,.55)]"
          >
            <div className="flex items-start justify-between border-b border-blue-100/10 bg-gradient-to-r from-blue-950 to-[#0b1932] p-5 sm:p-6">
              <div>
                <p className="text-[10px] font-bold tracking-[.2em] text-blue-300">
                  NEW OPPORTUNITY REFERRAL
                </p>
                <h2
                  id="new-referral-title"
                  className="mt-1 text-xl font-bold text-white"
                >
                  Refer someone to Career Lab
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Create a unique referral link for this person.
                </p>
              </div>
              <button
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-white/5 hover:text-white"
                aria-label="Close"
              >
                <X size={19} />
              </button>
            </div>
            <form
              onSubmit={createReferral}
              className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6"
            >
              <label className="grid gap-1.5 text-xs font-semibold text-slate-300 sm:col-span-2">
                Opportunity
                <select
                  required
                  value={form.opportunity}
                  onChange={(e) => {
                    const portal = getPortal(e.target.value);
                    setForm((current) => ({
                      ...current,
                      opportunity: e.target.value,
                      audience: portal.audience,
                    }));
                  }}
                  className={inputClass}
                >
                  {REFERRAL_PORTALS.map((portal) => (
                    <option key={portal.value} value={portal.value}>
                      {portal.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="grid gap-1.5 text-xs font-semibold text-slate-300">
                Person's full name
                <input
                  required
                  value={form.name}
                  onChange={(e) => updateForm("name", e.target.value)}
                  className={inputClass}
                  placeholder="Enter full name"
                />
              </label>
              <label className="grid gap-1.5 text-xs font-semibold text-slate-300">
                Email address
                <input
                  required
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  maxLength={254}
                  pattern="[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+"
                  title="Enter a valid email address, such as name@example.com."
                  value={form.email}
                  onChange={(e) => updateForm("email", e.target.value)}
                  className={inputClass}
                  placeholder="name@example.com"
                />
              </label>
              <label className="grid gap-1.5 text-xs font-semibold text-slate-300">
                Phone number
                <CountryPhoneInput
                  required
                  value={form.phone}
                  onChange={(value) => updateForm("phone", value)}
                  placeholder="Enter phone number"
                  className="referral-phone"
                />
              </label>
              <label className="grid gap-1.5 text-xs font-semibold text-slate-300">
                Recipient category
                <select
                  value={form.audience}
                  onChange={(e) => updateForm("audience", e.target.value)}
                  className={inputClass}
                >
                  {[
                    "Student",
                    "Job Seeker",
                    "Freelancer",
                    "Business Owner",
                    "Entrepreneur",
                    "Other",
                  ].map((value) => (
                    <option key={value}>{value}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-1.5 text-xs font-semibold text-slate-300 sm:col-span-2">
                Notes (optional)
                <textarea
                  value={form.notes}
                  onChange={(e) => updateForm("notes", e.target.value)}
                  rows="2"
                  className={inputClass}
                  placeholder="Add context about this referral"
                />
              </label>
              <div className="flex items-center rounded-xl border border-blue-100/10 bg-[#07152d] p-3 text-xs text-slate-400">
                A unique code and share link will be generated automatically.
              </div>
              <label className="flex items-center gap-2.5 whitespace-nowrap text-[11px] leading-5 text-slate-400 sm:col-span-2 sm:text-xs">
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={(e) => updateForm("consent", e.target.checked)}
                  required
                  className="h-4 w-4 shrink-0 accent-blue-500"
                />
                <span className="min-w-0 overflow-hidden text-ellipsis">
                  I confirm that this person has agreed to be contacted about
                  the selected Career Lab Consulting opportunity.
                </span>
              </label>
              <div className="flex flex-col-reverse gap-2 border-t border-blue-100/10 pt-4 sm:col-span-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-blue-100/15 px-5 py-3 text-sm font-semibold text-slate-300 hover:bg-white/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-gradient-to-r from-blue-600 to-blue-400 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-950/40 hover:brightness-110"
                >
                  <Plus size={16} className="mr-1 inline" />{" "}
                  {saving ? "Creating..." : "Create referral link"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
      {copied && copied !== "copy-error" && (
        <div className="fixed bottom-5 right-5 z-[120] flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-[#092c2a] px-4 py-3 text-sm text-emerald-200 shadow-xl">
          <Check size={16} />
          {copied.startsWith("created:")
            ? "Referral created. Copy or share its link from the table."
            : "Referral link copied."}
          <button
            onClick={() => setCopied("")}
            className="ml-2 text-emerald-100/60 hover:text-white"
          >
            <X size={14} />
          </button>
        </div>
      )}
      {apiError && (
        <div
          role="alert"
          className="fixed bottom-5 left-1/2 z-[130] flex max-w-[90vw] -translate-x-1/2 items-center gap-2 rounded-xl bg-rose-950 px-4 py-3 text-sm text-rose-200 shadow-xl"
        >
          {apiError}
          <button
            onClick={clearError}
            className="ml-2 text-rose-100/60 hover:text-white"
          >
            <X size={14} />
          </button>
        </div>
      )}
      {copied === "copy-error" && (
        <div className="fixed bottom-5 right-5 z-[120] rounded-xl bg-rose-950 px-4 py-3 text-sm text-rose-200">
          Could not copy link. Check browser permissions.
        </div>
      )}
    </main>
  );
}
