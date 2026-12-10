import { Routes, Route, Navigate } from "react-router-dom";

import useFranchiseFilter from "./hooks/useFranchiseFilter";

import Layout from "./components/layout/Layout";

import Home from "./pages/Home";
import ServicesPage from "./pages/ServicesPage";
import FranchisePage from "./pages/FranchisePage";
import BecomeFranchisee from "./pages/BecomeFranchisee";
import ListYourBrand from "./pages/ListYourBrand";
import RegisterPage from "./pages/RegisterPage";

import ContactPage from "./features/contact/pages/ContactPage";
import ReferralRedirect from "./features/referrals/pages/ReferralRedirect";
import UserDashboard from "./features/user-dashboard/pages/UserDashboard";

function NotFound() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-20 text-center">
      <h2 className="text-3xl font-bold text-white">Page not found</h2>

      <p className="mt-3 text-slate-300">
        The page you are looking for doesn't exist.
      </p>
    </main>
  );
}

export default function App() {
  const { query, setQuery, results } = useFranchiseFilter();

  return (
    <Routes>
      <Route element={<Layout query={query} onQueryChange={setQuery} />}>
        {/* Home */}
        <Route
          index
          element={
            <Home query={query} onQueryChange={setQuery} results={results} />
          }
        />

        {/* Authentication */}
        <Route
          path="login"
          element={<Navigate to="/" replace state={{ openLogin: true }} />}
        />

        <Route path="register" element={<RegisterPage />} />

        {/* Main Pages */}
        <Route path="services" element={<ServicesPage />} />

        <Route path="franchise" element={<FranchisePage results={results} />} />

        <Route path="contact" element={<ContactPage />} />

        <Route path="become-a-franchisee" element={<BecomeFranchisee />} />

        <Route path="list-your-brand" element={<ListYourBrand />} />

        {/* User Dashboard */}
        <Route path="account" element={<UserDashboard />} />

        {/* Legacy Franchisor Dashboard Redirect */}
        <Route
          path="franchisor/dashboard"
          element={<Navigate to="/account?section=referrals" replace />}
        />

        {/* Referral Redirect */}
        <Route path="referral/:code" element={<ReferralRedirect />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
