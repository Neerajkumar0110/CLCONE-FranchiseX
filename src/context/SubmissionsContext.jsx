import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { errorText } from "../lib/api";
import { fetchMySubmissions } from "../services/authService";
import { useAuth } from "./AuthContext";

const SubmissionsContext = createContext(null);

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
export function SubmissionsProvider({ children }) {
  const { user } = useAuth();
  const userId = user?.id;
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      setApplications(toApplications(await fetchMySubmissions()));
      setError("");
    } catch (err) {
      setError(errorText(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!userId) {
      setApplications([]);
      setError("");
      setLoading(false);
      return;
    }
    reload();
  }, [userId, reload]);

  const value = useMemo(
    () => ({ applications, loading, error, reload }),
    [applications, loading, error, reload],
  );
  return (
    <SubmissionsContext.Provider value={value}>
      {children}
    </SubmissionsContext.Provider>
  );
}

export function useSubmissions() {
  const context = useContext(SubmissionsContext);
  if (!context)
    throw new Error("useSubmissions must be used inside <SubmissionsProvider>");
  return context;
}
