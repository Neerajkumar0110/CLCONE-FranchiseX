import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { errorText } from "../lib/api";
import {
  createReferral as createReferralApi,
  deleteReferral as deleteReferralApi,
  listReferrals,
  updateReferral as updateReferralApi,
} from "../services/referralService";
import { useAuth } from "./AuthContext";

const ReferralContext = createContext(null);

/** The signed-in user's referrals (GET/POST/PATCH/DELETE /referrals). */
export function ReferralProvider({ children }) {
  const { user } = useAuth();
  const userId = user?.id;
  const [referrals, setReferrals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      const items = await listReferrals();
      setReferrals(Array.isArray(items) ? items : []);
      setError("");
    } catch (err) {
      setError(errorText(err));
    } finally {
      setLoading(false);
    }
  }, []);

  // Load when someone signs in, clear when they sign out.
  useEffect(() => {
    if (!userId) {
      setReferrals([]);
      setError("");
      setLoading(false);
      return;
    }
    reload();
  }, [userId, reload]);

  // Each action returns the result, or null (and sets `error`) when the API fails.
  const createReferral = useCallback(async (payload) => {
    setError("");
    try {
      const record = await createReferralApi(payload);
      setReferrals((current) => [record, ...current]);
      return record;
    } catch (err) {
      setError(errorText(err));
      return null;
    }
  }, []);

  const updateReferral = useCallback(async (id, patch) => {
    setError("");
    try {
      const updated = await updateReferralApi(id, patch);
      setReferrals((current) =>
        current.map((item) =>
          item.id === id ? { ...item, ...updated } : item,
        ),
      );
      return updated;
    } catch (err) {
      setError(errorText(err));
      return null;
    }
  }, []);

  const removeReferral = useCallback(async (id) => {
    setError("");
    try {
      await deleteReferralApi(id);
      setReferrals((current) => current.filter((item) => item.id !== id));
      return true;
    } catch (err) {
      setError(errorText(err));
      return false;
    }
  }, []);

  const clearError = useCallback(() => setError(""), []);

  const value = useMemo(
    () => ({
      referrals,
      loading,
      error,
      clearError,
      reload,
      createReferral,
      updateReferral,
      removeReferral,
    }),
    [
      referrals,
      loading,
      error,
      clearError,
      reload,
      createReferral,
      updateReferral,
      removeReferral,
    ],
  );

  return (
    <ReferralContext.Provider value={value}>
      {children}
    </ReferralContext.Provider>
  );
}

export function useReferrals() {
  const context = useContext(ReferralContext);
  if (!context)
    throw new Error("useReferrals must be used inside <ReferralProvider>");
  return context;
}
