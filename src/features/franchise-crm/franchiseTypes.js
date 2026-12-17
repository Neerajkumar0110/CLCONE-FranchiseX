// Franchise types a member picked on the Register form (they can pick several).
// The server may return them on the user as `franchiseTypes` (array) or
// `franchiseType` ("A, B"). Until it does, the choice made at sign-up is kept
// in this browser so the header can still show it.
const KEY = "franchisex_franchise_types";

const read = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
};

export const rememberFranchiseTypes = (email, types) => {
  if (!email || !types?.length) return;
  try {
    localStorage.setItem(
      KEY,
      JSON.stringify({ ...read(), [email.toLowerCase()]: types }),
    );
  } catch {
    // storage blocked
  }
};

export const franchiseTypesOf = (user) => {
  if (!user) return [];
  if (Array.isArray(user.franchiseTypes) && user.franchiseTypes.length)
    return user.franchiseTypes;
  if (typeof user.franchiseType === "string" && user.franchiseType.trim())
    return user.franchiseType.split(",").map((t) => t.trim()).filter(Boolean);
  return read()[String(user.email || "").toLowerCase()] || [];
};
