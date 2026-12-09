# FranchiseX


## Manee AI panel layout update

- Reduced the open chat panel footprint and compacted its red title banner.
- Tightened chat message, quick-prompt, microphone, input, and send-button spacing.
- Kept the chat transcript scrollable and anchored the prompt/composer controls at the bottom.
- Added short-viewport sizing so the panel fits within the available screen height.
- This update changes layout only; the microphone control remains dependent on the existing voice-input implementation.


## Project layout

```
FrenchiseX/
├── src/                      React frontend (Vite)
│   └── store/                Redux Toolkit
│       ├── api/franchisexApi.js   ALL API endpoints in one place (RTK Query: cache, Bearer token, errors)
│       ├── slices/authSlice.js    signed-in user + token (kept in sessionStorage)
│       ├── hooks.js               useAuth, useReferrals, useSubmissions
│       └── index.js               store setup
├── backend/                  Express + MongoDB API  (port 8888)
│   ├── src/                  routes, models, middleware, config
│   ├── postman/              FranchiseX-API_postman_collection.json
│   └── .env                  PORT, MONGO_URI, JWT_SECRET, CLIENT_URL ...
└── .env                      VITE_API_BASE_URL=http://localhost:8888
```

## Run it

You need Node 18+ and MongoDB running locally (or a MongoDB Atlas URI in `backend/.env`).

```bash
# 1) backend  (http://localhost:8888)
npm run backend:install        # same as: cd backend && npm install
npm run backend                # same as: cd backend && npm run dev

# 2) frontend (http://localhost:5173) - in a second terminal
npm install
npm run dev
```

Check the backend: open `http://localhost:8888/api/franchisex-public/ping`.

### Test in Postman
1. Postman → Import → `backend/postman/FranchiseX-API_postman_collection.json`.
2. Collection variable `baseUrl` is already `http://localhost:8888`.
3. Sign in by **email OTP** (no passwords): run **Auth → 1. Register — send OTP** then **2. Register — verify OTP**. Next time: **3. Login — send OTP** then **4. Login — verify OTP**. With `FRANCHISEX_OTP_DEBUG=1` (default in `backend/.env`) no email is sent: the code comes back as `devOtp` and Postman copies it to `fxOtp`. The token is saved automatically; then run any request.
4. The **CRM team** folder needs a CRM token: set `CRM_JWT_SECRET` in `backend/.env` and put a token signed with it (payload `{ "role": "admin" }`) into the `crmToken` variable. Without `CRM_JWT_SECRET` those routes answer 503.

### Where to change localhost
- Frontend → `.env` → `VITE_API_BASE_URL`
- Backend → `backend/.env` → `PORT`, `MONGO_URI`, `CLIENT_URL` (the frontend address allowed by CORS)

## Where each endpoint is used
| Postman request | Code |
|---|---|
| Auth › Register / Login (send OTP + verify OTP) | `components/layout/TopBar.jsx` + `components/auth/OtpInput.jsx` → `store/hooks.js` (useAuth) |
| My account › Get / Update profile | `features/user-dashboard/pages/UserDashboard.jsx` (Profile) |
| My account › My submissions | UserDashboard › My Applications |
| Forms › investor | `pages/BecomeFranchisee.jsx` |
| Forms › brand | `pages/ListYourBrand.jsx` |
| Forms › consultation | `components/sections/Consultation.jsx` |
| Referrals › create / list / update / delete | `features/referrals/pages/ReferralDashboard.jsx` → `store/hooks.js` (useReferrals) |
| Referrals › link click | `features/referrals/pages/ReferralRedirect.jsx` |

State lives in the Redux store (`src/store`). Every request is defined once in `src/store/api/franchisexApi.js`; components use its hooks or the ones in `src/store/hooks.js`. Responses are cached and shared, and lists refresh by themselves after a change.
The login token is kept in `sessionStorage` (`franchisex_token`).

## Email OTP (register + login)
- Register form: full name, email, phone, location, account type (Franchisee selected by default) → **Send OTP**.
- Login form: email/username → **Send OTP**.
- After sending: 6 OTP boxes, a 15 s timer, **Verify OTP** button and **Resend OTP** below it (enabled when the timer ends).
- Verified → token saved → redirect to `/account` (dashboard).
- Backend `.env`: `FRANCHISEX_OTP_DEBUG` (1 = show code in API response, no email), `OTP_RESEND_SECONDS` (15), and `SMTP_*` / `MAIL_FROM` to really send emails (set DEBUG to 0 on a live server).
