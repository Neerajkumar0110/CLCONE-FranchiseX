import { apiRequest } from "../lib/api";

// Forms need no login token, but if the user is signed in we send it anyway
// so the submission is linked to their account in "My submissions".
export const submitInvestorForm = (data) =>
  apiRequest("/forms/investor", { method: "POST", body: data, auth: true });

export const submitBrandForm = (data) =>
  apiRequest("/forms/brand", { method: "POST", body: data, auth: true });

export const submitConsultationForm = (data) =>
  apiRequest("/forms/consultation", { method: "POST", body: data, auth: true });
