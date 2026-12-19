// ALL FranchiseX backend APIs live here (RTK Query). The Franchise & Referral
// CRM endpoints are added in ./crmApi.js (injectEndpoints) on top of this one.
//
// Base URL comes from .env:  VITE_API_BASE_URL=http://localhost:8888
// Restart `npm run dev` after changing it. The APIs are in the clccrm backend
// (/api/franchisex-public), not in this repo. Full list: backend/docs/franchisex-api.md.
//
// Every response has the shape { success, result, message } and, for form errors,
// { errors: { fieldName: "what is wrong" } }. The baseQuery below unwraps `result`,
// so every hook's `data` is the `result` itself.
// Errors always look like { status, message, errors } — pass one to errorText().
//
// Auth: the access token (15 min) is sent as a Bearer header and kept in memory
// only. The refresh token is an HttpOnly cookie, so every request is sent with
// credentials. A 401 triggers ONE refresh (shared by all requests waiting at that
// moment) and the request is retried; if the refresh fails the user is signed out.

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { credentialsReceived, loggedOut } from "../slices/authSlice";

export const BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/+$/, "");
export const PUBLIC_PREFIX = "/api/franchisex-public";
export const API_ROOT = `${BASE_URL}${PUBLIC_PREFIX}`;

const rawBaseQuery = fetchBaseQuery({
  baseUrl: API_ROOT,
  credentials: "include",
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.token;
    if (token) headers.set("Authorization", `Bearer ${token}`);
    return headers;
  },
});

// One refresh at a time; every 401 waiting meanwhile reuses its result.
let refreshing = null;
export function refreshSession(api) {
  if (!refreshing) {
    refreshing = (async () => {
      const r = await rawBaseQuery({ url: "/auth/refresh", method: "POST" }, api, {});
      const result = r.data?.success ? r.data.result : null;
      if (result) api.dispatch(credentialsReceived(result));
      return result;
    })().finally(() => {
      setTimeout(() => {
        refreshing = null;
      }, 0);
    });
  }
  return refreshing;
}

const toError = (response, status) => {
  const { error } = response;
  if (error.status === "FETCH_ERROR") {
    return { status: 0, message: "Cannot reach the server. Please check your internet connection and try again.", errors: null };
  }
  const payload = typeof error.data === "object" ? error.data : null;
  return {
    status,
    message:
      payload?.message ||
      (status === 429 ? "Too many requests. Please wait a few minutes and try again." : `Request failed (${status || error.status}).`),
    errors: payload?.errors || null,
  };
};

const baseQuery = async (args, api, extraOptions) => {
  let response = await rawBaseQuery(args, api, extraOptions);
  let status = response.meta?.response?.status ?? 0;
  const url = typeof args === "string" ? args : args.url;
  const isAuthCall = url.startsWith("/auth/");

  // expired access token → refresh once, then retry the same request
  if (response.error && status === 401 && !isAuthCall && api.getState().auth.token) {
    const renewed = await refreshSession(api);
    if (renewed) {
      response = await rawBaseQuery(args, api, extraOptions);
      status = response.meta?.response?.status ?? 0;
    } else {
      // deferred so this request still returns its own error first
      setTimeout(() => api.dispatch(loggedOut({ notice: "Your session has ended. Please sign in again." })), 0);
    }
  }

  if (response.error) return { error: toError(response, status) };
  const payload = response.data;
  if (!payload || payload.success === false) {
    return { error: { status, message: payload?.message || "Something went wrong.", errors: payload?.errors || null } };
  }
  return { data: payload.result, meta: response.meta };
};

