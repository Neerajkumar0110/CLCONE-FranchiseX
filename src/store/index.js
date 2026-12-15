import {
  configureStore,
  createListenerMiddleware,
  isAnyOf,
} from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import authReducer, {
  authChecked,
  credentialsReceived,
  loggedOut,
  userUpdated,
} from "./slices/authSlice";
import { franchisexApi, refreshSession } from "./api/franchisexApi";
import "./api/crmApi"; // registers the CRM endpoints

const { verifyRegisterOtp, verifyLoginOtp, getMe, updateMe } =
  franchisexApi.endpoints;

// Connects API responses to the auth slice.
const listener = createListenerMiddleware();

// Right OTP -> { accessToken, user } -> signed in.
listener.startListening({
  matcher: isAnyOf(
    verifyRegisterOtp.matchFulfilled,
    verifyLoginOtp.matchFulfilled,
  ),
  effect: (action, api) => api.dispatch(credentialsReceived(action.payload)),
});

// GET /me and PATCH /me refresh the user.
listener.startListening({
  matcher: isAnyOf(getMe.matchFulfilled, updateMe.matchFulfilled),
  effect: (action, api) => api.dispatch(userUpdated(action.payload)),
});

// Sign out: drop every cached response so the next user never sees old data.
listener.startListening({
  actionCreator: loggedOut,
  effect: (_action, api) => api.dispatch(franchisexApi.util.resetApiState()),
});

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [franchisexApi.reducerPath]: franchisexApi.reducer,
  },
  middleware: (getDefault) =>
    getDefault().prepend(listener.middleware).concat(franchisexApi.middleware),
});

// Refetch on window focus / reconnect (only for queries that opt in).
setupListeners(store.dispatch);

// App start: the refresh cookie (if any) gives a new access token.
refreshSession({
  dispatch: store.dispatch,
  getState: store.getState,
  signal: new AbortController().signal,
  endpoint: "refresh",
  type: "mutation",
  extra: undefined,
})
  .catch(() => null)
  .finally(() => store.dispatch(authChecked()));

// Signed out in another tab → sign out here too (logout broadcasts this key).
try {
  window.addEventListener("storage", (e) => {
    if (e.key === "franchisex_logout" && store.getState().auth.user)
      store.dispatch(loggedOut({ notice: "You signed out in another tab." }));
  });
} catch {
  // no window (tests)
}
