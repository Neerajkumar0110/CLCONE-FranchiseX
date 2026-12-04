import { apiRequest, saveSession, clearSession, getToken } from "../lib/api";

// Email-OTP auth (no passwords). Each flow = send-otp, then verify-otp.

// POST /auth/register/send-otp -> { sent, email, expiresInSeconds, resendAfterSeconds, devOtp? }
export const sendRegisterOtp = ({
  fullName,
  email,
  phone,
  accountType,
  location,
}) =>
  apiRequest("/auth/register/send-otp", {
    method: "POST",
    body: { fullName, email, phone, accountType, location },
  });

// POST /auth/register/verify-otp -> { token, user }
export async function verifyRegisterOtp({ email, otp }) {
  const result = await apiRequest("/auth/register/verify-otp", {
    method: "POST",
    body: { email, otp },
  });
  saveSession(result);
  return result.user;
}

// POST /auth/login/send-otp  (identity = email or username)
export const sendLoginOtp = ({ identity, accountType }) =>
  apiRequest("/auth/login/send-otp", {
    method: "POST",
    body: { identity, accountType },
  });

// POST /auth/login/verify-otp -> { token, user }
export async function verifyLoginOtp({ identity, otp }) {
  const result = await apiRequest("/auth/login/verify-otp", {
    method: "POST",
    body: { identity, otp },
  });
  saveSession(result);
  return result.user;
}

export const logoutUser = () => clearSession();
export const isLoggedIn = () => Boolean(getToken());

// GET /me
export const fetchMyProfile = () => apiRequest("/me", { auth: true });

// PATCH /me  (only fullName, phone, location, bio are accepted)
export const updateMyProfile = ({ fullName, phone, location, bio }) =>
  apiRequest("/me", {
    method: "PATCH",
    auth: true,
    body: { fullName, phone, location, bio },
  });

// GET /me/submissions -> { investor: [], brand: [], consultation: [] }
export const fetchMySubmissions = () =>
  apiRequest("/me/submissions", { auth: true });