export const franchisexApi = createApi({
  reducerPath: "franchisexApi",
  baseQuery,
  tagTypes: [
    "Me", "Submissions", "Referrals", "Session", "Dashboard", "Candidates", "Candidate", "Drafts", "Docs", "Fees", "Earnings",
    "Districts", "Partners", "Reports", "Notifications", "Settings", "Audit",
  ],
  keepUnusedDataFor: 120,
  endpoints: (build) => ({
    // ------------------------------------------------------------ health
    ping: build.query({ query: () => "/ping" }),
    // GET /pincode/:code -> { pincode, city, district, state }   (India Post directory)
    lookupPincode: build.query({ query: (code) => `/pincode/${code}` }),
    // GET /state-franchisors?state= -> { state, franchisors: [{ name, districts }] }  (sign-up map)
    stateFranchisors: build.query({ query: (state) => `/state-franchisors?state=${encodeURIComponent(state)}`, keepUnusedDataFor: 30 }),

    // ------------------------------------------------------------ auth (email OTP, no passwords)
    // POST /auth/register/send-otp -> { sent, email, expiresInSeconds, resendAfterSeconds }
    sendRegisterOtp: build.mutation({
      query: ({ fullName, email, phone, accountType, pincode, location, franchiseType, franchiseTypes }) => ({
        url: "/auth/register/send-otp",
        method: "POST",
        body: { fullName, email, phone, accountType, pincode, location, franchiseType, franchiseTypes },
      }),
    }),
    // POST /auth/register/verify-otp -> { accessToken, expiresIn, user } + refresh cookie
    verifyRegisterOtp: build.mutation({
      query: ({ email, otp }) => ({ url: "/auth/register/verify-otp", method: "POST", body: { email, otp } }),
    }),
    // POST /auth/login/send-otp   (identity = email or username)
    sendLoginOtp: build.mutation({
      query: ({ identity, accountType }) => ({ url: "/auth/login/send-otp", method: "POST", body: { identity, accountType } }),
    }),
    // POST /auth/login/verify-otp -> { accessToken, expiresIn, user } + refresh cookie
    verifyLoginOtp: build.mutation({
      query: ({ identity, otp }) => ({ url: "/auth/login/verify-otp", method: "POST", body: { identity, otp } }),
    }),
    // POST /auth/logout — ends this browser's session and clears the cookie
    logout: build.mutation({ query: () => ({ url: "/auth/logout", method: "POST" }) }),
    // POST /auth/logout-all — ends every session of the user
    logoutAll: build.mutation({ query: () => ({ url: "/auth/logout-all", method: "POST" }) }),

    // ------------------------------------------------------------ profile
    getMe: build.query({ query: () => "/me", providesTags: ["Me"] }),
    // PATCH /me  (fullName, phone, location, bio, pincode + partner fields)
    updateMe: build.mutation({
      query: (body) => ({ url: "/me", method: "PATCH", body }),
      invalidatesTags: ["Me", "Dashboard"],
    }),
    getMySubmissions: build.query({ query: () => "/me/submissions", providesTags: ["Submissions"] }),
    getMyReferralLink: build.query({ query: () => "/me/referral-link" }),

    // ------------------------------------------------------------ forms (login optional)
    submitInvestorForm: build.mutation({
      query: (data) => ({ url: "/forms/investor", method: "POST", body: data }),
      invalidatesTags: ["Submissions"],
    }),
    submitBrandForm: build.mutation({
      query: (data) => ({ url: "/forms/brand", method: "POST", body: data }),
      invalidatesTags: ["Submissions"],
    }),
    submitConsultationForm: build.mutation({
      query: (data) => ({ url: "/forms/consultation", method: "POST", body: data }),
      invalidatesTags: ["Submissions"],
    }),

    // ------------------------------------------------------------ referral links (login required)
    getReferrals: build.query({
      query: () => "/referrals",
      transformResponse: (items) => (Array.isArray(items) ? items : []),
      providesTags: ["Referrals"],
    }),
    createReferral: build.mutation({
      query: ({ name, email, phone, audience, opportunity, notes }) => ({ url: "/referrals", method: "POST", body: { name, email, phone, audience, opportunity, notes } }),
      invalidatesTags: ["Referrals"],
    }),
    updateReferral: build.mutation({
      query: ({ id, ...patch }) => ({ url: `/referrals/${encodeURIComponent(id)}`, method: "PATCH", body: patch }),
      invalidatesTags: ["Referrals"],
    }),
    deleteReferral: build.mutation({
      query: (id) => ({ url: `/referrals/${encodeURIComponent(id)}`, method: "DELETE" }),
      invalidatesTags: ["Referrals"],
    }),
    // POST /r/:code  (public) -> +1 click, returns { destination, name, opportunity }
    trackReferralClick: build.mutation({ query: (code) => ({ url: `/r/${encodeURIComponent(code)}`, method: "POST" }) }),
  }),
});

export const {
  usePingQuery,
  useLazyLookupPincodeQuery,
  useStateFranchisorsQuery,
  useSendRegisterOtpMutation,
  useVerifyRegisterOtpMutation,
  useSendLoginOtpMutation,
  useVerifyLoginOtpMutation,
  useLogoutMutation,
  useLogoutAllMutation,
  useGetMeQuery,
  useUpdateMeMutation,
  useGetMySubmissionsQuery,
  useGetMyReferralLinkQuery,
  useSubmitInvestorFormMutation,
  useSubmitBrandFormMutation,
  useSubmitConsultationFormMutation,
  useGetReferralsQuery,
  useCreateReferralMutation,
  useUpdateReferralMutation,
  useDeleteReferralMutation,
  useTrackReferralClickMutation,
} = franchisexApi;

/** Turn an API error into one readable string (field errors are appended). */
export function errorText(error) {
  if (!error) return "";
  const fields = error.errors ? Object.values(error.errors).filter(Boolean) : [];
  if (!fields.length) return error.message || "Something went wrong.";
  return `${error.message || "Please fix the following:"} ${fields.join(" · ")}`;
}
