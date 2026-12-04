// Static demo accounts for frontend testing only. Replace with API auth before production.
export const MOCK_USERS = [
  {
    id: "user-demo-001",
    fullName: "Demo User",
    username: "ashu.demo",
    email: "demo@careerlabconsulting.com",
    password: "Demo@123",
    accountType: "franchisee",
    role: "User",
    phone: "+91 98765 43210",
    location: "Kanpur, Uttar Pradesh",
    joinedAt: "2026-09-12",
    bio: "Exploring franchise and business growth opportunities with Career Lab Consulting.",
  },
];

export function authenticateMockUser(identity, password, accountType) {
  const normalized = String(identity || "").trim().toLowerCase();
  return MOCK_USERS.find((user) => {
    const identityMatches = [user.email, user.username].some(
      (value) => value.toLowerCase() === normalized,
    );
    return identityMatches && user.password === password && user.accountType === accountType;
  }) || null;
}
