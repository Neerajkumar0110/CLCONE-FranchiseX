// Role → sidebar + allowed screens. The server checks every API again; this
// only decides what each role SEES (no irrelevant tabs, no direct-URL access).

const I = {
  dash: "M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z",
  franchisor: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18ZM6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2M10 6h4M10 10h4M10 14h4M10 18h4",
  franchisee: "M3 9l1.5-5h15L21 9M4 9v11h16V9M3 9h18M9 20v-6h6v6",
  collab: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  student: "M22 10 12 5 2 10l10 5 10-5ZM6 12v5c3 3 9 3 12 0v-5",
  map: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0ZM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6",
  refer: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8M19 8v6M22 11h-6",
  list: "M9 2h6v4H9zM16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M12 11h4M12 16h4M8 11h.01M8 16h.01",
  track: "M22 12h-4l-3 9L9 3l-3 9H2",
  docs: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M9 15l2 2 4-4",
  fees: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",
  reports: "M12 16v5M16 14v7M20 10v11M22 3l-8.6 8.6a.5.5 0 0 1-.7 0L9.4 8.4a.5.5 0 0 0-.7 0L2 15M4 18v3M8 14v7",
  admit: "M22 10 12 5 2 10l10 5 10-5ZM6 12v5c3 3 9 3 12 0v-5",
  money: "M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  history: "M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l4 2",
  user: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8",
  shield: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
  gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68 1.65 1.65 0 0 0 10 3.17V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z",
  log: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8",
};

/** The user's role for menus: superadmin / admin / franchisor / franchisee / collaborator / student. */
export const roleOf = (user) => (user && ["admin", "superadmin"].includes(user.role) ? user.role : user?.accountType || "franchisee");
export const isAdminRole = (r) => r === "admin" || r === "superadmin";

// [path (under /account), label, icon]
const ADMIN = [
  ["FRANCHISE NETWORK", [
    ["dashboard", "Franchise Dashboard", I.dash],
    ["partners/franchisor", "Franchisor Management", I.franchisor],
    ["partners/franchisee", "Franchisee Management", I.franchisee],
    ["partners/collaborator", "Collaborator Management", I.collab],
    ["partners/student", "Student Referral", I.student],
    ["districts", "District & State", I.map],
  ]],
  ["REFERRALS & ADMISSIONS", [
    ["referral-form", "Referral Registration", I.refer],
    ["candidates", "Candidate Management", I.list],
    ["tracking", "Referral Tracking", I.track],
    ["documents", "Documents & Verification", I.docs],
    ["fees", "Fees & EMI", I.fees],
    ["reports", "Reports & Analytics", I.reports],
  ]],
  ["ADMINISTRATION", [
    ["partners/admin", "Users & Roles", I.shield],
    ["settings", "Settings", I.gear],
    ["audit", "Audit Logs", I.log],
    ["profile", "Profile", I.user],
  ]],
];

const MENUS = {
  superadmin: ADMIN,
  admin: ADMIN,
  franchisor: [
    ["MY FRANCHISE", [
      ["franchisor", "Dashboard", I.dash],
      ["districts", "District Management", I.map],
      ["partners/franchisee", "Franchisee Management", I.franchisee],
      ["partners/collaborator", "Collaborators", I.collab],
    ]],
    ["REFERRALS & ADMISSIONS", [
      ["referral-form", "Refer a Candidate", I.refer],
      ["candidates", "Candidate Management", I.list],
      ["tracking", "Referrals", I.track],
      ["fees", "Fees & Payments", I.fees],
      ["reports", "Reports", I.reports],
      ["profile", "Profile", I.user],
    ]],
  ],
  franchisee: [
    ["MY FRANCHISE", [
      ["franchisee", "Dashboard", I.dash],
      ["referral-form", "Refer a Candidate", I.refer],
      ["tracking", "My Referrals", I.track],
      ["candidates", "My Candidates", I.list],
      ["admissions", "My Admissions", I.admit],
      ["fees", "Fees & Payments", I.fees],
      ["reports", "Reports", I.reports],
      ["profile", "My Profile", I.user],
    ]],
  ],
  collaborator: [
    ["COLLABORATOR", [
      ["collaborator", "Dashboard", I.dash],
      ["referral-form", "Refer a Candidate", I.refer],
      ["tracking", "My Referrals", I.track],
      ["candidates", "My Candidates", I.list],
      ["earnings", "Earnings", I.money],
      ["payouts", "Payment History", I.history],
      ["profile", "My Profile", I.user],
    ]],
  ],
  student: [
    ["STUDENT REFERRAL", [
      ["student-referral", "Dashboard", I.dash],
      ["referral-form", "Refer a Student", I.refer],
      ["tracking", "My Referrals", I.track],
      ["candidates", "Referral Status", I.list],
      ["earnings", "My Incentives", I.money],
      ["profile", "Profile", I.user],
    ]],
  ],
};
export const menuFor = (role) => MENUS[role] || MENUS.franchisee;

const ALL = ["superadmin", "admin", "franchisor", "franchisee", "collaborator", "student"];
const ADMINS = ["superadmin", "admin"];
/** Which roles may open each screen (direct URL included). */
export const ROUTE_ROLES = {
  dashboard: ADMINS,
  franchisor: ["franchisor"],
  franchisee: ["franchisee"],
  collaborator: ["collaborator"],
  "student-referral": ["student"],
  districts: [...ADMINS, "franchisor"],
  partners: [...ADMINS, "franchisor"],
  "referral-form": ALL,
  candidates: ALL,
  admissions: ALL,
  candidate: ALL,
  tracking: ALL,
  documents: ADMINS,
  fees: [...ADMINS, "franchisor", "franchisee"],
  earnings: ["collaborator", "student"],
  payouts: ["collaborator", "student"],
  reports: [...ADMINS, "franchisor", "franchisee"],
  settings: ADMINS,
  audit: ADMINS,
  profile: ALL,
};

/** First screen after sign-in. */
export function homeFor(user) {
  const r = roleOf(user);
  if (isAdminRole(r)) return "/account/dashboard";
  return { franchisor: "/account/franchisor", franchisee: "/account/franchisee", collaborator: "/account/collaborator", student: "/account/student-referral" }[r] || "/account/profile";
}

export const ROLE_LABEL = { superadmin: "Super Admin", admin: "Admin", franchisor: "Franchisor", franchisee: "Franchisee", collaborator: "Collaborator", student: "Student" };
