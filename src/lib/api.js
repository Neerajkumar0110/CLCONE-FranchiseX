// Central API client for the FranchiseX backend (see FranchiseX-API Postman collection).
//
// Base URL comes from .env:  VITE_API_BASE_URL=http://localhost:8888
// (the same value as `baseUrl` in the Postman collection). Restart `npm run dev` after changing it.
// The backend (see /backend) must list this site's address in its CLIENT_URL for CORS.
//
// Every response has the shape { success, result, message } and, for form errors,
// { errors: { fieldName: "what is wrong" } }.

const BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/+$/, "");
const PUBLIC_PREFIX = "/api/franchisex-public";

export const TOKEN_KEY = "franchisex_token";
export const USER_KEY = "franchisex_current_user"; // same key the app already used

export class ApiError extends Error {
  constructor(message, { status = 0, errors = null } = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors; // { field: message } or null
  }
}

export const getToken = () => {
  try {
    return sessionStorage.getItem(TOKEN_KEY) || "";
  } catch {
    return "";
  }
};

export function readCachedUser() {
  try {
    // A cached user without a token is a stale session.
    if (!getToken()) return null;
    return JSON.parse(sessionStorage.getItem(USER_KEY) || "null");
  } catch {
    return null;
  }
}

export function cacheUser(user) {
  try {
    sessionStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch {
    // storage full / blocked: the in-memory context state still works
  }
}

export function saveSession({ token, user }) {
  if (token) sessionStorage.setItem(TOKEN_KEY, token);
  if (user) sessionStorage.setItem(USER_KEY, JSON.stringify(user));
  window.dispatchEvent(new CustomEvent("franchisex-auth-change"));
}

export function clearSession() {
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(USER_KEY);
  window.dispatchEvent(new CustomEvent("franchisex-auth-change"));
}

/**
 * apiRequest("/me", { method: "PATCH", body: {...}, auth: true })
 * Returns `result` from the response. Throws ApiError on any failure.
 */
export async function apiRequest(
  path,
  { method = "GET", body, auth = false, signal } = {},
) {
  const headers = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${BASE_URL}${PUBLIC_PREFIX}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal,
    });
  } catch (error) {
    if (error?.name === "AbortError") throw error;
    throw new ApiError(
      "Cannot reach the server. Please check that the backend is running and try again.",
    );
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    // non-JSON response (e.g. proxy error page)
  }

  if (!response.ok || !payload || payload.success === false) {
    if (response.status === 401 && auth) {
      // Token missing/expired: sign the user out everywhere.
      clearSession();
    }
    const message =
      payload?.message ||
      (response.status === 429
        ? "Too many requests. Please wait a few minutes and try again."
        : `Request failed (${response.status}).`);
    throw new ApiError(message, {
      status: response.status,
      errors: payload?.errors || null,
    });
  }
  return payload.result;
}

/** Turn an ApiError into one readable string (field errors are appended). */
export function errorText(error) {
  if (!error) return "";
  const fields = error.errors
    ? Object.values(error.errors).filter(Boolean)
    : [];
  if (!fields.length) return error.message || "Something went wrong.";
  return `${error.message || "Please fix the following:"} ${fields.join(" · ")}`;
}
