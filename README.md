# FranchiseX --- Career Lab Consulting

A responsive franchise discovery and business-growth website built with
**React 18, Vite, React Router, Tailwind CSS 4, and Lucide React**. The
application includes public-facing pages, franchise enquiry forms, a
demo member account area, and a referral-management workspace integrated
into the member dashboard.

> **Project status:** Frontend prototype/demo. The current repository
> does not include a production backend, database, or real
> authentication service. Read the Data, Authentication & Production
> Readiness section before using it with real customers.

------------------------------------------------------------------------

## Contents

1.  [Project overview](#project-overview)
2.  [Technology stack](#technology-stack)
3.  [Features](#features)
4.  [Routes and navigation](#routes-and-navigation)
5.  [Getting started](#getting-started)
6.  [Demo login](#demo-login)
7.  [Member dashboard](#member-dashboard)
8.  [Referral management](#referral-management)
9.  [Forms and enquiry flow](#forms-and-enquiry-flow)
10. [Project structure](#project-structure)
11. [Configuration](#configuration)
12. [Data storage and current
    limitations](#data-storage-and-current-limitations)
13. [Production-readiness checklist](#production-readiness-checklist)
14. [Build and deployment](#build-and-deployment)
15. [Troubleshooting](#troubleshooting)

------------------------------------------------------------------------

## Project overview

FranchiseX is the franchise and business-opportunity experience for
Career Lab Consulting. It provides visitors with information about
services and franchise opportunities, allows prospective franchisees and
brands to submit their details, and gives signed-in demo members a
dashboard for viewing sample account information and managing referral
links.

The website uses React Router for page navigation. Shared layout
elements (top bar, header, and footer) are rendered through the main
layout. The UI is styled with Tailwind CSS 4 and project-specific styles
in `src/styles/tailwind.css`.

## Technology stack

  Technology            Purpose
  --------------------- -------------------------------------------
  React 18              Component-based user interface
  Vite 5                Development server and production bundler
  React Router 6        Client-side page routing
  Tailwind CSS 4        Utility-first styling
  `@tailwindcss/vite`   Tailwind integration with Vite
  Lucide React          Interface icons
  JavaScript / JSX      Application source

### Package scripts

``` bash
npm run dev      # Start the local development server
npm run build    # Create the production build in dist/
npm run preview  # Preview the production build locally
```

## Features

### Public website

-   Home page with hero/slider content and franchise discovery sections.
-   Services page describing the business services.
-   Franchise page with franchise listings and filtering/search.
-   Product navigation configured to open the Career Lab Consulting
    product page.
-   Contact page and consultation/contact section.
-   Shared responsive header, top bar, and footer.
-   Floating career-advice/chat interface.
-   Ambient background animation elements.
-   Responsive layouts and interactive UI states.

### Franchise and brand enquiry

-   **Become a Franchisee** page for prospective franchise partners.
-   **List Your Brand** page for brands interested in listing their
    franchise.
-   Multi-step form components are used for the franchisee flow.
-   Industry, service, and form-option data are maintained in separate
    data modules.

### Member account

-   Login/register entry points in the top navigation.
-   Demo member dashboard at `/account`.
-   Horizontal dashboard navigation designed to wrap on smaller screens.
-   Profile dropdown in the signed-in top bar provides shortcuts to
    dashboard sections.
-   Sign out is available inside the account dashboard, not as a
    separate top-bar button.
-   The public/signed-out top bar no longer displays a Referrals
    shortcut.

### Referral workspace

Referral management is located inside **My Referrals** in the member
dashboard. The integrated referral area includes:

-   Create a referral and choose a destination portal.
-   Generate a referral code and shareable referral URL.
-   Copy referral links and share through WhatsApp.
-   View referral activity/click information available in the local
    prototype.
-   Search and filter referral records.
-   Update referral lead status in the dashboard.
-   Export referral records to CSV.
-   Open referral URLs through `/referral/:code`.
-   Legacy `/franchisor/dashboard` route redirects to
    `/account?section=referrals`.

The portal choices are defined in
`src/features/referrals/lib/referralConfig.js`.

## Routes and navigation

  Path                               Page / behavior
  ---------------------------------- -----------------------------------------
  `/`                                Home
  `/services`                        Services
  `/franchise`                       Franchise listings and discovery
  `/contact`                         Contact page
  `/register`                        Registration page
  `/account`                         Signed-in member dashboard
  `/account?section=overview`        Dashboard overview
  `/account?section=applications`    My Applications
  `/account?section=notifications`   Notifications
  `/account?section=profile`         My Profile
  `/account?section=referrals`       My Referrals
  `/account?section=analytics`       Analytics
  `/account?section=support`         Support Center
  `/franchisor/dashboard`            Redirects to My Referrals in `/account`
  `/referral/:code`                  Referral redirect/attribution route
  `/become-a-franchisee`             Become a Franchisee form
  `/list-your-brand`                 List Your Brand form
  `*`                                Not-found page

Dashboard section links use the `section` query parameter so a member
can open a specific dashboard section directly.

## Getting started

### Prerequisites

-   Node.js (use a current LTS release).
-   npm (installed with Node.js).
-   A terminal such as PowerShell, Command Prompt, or the VS Code
    terminal.

Check your installed versions:

``` bash
node -v
npm -v
```

### Install and run

1.  Extract the project ZIP.
2.  Open a terminal in the project folder (the folder containing
    `package.json`).
3.  Install dependencies.
4.  Start Vite.

``` bash
npm install
npm run dev
```

Vite normally prints a local address such as:

``` text
http://localhost:5173
```

Open that address in your browser. Keep the terminal running while
developing.

### Create a production build

``` bash
npm run build
```

The generated static site is written to the `dist/` directory.

To test that build locally:

``` bash
npm run preview
```

## Demo login

The current project includes a frontend-only demo account for testing
the member dashboard.

  Field          Demo value
  -------------- --------------------------------
  Account type   Franchisee
  Email          `demo@careerlabconsulting.com`
  Username       `ashu.demo`
  Password       `Demo@123`

To test:

1.  Run the project locally.
2.  Open the website.
3.  Choose **Login** in the top bar.
4.  Select the **Franchisee** account type/tab if prompted.
5.  Enter the demo email or username and password.
6.  After successful demo sign-in, the account dashboard opens.

**Security warning:** These credentials and the mock authentication
logic are present in frontend source code. They are for local
demonstration only. Do not use this authentication approach or these
credentials for a live production service.

## Member dashboard

The dashboard is available at `/account`. Its sections are:

  -----------------------------------------------------------------------
  Section                             Current prototype behavior
  ----------------------------------- -----------------------------------
  Overview                            Welcome area, sample KPI cards,
                                      activity chart, recent activity,
                                      and quick actions

  My Applications                     Sample application records,
                                      search/filter controls, and a
                                      detail view

  Notifications                       Sample notifications, unread count,
                                      and mark-as-read interactions

  My Profile                          Profile preview and editable UI
                                      state

  My Referrals                        Integrated referral-management
                                      workspace

  Analytics                           Sample monthly engagement charts
                                      and summary cards

  Support Center                      Demo support-ticket interaction
                                      displayed in the current page state
  -----------------------------------------------------------------------

The profile dropdown in the signed-in top bar links to the dashboard
sections. The dashboard's own horizontal navigation contains the section
links and Sign out. The navigation is designed to wrap rather than
extend off-screen on smaller viewports.

## Referral management

### Where it lives

Sign in and open **My Referrals** from the account dashboard, or visit:

``` text
/account?section=referrals
```

The old path below is retained for compatibility and redirects to the
member referral section:

``` text
/franchisor/dashboard
```

### Referral portal options

The current portal configuration includes:

-   Internships
-   Freelance Portal
-   Hiring & Job Portal
-   SaaS Products
-   Franchisee & Reseller Portal
-   Custom AI Development

The configured destination URLs and labels are maintained in:

``` text
src/features/referrals/lib/referralConfig.js
```

### Referral URL behavior

A referral link contains a generated code and routes through
`/referral/:code`. The redirect page uses the referral record available
to the current browser prototype and appends referral attribution
information to the configured destination URL.

**Important:** A destination portal must explicitly read and persist the
referral parameter for real signup/conversion attribution. Merely adding
a query parameter does not guarantee that a destination site records the
referral.

### Local storage

Referral records are stored in the browser's `localStorage` using this
key:

``` text
franchisex_referrals_v1
```

This means referral records are local to that browser profile/device.
They are not shared between members, browsers, or devices and are not
stored in a central database.

## Forms and enquiry flow

### Become a Franchisee

The page is available at `/become-a-franchisee`. It uses reusable form
components under `src/components/forms/`, including the stepper, contact
step, preferences step, and field component.

### List Your Brand

The page is available at `/list-your-brand`. It contains the
brand/franchise listing enquiry form.

### Contact / consultation behavior

The contact/consultation flow has a special frontend behavior for an
already signed-in demo member: after a successful form submission, the
UI displays a success message and redirects to the home page after five
seconds. A visitor who is not signed in follows the existing
registration flow.

**Backend limitation:** This is currently a client-side flow. It does
not save an enquiry to a server, send an email, or create a CRM record
unless a backend integration is added.

## Project structure

``` text
FranchiseX/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── assets/
    │   └── logo.png
    ├── config/
    │   └── site.js
    ├── components/
    │   ├── common/
    │   │   ├── DetailModal.jsx
    │   │   ├── FeatureCard.jsx
    │   │   ├── FranchiseCard.jsx
    │   │   └── SectionHeading.jsx
    │   ├── forms/
    │   │   ├── Field.jsx
    │   │   ├── StepContact.jsx
    │   │   ├── StepPreferences.jsx
    │   │   └── Stepper.jsx
    │   ├── layout/
    │   │   ├── Footer.jsx
    │   │   ├── Header.jsx
    │   │   ├── Layout.jsx
    │   │   └── TopBar.jsx
    │   └── sections/
    │       ├── Consultation.jsx
    │       ├── Franchises.jsx
    │       ├── Hero.jsx
    │       ├── Industries.jsx
    │       ├── ListBrand.jsx
    │       ├── Services.jsx
    │       ├── Stats.jsx
    │       └── WhyChoose.jsx
    ├── data/
    │   ├── consultationOptions.js
    │   ├── franchises.js
    │   ├── formOptions.js
    │   ├── industries.js
    │   ├── mockUsers.js
    │   ├── services.js
    │   └── userDashboardData.js
    ├── features/
    │   ├── ai-chat/
    │   │   └── components/
    │   │       └── FloatingCareerAdvice.jsx
    │   ├── ambient-background/
    │   │   └── components/
    │   │       └── AmbientBubbles.jsx
    │   ├── contact/
    │   │   └── pages/
    │   │       └── ContactPage.jsx
    │   ├── products/
    │   │   └── productConfig.js
    │   ├── referrals/
    │   │   ├── lib/
    │   │   │   └── referralConfig.js
    │   │   └── pages/
    │   │       ├── ReferralDashboard.jsx
    │   │       └── ReferralRedirect.jsx
    │   └── user-dashboard/
    │       └── pages/
    │           └── UserDashboard.jsx
    ├── hooks/
    │   └── useFranchiseFilter.js
    ├── pages/
    │   ├── BecomeFranchisee.jsx
    │   ├── FranchisePage.jsx
    │   ├── Home.jsx
    │   ├── ListYourBrand.jsx
    │   ├── RegisterPage.jsx
    │   └── ServicesPage.jsx
    └── styles/
        └── tailwind.css
```

## Configuration

### Site contact details and navigation

Update:

``` text
src/config/site.js
```

This file contains the site name, phone number, email address, and
navigation link configuration.

### Product destination

The product link is configured in:

``` text
src/features/products/productConfig.js
```

### Static page content

Most editable demo content is in:

``` text
src/data/
```

This includes services, industries, franchise examples, consultation
options, form options, mock users, and dashboard sample data.

### Styling

Main project styles and custom CSS are in:

``` text
src/styles/tailwind.css
```

Component-level utility classes are also used throughout the JSX files.

### Demo authentication

The mock account and authentication lookup are in:

``` text
src/data/mockUsers.js
```

Do not add real passwords or production user records to this file.

## Data storage and current limitations

This repository is currently a **frontend prototype**. The following
behaviors are simulated or browser-local:

-   Authentication checks a hard-coded mock user in frontend JavaScript.
-   The current signed-in user's basic profile is held in
    `sessionStorage` for the browser tab session under
    `franchisex_current_user`.
-   Referral records are stored in `localStorage` under
    `franchisex_referrals_v1`.
-   Applications, notifications, analytics, and sample activity use
    static data from `src/data/userDashboardData.js`.
-   Profile edits, notification read/unread changes, and support tickets
    are UI state and are not persisted to a backend.
-   Contact/consultation success feedback does not, by itself, mean that
    an enquiry was stored or emailed.
-   Referral clicks and statuses are prototype-level browser data, not
    authoritative server-side analytics.
-   No central database, server-side access control, payment processing,
    or production API is included in this frontend package.

Browser storage can be cleared by the user and is not suitable as a
source of truth for business records.

## Production-readiness checklist

Before launching this for real users, plan and implement the following:

-   [ ] Build a backend API and connect a database.
-   [ ] Replace mock login with secure authentication (hashed passwords,
    secure session/token handling, expiry, refresh, and logout).
-   [ ] Add server-side authorization and role-based access for
    franchisees, franchisors, and administrators.
-   [ ] Never expose passwords, private keys, or API secrets in frontend
    code.
-   [ ] Persist contact and franchise enquiries to the backend.
-   [ ] Add server-side validation, input sanitization, spam protection,
    and rate limiting.
-   [ ] Store profile changes, applications, notifications, analytics,
    and support tickets in the database.
-   [ ] Associate referral records with authenticated users on the
    server.
-   [ ] Record referral clicks server-side and implement
    destination-side attribution/conversion callbacks.
-   [ ] Add audit history and safeguards against referral-code abuse.
-   [ ] Add privacy policy, terms, consent handling, and appropriate
    data-retention practices.
-   [ ] Configure HTTPS, production environment variables, logging,
    monitoring, and backups.
-   [ ] Test all routes, forms, responsive layouts, and account
    permissions before launch.

## Build and deployment

The project is a Vite single-page application. Build it with:

``` bash
npm install
npm run build
```

Deploy the contents of `dist/` to a static hosting provider that
supports SPA routing.

Because React Router handles routes in the browser, configure the
hosting provider to serve `index.html` for unknown application paths.
Examples:

### Netlify

Create a file named `public/_redirects` (or configure the equivalent
redirect rule in the hosting dashboard):

``` text
/* /index.html 200
```

### Nginx

Use a fallback similar to:

``` nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

Set the final production domain and any environment-specific service
URLs in the appropriate configuration before deployment.

## Troubleshooting

### `npm` or `node` is not recognized

Install Node.js LTS, close and reopen the terminal, then verify
`node -v` and `npm -v`.

### Dependencies are missing

Run this from the folder containing `package.json`:

``` bash
npm install
```

### Port 5173 is already in use

Vite may offer another port automatically. Use the URL printed in the
terminal, or stop the other process using port 5173.

### A page refresh shows a 404 after deployment

Configure the hosting provider's SPA rewrite/fallback so application
routes return `index.html`.

### Demo login does not work

Check that you selected the Franchisee account type and entered the demo
email or username and password exactly as shown in the Demo login
section. This login is only a frontend demo.

### Referral data is missing on another browser/device

That is expected with the current prototype: referral data is stored in
the current browser's local storage. A shared backend and database are
required for cross-device access.

------------------------------------------------------------------------

## Maintenance notes

-   Keep route definitions in `src/App.jsx`.
-   Keep shared header/footer/layout changes in
    `src/components/layout/`.
-   Keep global styling changes in `src/styles/tailwind.css`.
-   Keep static content in `src/data/`.
-   Keep referral portal destinations and local storage helpers in
    `src/features/referrals/lib/referralConfig.js`.
-   Keep the referral workspace inside the member dashboard under **My
    Referrals**.
-   Preserve existing form styling and behavior when changing unrelated
    site sections.
