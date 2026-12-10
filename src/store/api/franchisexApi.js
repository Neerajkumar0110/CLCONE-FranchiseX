// ALL FranchiseX backend APIs live in this one file (RTK Query).
//
// Base URL comes from .env:  VITE_API_BASE_URL=http://localhost:8888
// Restart `npm run dev` after changing it. The APIs are in the clccrm backend
// (/api/franchisex-public), not in this repo.
//
// Every response has the shape { success, result, message } and, for form errors,
// { errors: { fieldName: "what is wrong" } }. The baseQuery below unwraps `result`,
// so every hook's `data` is the `result` itself.
//
// Errors always look like { status, message, errors } — pass one to errorText().
//
// Why RTK Query: responses are cached and shared between components, the same
// request is never sent twice at once, and lists refresh automatically after a
// change (tags), so pages load fast and stay in sync.
//
// Not included: the CRM routes (/api/franchisex/*). They need the secret CRM key
// and are meant for the CRM server, never for the browser.

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { loggedOut } from "../slices/authSlice";

const BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/+$/, "");
const PUBLIC_PREFIX = "/api/franchisex-public";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: `${BASE_URL}${PUBLIC_PREFIX}`,
  prepareHeaders: (headers, { getState }) => {
    // Always send the token when signed in: protected routes need it, and form
    // routes use it to link a submission to the user's account.
    const token = getState().auth.token;
    if (token) headers.set("Authorization", `Bearer ${token}`);
    return headers;
  },
});

const baseQuery = async (args, api, extraOptions) => {
  const response = await rawBaseQuery(args, api, extraOptions);
  const status = response.meta?.response?.status ?? 0;

  if (response.error) {
    const { error } = response;
    if (error.status === "FETCH_ERROR") {
      return {
        error: {
          status: 0,
          message:
            "Cannot reach the server. Please check that the backend is running and try again.",
          errors: null,
        },
      };
    }
    // A 401 means the token is missing or expired: sign out everywhere.
    // Deferred so this request still returns its own error first (signing out
    // clears the API cache, which would otherwise abort it with "reset").
    if (status === 401 && api.getState().auth.token) {
      setTimeout(() => api.dispatch(loggedOut()), 0);
    }
    const payload = typeof error.data === "object" ? error.data : null;
    return {
      error: {
        status,
        message:
          payload?.message ||
          (status === 429
            ? "Too many requests. Please wait a few minutes and try again."
            : `Request failed (${status || error.status}).`),
        errors: payload?.errors || null,
      },
    };
  }

  const payload = response.data;
  if (!payload || payload.success === false) {
    return {
      error: {
        status,
        message: payload?.message || "Something went wrong.",
        errors: payload?.errors || null,
      },
    };
  }
  return { data: payload.result, meta: response.meta };
};

