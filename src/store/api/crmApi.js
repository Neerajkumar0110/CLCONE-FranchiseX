// Franchise & Referral CRM endpoints (backend: routes/appRoutes/franchisex/franchisexCrmApi.js).
// All need a signed-in user; the server checks the role and the data scope again.
import { franchisexApi, API_ROOT, refreshSession } from "./franchisexApi";

const qs = (params = {}) => {
  const p = Object.entries(params).filter(
    ([, v]) => v !== undefined && v !== null && v !== "",
  );
  return p.length ? `?${new URLSearchParams(p).toString()}` : "";
};
const allCandidateTags = [
  "Candidates",
  "Candidate",
  "Dashboard",
  "Docs",
  "Fees",
  "Reports",
  "Notifications",
  "Earnings",
  "Drafts",
];

export const crmApi = franchisexApi.injectEndpoints({
  endpoints: (b) => ({
    // who am I: role, permissions, my districts
    getSession: b.query({ query: () => "/session", providesTags: ["Session"] }),

    // dashboards (role picked by the server unless given)
    getDashboard: b.query({
      query: ({ role, ...p } = {}) =>
        `/dashboard${role ? `/${role}` : ""}${qs(p)}`,
      providesTags: ["Dashboard"],
    }),

    // candidates
    getFormOptions: b.query({
      query: () => "/candidates/form-options",
      providesTags: ["Settings"],
    }),
    getDrafts: b.query({
      query: () => "/candidates/drafts",
      providesTags: ["Drafts"],
    }),
    getCandidates: b.query({
      query: (p = {}) => `/candidates${qs(p)}`,
      providesTags: ["Candidates"],
    }),
    getCandidate: b.query({
      query: (id) => `/candidates/${id}`,
      providesTags: (r, e, id) => [{ type: "Candidate", id }],
    }),
    createCandidate: b.mutation({
      query: (body) => ({ url: "/candidates", method: "POST", body }),
      invalidatesTags: allCandidateTags,
    }),
    updateCandidate: b.mutation({
      query: ({ id, ...body }) => ({
        url: `/candidates/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: (r, e, { id }) => [
        { type: "Candidate", id },
        "Candidates",
        "Drafts",
      ],
    }),
    submitCandidate: b.mutation({
      query: ({ id, ...body }) => ({
        url: `/candidates/${id}/submit`,
        method: "POST",
        body,
      }),
      invalidatesTags: allCandidateTags,
    }),
    deleteDraft: b.mutation({
      query: (id) => ({ url: `/candidates/${id}`, method: "DELETE" }),
      invalidatesTags: ["Drafts"],
    }),
    setStage: b.mutation({
      query: ({ id, ...body }) => ({
        url: `/candidates/${id}/stage`,
        method: "POST",
        body,
      }),
      invalidatesTags: allCandidateTags,
    }),
    addNote: b.mutation({
      query: ({ id, text }) => ({
        url: `/candidates/${id}/notes`,
        method: "POST",
        body: { text },
      }),
      invalidatesTags: (r, e, { id }) => [{ type: "Candidate", id }],
    }),
    remindCandidate: b.mutation({
      query: ({ id, what }) => ({
        url: `/candidates/${id}/remind`,
        method: "POST",
        body: { what },
      }),
      invalidatesTags: (r, e, { id }) => [{ type: "Candidate", id }],
    }),
    reveal: b.mutation({
      query: ({ id, field, reason }) => ({
        url: `/candidates/${id}/reveal`,
        method: "POST",
        body: { field, reason },
      }),
      invalidatesTags: (r, e, { id }) => [
        { type: "Candidate", id, sub: "log" },
      ],
    }),
    getAccessLog: b.query({
      query: (id) => `/candidates/${id}/access-log`,
      providesTags: (r, e, id) => [
        { type: "Candidate", id, sub: "log" },
        "Docs",
      ],
    }),

    // documents
    getCandidateDocs: b.query({
      query: (id) => `/candidates/${id}/documents`,
      providesTags: ["Docs"],
    }),
    uploadDoc: b.mutation({
      query: ({ id, kind, file }) => {
        const fd = new FormData();
        fd.append("file", file);
        return {
          url: `/candidates/${id}/documents/${kind}`,
          method: "POST",
          body: fd,
        };
      },
      invalidatesTags: allCandidateTags,
    }),
    removeDoc: b.mutation({
      query: ({ id, kind }) => ({
        url: `/candidates/${id}/documents/${kind}`,
        method: "DELETE",
      }),
      invalidatesTags: allCandidateTags,
    }),
    reviewDoc: b.mutation({
      query: ({ id, kind, status, reason }) => ({
        url: `/candidates/${id}/documents/${kind}/review`,
        method: "POST",
        body: { status, reason },
      }),
      invalidatesTags: allCandidateTags,
    }),
    openDoc: b.mutation({
      query: ({ id, kind, reason }) => ({
        url: `/candidates/${id}/documents/${kind}/open`,
        method: "POST",
        body: { reason },
      }),
      invalidatesTags: ["Docs"],
    }),
    getDocQueue: b.query({
      query: (p = {}) => `/documents/queue${qs(p)}`,
      providesTags: ["Docs"],
    }),

    // fees & EMI
    getEmiOptions: b.query({ query: (p = {}) => `/emi/options${qs(p)}` }),
    getCandidateFees: b.query({
      query: (id) => `/candidates/${id}/fees`,
      providesTags: (r, e, id) => [{ type: "Fees", id }, "Fees"],
    }),
    recordPayment: b.mutation({
      query: ({ id, ...body }) => ({
        url: `/candidates/${id}/payments`,
        method: "POST",
        body,
      }),
      invalidatesTags: allCandidateTags,
    }),
    payIncentive: b.mutation({
      query: ({ id, paidAt }) => ({
        url: `/candidates/${id}/incentive/paid`,
        method: "POST",
        body: { paidAt },
      }),
      invalidatesTags: allCandidateTags,
    }),
    getDues: b.query({
      query: (p = {}) => `/fees${qs(p)}`,
      providesTags: ["Fees"],
    }),
    sendFeeReminders: b.mutation({
      query: (body = {}) => ({ url: "/fees/reminders", method: "POST", body }),
      invalidatesTags: ["Notifications"],
    }),
    getEarnings: b.query({
      query: () => "/earnings",
      providesTags: ["Earnings"],
    }),

    // states & districts
    getStates: b.query({ query: () => "/geo/states", keepUnusedDataFor: 3600 }),
    getStateDistricts: b.query({
      query: (state) => `/geo/districts${qs({ state })}`,
      keepUnusedDataFor: 3600,
    }),
    getDistrictOverview: b.query({
      query: (p = {}) => `/districts/overview${qs(p)}`,
      providesTags: ["Districts"],
    }),
    getDistricts: b.query({
      query: (p = {}) => `/districts${qs(p)}`,
      providesTags: ["Districts"],
    }),
    createDistrict: b.mutation({
      query: (body) => ({ url: "/districts", method: "POST", body }),
      invalidatesTags: ["Districts"],
    }),
    updateDistrict: b.mutation({
      query: ({ id, ...body }) => ({
        url: `/districts/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Districts"],
    }),
    assignDistrict: b.mutation({
      query: ({ id, ...body }) => ({
        url: `/districts/${id}/assign`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["Districts", "Dashboard", "Partners"],
    }),
    unassignDistrict: b.mutation({
      query: (id) => ({ url: `/districts/${id}/assign`, method: "DELETE" }),
      invalidatesTags: ["Districts", "Dashboard", "Partners"],
    }),
    getDistrictFranchisees: b.query({
      query: (id) => `/districts/${id}/franchisees`,
      providesTags: ["Districts"],
    }),
    getFranchisorOptions: b.query({
      query: (p = {}) => `/franchisors/options${qs(p)}`,
      providesTags: ["Districts"],
    }),

    // partners (user management)
    getPartners: b.query({
      query: (p = {}) => `/partners${qs(p)}`,
      providesTags: ["Partners"],
    }),
    updatePartner: b.mutation({
      query: ({ id, ...body }) => ({
        url: `/partners/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Partners", "Dashboard", "Districts"],
    }),

    // reports
    getReport: b.query({
      query: (p = {}) => `/reports/summary${qs(p)}`,
      providesTags: ["Reports"],
    }),

    // notifications
    getNotifications: b.query({
      query: (p = {}) => `/notifications${qs(p)}`,
      providesTags: ["Notifications"],
    }),
    markNotificationRead: b.mutation({
      query: (id) => ({ url: `/notifications/${id}/read`, method: "POST" }),
      invalidatesTags: ["Notifications"],
    }),

    // settings & audit
    getSettings: b.query({
      query: () => "/settings",
      providesTags: ["Settings"],
    }),
    updateSettings: b.mutation({
      query: (body) => ({ url: "/settings", method: "PATCH", body }),
      invalidatesTags: ["Settings"],
    }),
    getAudit: b.query({
      query: (p = {}) => `/audit${qs(p)}`,
      providesTags: ["Audit"],
    }),
    lookupIfsc: b.query({ query: (code) => `/ifsc/${code}` }),
  }),
});

export const {
  useGetSessionQuery,
  useGetDashboardQuery,
  useGetFormOptionsQuery,
  useGetDraftsQuery,
  useGetCandidatesQuery,
  useGetCandidateQuery,
  useCreateCandidateMutation,
  useUpdateCandidateMutation,
  useSubmitCandidateMutation,
  useDeleteDraftMutation,
  useSetStageMutation,
  useAddNoteMutation,
  useRemindCandidateMutation,
  useRevealMutation,
  useGetAccessLogQuery,
  useGetCandidateDocsQuery,
  useUploadDocMutation,
  useRemoveDocMutation,
  useReviewDocMutation,
  useOpenDocMutation,
  useGetDocQueueQuery,
  useGetEmiOptionsQuery,
  useGetCandidateFeesQuery,
  useRecordPaymentMutation,
  usePayIncentiveMutation,
  useGetDuesQuery,
  useSendFeeRemindersMutation,
  useGetEarningsQuery,
  useGetStatesQuery,
  useGetStateDistrictsQuery,
  useGetDistrictOverviewQuery,
  useGetDistrictsQuery,
  useCreateDistrictMutation,
  useUpdateDistrictMutation,
  useAssignDistrictMutation,
  useUnassignDistrictMutation,
  useGetDistrictFranchiseesQuery,
  useGetFranchisorOptionsQuery,
  useGetPartnersQuery,
  useUpdatePartnerMutation,
  useGetReportQuery,
  useGetNotificationsQuery,
  useMarkNotificationReadMutation,
  useGetSettingsQuery,
  useUpdateSettingsMutation,
  useGetAuditQuery,
  useLazyLookupIfscQuery,
} = crmApi;

/**
 * Download a protected file (CSV export, statement) with the access token,
 * refreshing it once if it expired. `path` is relative to /api/franchisex-public.
 */
export async function downloadFile(store, path, fallbackName = "export.csv") {
  const get = () =>
    fetch(`${API_ROOT}${path}`, {
      credentials: "include",
      headers: { Authorization: `Bearer ${store.getState().auth.token}` },
    });
  let res = await get();
  if (res.status === 401) {
    const ok = await refreshSession({
      dispatch: store.dispatch,
      getState: store.getState,
    });
    if (ok) res = await get();
  }
  if (!res.ok) {
    let msg = `Download failed (${res.status}).`;
    try {
      msg = (await res.json()).message || msg;
    } catch {
      // not JSON
    }
    throw new Error(msg);
  }
  const blob = await res.blob();
  const name =
    /filename="([^"]+)"/.exec(
      res.headers.get("content-disposition") || "",
    )?.[1] || fallbackName;
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  return name;
}

/** Open a document from a short-lived signed link (admin; the request is audited). */
export const documentUrl = (relativeUrl) => `${BASE_ORIGIN()}${relativeUrl}`;
const BASE_ORIGIN = () => API_ROOT.replace(/\/api\/franchisex-public$/, "");
