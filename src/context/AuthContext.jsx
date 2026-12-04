import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { cacheUser, getToken, readCachedUser } from "../lib/api";
import {
  fetchMyProfile,
  logoutUser,
  sendLoginOtp,
  sendRegisterOtp,
  updateMyProfile,
  verifyLoginOtp,
  verifyRegisterOtp,
} from "../services/authService";

const AuthContext = createContext(null);

/**
 * Auth state for the whole app: who is signed in + OTP register / OTP login / logout / profile save.
 * The token itself lives in sessionStorage (see lib/api.js); this keeps the user in React state.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(readCachedUser);
  const [authReady, setAuthReady] = useState(() => !getToken());

  // api.js fires this on sign-in, sign-out and when a 401 clears an expired session.
  useEffect(() => {
    const sync = () => setUser(readCachedUser());
    window.addEventListener("franchisex-auth-change", sync);
    return () => window.removeEventListener("franchisex-auth-change", sync);
  }, []);

  // On first load, refresh the cached user from the server (GET /me).
  useEffect(() => {
    if (!getToken()) {
      setAuthReady(true);
      return undefined;
    }
    let cancelled = false;
    fetchMyProfile()
      .then((me) => {
        if (cancelled || !me) return;
        setUser((current) => {
          const merged = { ...(current || {}), ...me };
          cacheUser(merged);
          return merged;
        });
      })
      .catch(() => {
        // 401 is handled centrally (session cleared). Other errors keep the cached user.
      })
      .finally(() => {
        if (!cancelled) setAuthReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Step 1 of each flow: the backend emails a 6-digit code (no user is signed in yet).
  const requestRegisterOtp = useCallback(
    (details) => sendRegisterOtp(details),
    [],
  );
  const requestLoginOtp = useCallback((details) => sendLoginOtp(details), []);

  // Step 2: right code -> token saved, user stored in context.
  const verifyRegister = useCallback(async (details) => {
    const created = await verifyRegisterOtp(details);
    setUser(created);
    return created;
  }, []);

  const verifyLogin = useCallback(async (details) => {
    const signedIn = await verifyLoginOtp(details);
    setUser(signedIn);
    return signedIn;
  }, []);

  const logout = useCallback(() => {
    logoutUser();
    setUser(null);
  }, []);

  // PATCH /me saves fullName, phone, location, bio. Company, website and photo are
  // not in the API yet, so they are kept only in this browser session.
  const updateProfile = useCallback(async (profile) => {
    const saved = await updateMyProfile(profile);
    const fromServer =
      saved && typeof saved === "object" ? saved.user || saved : {};
    setUser((current) => {
      const merged = { ...(current || {}), ...profile, ...fromServer };
      cacheUser(merged);
      return merged;
    });
  }, []);

  const value = useMemo(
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

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside <AuthProvider>");
  return context;
}