export const franchisexApi = createApi({
  reducerPath: "franchisexApi",
  baseQuery,
  tagTypes: ["Me", "Submissions", "Referrals"],
  keepUnusedDataFor: 300, // keep cached data 5 minutes after the last user leaves
  endpoints: (build) => ({
    // ------------------------------------------------------------ health
    // GET /ping
    ping: build.query({ query: () => "/ping" }),

    // GET /pincode/:code -> { pincode, city, district, state }   (India Post directory)
    lookupPincode: build.query({ query: (code) => `/pincode/${code}` }),

    // ------------------------------------------------------------ auth (email OTP, no passwords)
    // POST /auth/register/send-otp -> { sent, email, expiresInSeconds, resendAfterSeconds, devOtp? }
    sendRegisterOtp: build.mutation({
      query: ({ fullName, email, phone, accountType, pincode, location }) => ({
        url: "/auth/register/send-otp",
        method: "POST",
        body: { fullName, email, phone, accountType, pincode, location },
      }),
    }),
    // POST /auth/register/verify-otp -> { token, user }   (authSlice stores the session)
    verifyRegisterOtp: build.mutation({
      query: ({ email, otp }) => ({
        url: "/auth/register/verify-otp",
        method: "POST",
        body: { email, otp },
      }),
    }),
    // POST /auth/login/send-otp   (identity = email or username)
    sendLoginOtp: build.mutation({
      query: ({ identity, accountType }) => ({
        url: "/auth/login/send-otp",
        method: "POST",
        body: { identity, accountType },
      }),
    }),
    // POST /auth/login/verify-otp -> { token, user }   (authSlice stores the session)
    verifyLoginOtp: build.mutation({
      query: ({ identity, otp }) => ({
        url: "/auth/login/verify-otp",
        method: "POST",
        body: { identity, otp },
      }),
    }),

    // ------------------------------------------------------------ profile
    // GET /me
    getMe: build.query({ query: () => "/me", providesTags: ["Me"] }),
    // PATCH /me  (only fullName, phone, location, bio are accepted)
    updateMe: build.mutation({
      query: ({ fullName, phone, location, bio }) => ({
        url: "/me",
        method: "PATCH",
        body: { fullName, phone, location, bio },
      }),
      invalidatesTags: ["Me"],
    }),
    // GET /me/submissions -> { investor: [], brand: [], consultation: [] }
    getMySubmissions: build.query({
      query: () => "/me/submissions",
      providesTags: ["Submissions"],
    }),

    // ------------------------------------------------------------ forms (login optional)
    // POST /forms/investor   (required: firstName, email, mobile)
    submitInvestorForm: build.mutation({
      query: (data) => ({ url: "/forms/investor", method: "POST", body: data }),
      invalidatesTags: ["Submissions"],
    }),
    // POST /forms/brand   (required: brandName, email, mobile)
    submitBrandForm: build.mutation({
      query: (data) => ({ url: "/forms/brand", method: "POST", body: data }),
      invalidatesTags: ["Submissions"],
    }),
    // POST /forms/consultation   (required: name, email, phone)
    submitConsultationForm: build.mutation({
      query: (data) => ({
        url: "/forms/consultation",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Submissions"],
    }),

    // ------------------------------------------------------------ referrals (login required)
    // GET /referrals
    getReferrals: build.query({
      query: () => "/referrals",
      transformResponse: (items) => (Array.isArray(items) ? items : []),
      providesTags: ["Referrals"],
    }),
    // POST /referrals -> new referral, added to the top of the cached list
    createReferral: build.mutation({
      query: ({ name, email, phone, audience, opportunity, notes }) => ({
        url: "/referrals",
        method: "POST",
        body: { name, email, phone, audience, opportunity, notes },
      }),
      async onQueryStarted(_args, { dispatch, queryFulfilled }) {
        try {
          const { data: record } = await queryFulfilled;
          dispatch(
            franchisexApi.util.updateQueryData(
              "getReferrals",
              undefined,
              (draft) => {
                draft.unshift(record);
              },
            ),
          );
        } catch {
          // the error is returned to the caller
        }
      },
    }),
    // PATCH /referrals/:id  { status?, notes? }  — updated in the list at once (optimistic)
    updateReferral: build.mutation({
      query: ({ id, ...patch }) => ({
        url: `/referrals/${encodeURIComponent(id)}`,
        method: "PATCH",
        body: patch,
      }),
      async onQueryStarted({ id, ...patch }, { dispatch, queryFulfilled }) {
        const optimistic = dispatch(
          franchisexApi.util.updateQueryData(
            "getReferrals",
            undefined,
            (draft) => {
              const item = draft.find((referral) => referral.id === id);
              if (item) Object.assign(item, patch);
            },
          ),
        );
        try {
          const { data: updated } = await queryFulfilled;
          dispatch(
            franchisexApi.util.updateQueryData(
              "getReferrals",
              undefined,
              (draft) => {
                const item = draft.find((referral) => referral.id === id);
                if (item) Object.assign(item, updated);
              },
            ),
          );
        } catch {
          optimistic.undo();
        }
      },
    }),
    // DELETE /referrals/:id  — removed from the list at once (optimistic)
    deleteReferral: build.mutation({
      query: (id) => ({
        url: `/referrals/${encodeURIComponent(id)}`,
        method: "DELETE",
      }),
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        const optimistic = dispatch(
          franchisexApi.util.updateQueryData(
            "getReferrals",
            undefined,
            (draft) => draft.filter((referral) => referral.id !== id),
          ),
        );
        try {
          await queryFulfilled;
        } catch {
          optimistic.undo();
        }
      },
    }),
    // POST /r/:code  (public) -> +1 click, returns { destination, name, opportunity }
    trackReferralClick: build.mutation({
      query: (code) => ({
        url: `/r/${encodeURIComponent(code)}`,
        method: "POST",
      }),
    }),
  }),
});

export const {
  usePingQuery,
  useLazyLookupPincodeQuery,
  useSendRegisterOtpMutation,
  useVerifyRegisterOtpMutation,
  useSendLoginOtpMutation,
  useVerifyLoginOtpMutation,
  useGetMeQuery,
  useUpdateMeMutation,
  useGetMySubmissionsQuery,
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
