import { createSlice } from "@reduxjs/toolkit";

// Session is kept in sessionStorage so a page refresh keeps the user signed in.
export const TOKEN_KEY = "franchisex_token";
export const USER_KEY = "franchisex_current_user";

function readSession() {
  try {
    const token = sessionStorage.getItem(TOKEN_KEY) || "";
    // A cached user without a token is a stale session.
    const user = token
      ? JSON.parse(sessionStorage.getItem(USER_KEY) || "null")
      : null;
    return { token, user };
  } catch {
    return { token: "", user: null };
  }
}

export function writeSession({ token, user }) {
  try {
    if (token) sessionStorage.setItem(TOKEN_KEY, token);
    else sessionStorage.removeItem(TOKEN_KEY);
    if (token && user) sessionStorage.setItem(USER_KEY, JSON.stringify(user));
    else sessionStorage.removeItem(USER_KEY);
  } catch {
    // storage full / blocked: the in-memory Redux state still works
  }
}

const initial = readSession();

const authSlice = createSlice({
  name: "auth",
  initialState: {
    token: initial.token,
    user: initial.user,
    // With a token, wait for GET /me before treating the session as checked.
    authReady: !initial.token,
  },
  reducers: {
    // After a successful verify-otp: { token, user }
    credentialsReceived(state, { payload }) {
      state.token = payload?.token || "";
      state.user = payload?.user || null;
      state.authReady = true;
    },
    // Merge fresh fields into the signed-in user (GET /me, PATCH /me, local-only fields).
    userUpdated(state, { payload }) {
      if (!state.token || !payload) return;
      state.user = { ...(state.user || {}), ...payload };
    },
    authChecked(state) {
      state.authReady = true;
    },
    loggedOut(state) {
      state.token = "";
      state.user = null;
      state.authReady = true;
    },
  },
});

export const { credentialsReceived, userUpdated, authChecked, loggedOut } =
  authSlice.actions;
export default authSlice.reducer;

export const selectAuth = (state) => state.auth;
export const selectUser = (state) => state.auth.user;
export const selectToken = (state) => state.auth.token;
