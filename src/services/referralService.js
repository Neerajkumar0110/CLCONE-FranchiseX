import { apiRequest } from "../lib/api";

export const listReferrals = () => apiRequest("/referrals", { auth: true });

export const createReferral = ({
  name,
  email,
  phone,
  audience,
  opportunity,
  notes,
}) =>
  apiRequest("/referrals", {
    method: "POST",
    auth: true,
    body: { name, email, phone, audience, opportunity, notes },
  });

export const updateReferral = (id, patch) =>
  apiRequest(`/referrals/${encodeURIComponent(id)}`, {
    method: "PATCH",
    auth: true,
    body: patch, // { status, notes }
  });

export const deleteReferral = (id) =>
  apiRequest(`/referrals/${encodeURIComponent(id)}`, {
    method: "DELETE",
    auth: true,
  });

// Public (no login): counts a click, returns { destination, name, opportunity }
export const trackReferralClick = (code) =>
  apiRequest(`/r/${encodeURIComponent(code)}`, { method: "POST" });
