import { createSlice } from "@reduxjs/toolkit";

// Session (see store/api/franchisexApi.js):
//   access token  short-lived (15 min), kept ONLY in memory (this slice)
//   refresh token HttpOnly cookie set by the server — JavaScript never sees it
// On page load the app calls POST /auth/refresh to get a new access token, so a
// refresh keeps the user signed in without storing any token in the browser.

// Old versions kept the token in sessionStorage — remove it.
try {
  sessionStorage.removeItem("franchisex_token");
  sessionStorage.removeItem("franchisex_current_user");
} catch {
  // storage blocked: nothing to clean
}

const authSlice = createSlice({
  name: "auth",
  initialState: {
    token: "",
    user: null,
    // false until the first /auth/refresh answers (signed in or not)
    authReady: false,
    // shown once on the sign-in screen ("You were signed out…")
    notice: "",
  },
  reducers: {
    // After a right OTP or a refresh: { token|accessToken, user }
    credentialsReceived(state, { payload }) {
      state.token = payload?.accessToken || payload?.token || "";
      state.user = payload?.user || null;
      state.authReady = true;
      state.notice = "";
    },
    // Merge fresh fields into the signed-in user (GET /me, PATCH /me).
    userUpdated(state, { payload }) {
      if (!state.token || !payload) return;
      state.user = { ...(state.user || {}), ...payload };
    },
    authChecked(state) {
      state.authReady = true;
    },
    loggedOut(state, { payload }) {
      state.token = "";
      state.user = null;
      state.authReady = true;
      state.notice = payload?.notice || "";
    },
    noticeCleared(state) {
      state.notice = "";
    },
  },
});

export const { credentialsReceived, userUpdated, authChecked, loggedOut, noticeCleared } = authSlice.actions;
export default authSlice.reducer;

export const selectAuth = (state) => state.auth;
export const selectUser = (state) => state.auth.user;
export const selectToken = (state) => state.auth.token;
