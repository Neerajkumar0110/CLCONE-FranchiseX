// App-level hooks on top of the Redux store. Components use these instead of
// talking to the API directly, so each feature has one obvious entry point.
import { useCallback, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  errorText,
  useCreateReferralMutation,
  useDeleteReferralMutation,
  useGetMySubmissionsQuery,
  useGetReferralsQuery,
  useLogoutMutation,
  useSendLoginOtpMutation,
  useSendRegisterOtpMutation,
  useUpdateMeMutation,
  useUpdateReferralMutation,
  useVerifyLoginOtpMutation,
  useVerifyRegisterOtpMutation,
} from "./api/franchisexApi";
import { loggedOut, selectAuth, userUpdated } from "./slices/authSlice";

export const useAppDispatch = useDispatch;
export const useAppSelector = useSelector;

// ---------------------------------------------------------------- auth
/**
 * Who is signed in + OTP register / OTP login / logout / profile save.
 * Every action returns a promise that throws { status, message, errors } on failure.
 */
export function useAuth() {
  const dispatch = useDispatch();
  const { user, authReady } = useSelector(selectAuth);
  const [sendRegisterOtp] = useSendRegisterOtpMutation();
  const [sendLoginOtp] = useSendLoginOtpMutation();
  const [verifyRegisterOtp] = useVerifyRegisterOtpMutation();
  const [verifyLoginOtp] = useVerifyLoginOtpMutation();
  const [updateMe] = useUpdateMeMutation();

  // Step 1 of each flow: the backend emails a 6-digit code.
  const requestRegisterOtp = useCallback(
    (details) => sendRegisterOtp(details).unwrap(),
    [sendRegisterOtp],
  );
  const requestLoginOtp = useCallback(
    (details) => sendLoginOtp(details).unwrap(),
    [sendLoginOtp],
  );

  // Step 2: right code -> the store saves the token and user (see store/index.js).
  const verifyRegister = useCallback(
    async (details) => (await verifyRegisterOtp(details).unwrap()).user,
    [verifyRegisterOtp],
  );
  const verifyLogin = useCallback(
    async (details) => (await verifyLoginOtp(details).unwrap()).user,
    [verifyLoginOtp],
  );

  // Ends the server session (refresh cookie revoked), clears every cached
  // response and tells other open tabs to sign out too.
  const [logoutApi] = useLogoutMutation();
  const logout = useCallback(async () => {
    try {
      await logoutApi().unwrap();
    } catch {
      // offline: the local sign-out below still happens
    }
    try {
      localStorage.setItem("franchisex_logout", String(Date.now()));
    } catch {
      // storage blocked
    }
    dispatch(loggedOut({ notice: "You have signed out." }));
  }, [dispatch, logoutApi]);

  // PATCH /me saves fullName, phone, location, bio, pincode and the partner
  // fields (business name, collaboration type, GSTIN, district, payout bank).
  const updateProfile = useCallback(
    async (profile) => {
      const saved = await updateMe(profile).unwrap();
      const fromServer =
        saved && typeof saved === "object" ? saved.user || saved : {};
      // only what the server returned (never echo typed bank numbers into the store)
      dispatch(userUpdated(fromServer));
      return fromServer;
    },
    [dispatch, updateMe],
  );

  return useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      authReady,
      requestRegisterOtp,
      requestLoginOtp,
      verifyRegister,
      verifyLogin,
      logout,
      updateProfile,
    }),
    [
      user,
      authReady,
      requestRegisterOtp,
      requestLoginOtp,
      verifyRegister,
      verifyLogin,
      logout,
      updateProfile,
    ],
  );
}

// ---------------------------------------------------------------- referrals
/** The signed-in user's referrals. Actions return the result, or null/false and set `error`. */
export function useReferrals() {
  const signedIn = Boolean(useSelector(selectAuth).user?.id);
  const {
    data: referrals = [],
    isFetching,
    error: loadError,
    refetch,
  } = useGetReferralsQuery(undefined, { skip: !signedIn });
  const [createReferralApi] = useCreateReferralMutation();
  const [updateReferralApi] = useUpdateReferralMutation();
  const [deleteReferralApi] = useDeleteReferralMutation();
  const [actionError, setActionError] = useState("");
  const [loadErrorHidden, setLoadErrorHidden] = useState(null);

  const run = useCallback(async (request, failValue) => {
    setActionError("");
    try {
      return await request.unwrap();
    } catch (err) {
      setActionError(errorText(err));
      return failValue;
    }
  }, []);

  const createReferral = useCallback(
    (payload) => run(createReferralApi(payload), null),
    [run, createReferralApi],
  );
  const updateReferral = useCallback(
    (id, patch) => run(updateReferralApi({ id, ...patch }), null),
    [run, updateReferralApi],
  );
  const removeReferral = useCallback(
    async (id) => (await run(deleteReferralApi(id), false)) !== false,
    [run, deleteReferralApi],
  );

  const clearError = useCallback(() => {
    setActionError("");
    setLoadErrorHidden(loadError || null);
  }, [loadError]);

  const reload = useCallback(() => {
    if (signedIn) refetch();
  }, [signedIn, refetch]);

  const error =
    actionError ||
    (signedIn && loadError && loadError !== loadErrorHidden
      ? errorText(loadError)
      : "");

  return {
    referrals: signedIn ? referrals : [],
    loading: signedIn && isFetching,
    error,
    clearError,
    reload,
    createReferral,
    updateReferral,
    removeReferral,
  };
}

// ---------------------------------------------------------------- submissions
// GET /me/submissions -> { investor, brand, consultation }  =>  rows for "My Applications"
function toApplications(submissions) {
  const day = (value) => (value ? String(value).slice(0, 10) : "");
  const row = (record, title, category, detail) => ({
    id: record._id || record.id,
    title,
    category,
    submitted: day(record.createdAt),
    status: record.status || "New",
    detail,
    createdAt: record.createdAt,
  });
  const rows = [
    ...(submissions?.investor || []).map((r) =>
      row(
        r,
        "Franchise Investor Profile",
        "Franchise",
        r.notes || "Your investor profile has been received by our team.",
      ),
    ),
    ...(submissions?.brand || []).map((r) =>
      row(
        r,
        `Brand Listing${r.brandName ? ` — ${r.brandName}` : ""}`,
        "Franchisor",
        r.description || "Your brand details have been received by our team.",
      ),
    ),
    ...(submissions?.consultation || []).map((r) =>
      row(
        r,
        `Consultation${r.interest ? ` — ${r.interest}` : ""}`,
        "Consultation",
        r.message || "Your consultation request has been received.",
      ),
    ),
  ];
  return rows.sort((a, b) =>
    String(b.createdAt || "").localeCompare(String(a.createdAt || "")),
  );
}

/** Everything the signed-in user has submitted through the website forms. */
export function useSubmissions() {
  const signedIn = Boolean(useSelector(selectAuth).user?.id);
  const { data, isFetching, error, refetch } = useGetMySubmissionsQuery(
    undefined,
    { skip: !signedIn },
  );
  const applications = useMemo(
    () => (signedIn ? toApplications(data) : []),
    [signedIn, data],
  );
  const reload = useCallback(() => {
    if (signedIn) refetch();
  }, [signedIn, refetch]);

  return {
    applications,
    loading: signedIn && isFetching,
    error: signedIn && error ? errorText(error) : "",
    reload,
  };
}
