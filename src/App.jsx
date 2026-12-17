import { Routes, Route, Navigate } from "react-router-dom";

import useFranchiseFilter from "./hooks/useFranchiseFilter";

import Layout from "./components/layout/Layout";

import Home from "./pages/Home";
import ServicesPage from "./pages/ServicesPage";
import FranchisePage from "./pages/FranchisePage";
import AboutPage from "./pages/AboutPage";
import ListYourBusiness from "./pages/ListYourBusiness";
import ListYourBrand from "./pages/ListYourBrand";
import RegisterPage from "./pages/RegisterPage";

import ContactPage from "./features/contact/pages/ContactPage";
import ReferralRedirect from "./features/referrals/pages/ReferralRedirect";
import CrmLayout, { AccountIndex } from "./features/franchise-crm/CrmLayout";
import MainDashboard from "./features/franchise-crm/pages/MainDashboard";
import FranchisorDashboard from "./features/franchise-crm/pages/FranchisorDashboard";
import DistrictAllocation from "./features/franchise-crm/pages/DistrictAllocation";
import FranchiseeDashboard from "./features/franchise-crm/pages/FranchiseeDashboard";
import CollaboratorDashboard from "./features/franchise-crm/pages/CollaboratorDashboard";
import ReferralForm from "./features/franchise-crm/pages/ReferralForm";
import CandidateDetails from "./features/franchise-crm/pages/CandidateDetails";
import DocumentsVerification from "./features/franchise-crm/pages/DocumentsVerification";
import FeesEmi from "./features/franchise-crm/pages/FeesEmi";
import ReferralTracking from "./features/franchise-crm/pages/ReferralTracking";
import ReportsAnalytics from "./features/franchise-crm/pages/ReportsAnalytics";
import Partners from "./features/franchise-crm/pages/Partners";
import Earnings from "./features/franchise-crm/pages/Earnings";
import Profile from "./features/franchise-crm/pages/Profile";
import Settings from "./features/franchise-crm/pages/Settings";
import AuditLog from "./features/franchise-crm/pages/AuditLog";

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

        <Route path="about" element={<AboutPage />} />

        {/* Franchise listings only (no forms). Applications live on /list-your-business. */}
        <Route path="franchise" element={<FranchisePage results={results} />} />

        <Route path="list-your-business" element={<ListYourBusiness />} />

        <Route path="contact" element={<ContactPage />} />

        {/* Old "Become a Franchisee" link: the form now lives on the Franchise page. */}
        <Route
          path="become-a-franchisee"
          element={<Navigate to="/list-your-business" replace />}
        />

        <Route path="list-your-brand" element={<ListYourBrand />} />

        {/* Account (CLC Franchise & Referral screens) */}
        <Route path="account">
          <Route index element={<AccountIndex />} />
          <Route element={<CrmLayout />}>
            <Route path="dashboard" element={<MainDashboard />} />
            <Route path="franchisor" element={<FranchisorDashboard />} />
            <Route path="districts" element={<DistrictAllocation />} />
            <Route path="franchisee" element={<FranchiseeDashboard />} />
            <Route path="collaborator" element={<CollaboratorDashboard />} />
            <Route path="student-referral" element={<Navigate to="/account" replace />} />
            <Route path="referral-form" element={<ReferralForm />} />
            <Route path="candidate" element={<Navigate to="/account/candidates" replace />} />
            <Route path="candidate/:id" element={<CandidateDetails />} />
            <Route path="candidates" element={<ReferralTracking />} />
            <Route path="admissions" element={<ReferralTracking />} />
            <Route path="documents" element={<DocumentsVerification />} />
            <Route path="fees" element={<FeesEmi />} />
            <Route path="fees/:id" element={<FeesEmi />} />
            <Route path="tracking" element={<ReferralTracking />} />
            <Route path="reports" element={<ReportsAnalytics />} />
            <Route path="partners" element={<Navigate to="/account/partners/franchisee" replace />} />
            <Route path="partners/:type" element={<Partners />} />
            <Route path="earnings" element={<Earnings />} />
            <Route path="payouts" element={<Earnings />} />
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
            <Route path="audit" element={<AuditLog />} />
          </Route>
        </Route>

        {/* Legacy Franchisor Dashboard Redirect */}
        <Route
          path="franchisor/dashboard"
          element={<Navigate to="/account/franchisor" replace />}
        />

        {/* Referral Redirect */}
        <Route path="referral/:code" element={<ReferralRedirect />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
