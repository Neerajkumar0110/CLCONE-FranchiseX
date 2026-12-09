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
  writeSession,
} from "./slices/authSlice";
import { franchisexApi } from "./api/franchisexApi";

const { verifyRegisterOtp, verifyLoginOtp, getMe } = franchisexApi.endpoints;

// Connects API responses to the auth slice.
const listener = createListenerMiddleware();

// Right OTP -> { token, user } -> signed in.
listener.startListening({
  matcher: isAnyOf(verifyRegisterOtp.matchFulfilled, verifyLoginOtp.matchFulfilled),
  effect: (action, api) => api.dispatch(credentialsReceived(action.payload)),
});

// GET /me refreshes the cached user once the app starts.
listener.startListening({
  matcher: getMe.matchFulfilled,
  effect: (action, api) => {
    api.dispatch(userUpdated(action.payload));
    api.dispatch(authChecked());
  },
});
listener.startListening({
  matcher: getMe.matchRejected,
  // 401 already signed the user out; other errors keep the cached user.
  effect: (_action, api) => api.dispatch(authChecked()),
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
    getDefault()
      .prepend(listener.middleware)
      .concat(franchisexApi.middleware),
});

// Keep sessionStorage in step with the auth state.
let lastAuth = store.getState().auth;
store.subscribe(() => {
  const { auth } = store.getState();
  if (auth.token !== lastAuth.token || auth.user !== lastAuth.user) {
    writeSession(auth);
  }
  lastAuth = auth;
});

// Refetch on window focus / reconnect (only for queries that opt in).
setupListeners(store.dispatch);

// Signed in from an earlier visit: check the token and refresh the user.
if (store.getState().auth.token) {
  store.dispatch(getMe.initiate());
}
