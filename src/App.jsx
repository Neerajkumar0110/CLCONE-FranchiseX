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
import CrmLayout, { AccountIndex } from "./features/franchise-crm/CrmLayout";
import MainDashboard from "./features/franchise-crm/pages/MainDashboard";
import FranchisorDashboard from "./features/franchise-crm/pages/FranchisorDashboard";
import DistrictAllocation from "./features/franchise-crm/pages/DistrictAllocation";
import FranchiseeDashboard from "./features/franchise-crm/pages/FranchiseeDashboard";
import CollaboratorDashboard from "./features/franchise-crm/pages/CollaboratorDashboard";
import StudentReferral from "./features/franchise-crm/pages/StudentReferral";
import ReferralForm from "./features/franchise-crm/pages/ReferralForm";
import CandidateDetails from "./features/franchise-crm/pages/CandidateDetails";
import DocumentsVerification from "./features/franchise-crm/pages/DocumentsVerification";
import FeesEmi from "./features/franchise-crm/pages/FeesEmi";
import ReferralTracking from "./features/franchise-crm/pages/ReferralTracking";
import ReportsAnalytics from "./features/franchise-crm/pages/ReportsAnalytics";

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

        {/* Account (CLC Franchise & Referral screens) */}
        <Route path="account">
          <Route index element={<AccountIndex />} />
          <Route element={<CrmLayout />}>
            <Route path="dashboard" element={<MainDashboard />} />
            <Route path="franchisor" element={<FranchisorDashboard />} />
            <Route path="districts" element={<DistrictAllocation />} />
            <Route path="franchisee" element={<FranchiseeDashboard />} />
            <Route path="collaborator" element={<CollaboratorDashboard />} />
            <Route path="student-referral" element={<StudentReferral />} />
            <Route path="referral-form" element={<ReferralForm />} />
            <Route path="candidate" element={<CandidateDetails />} />
            <Route path="documents" element={<DocumentsVerification />} />
            <Route path="fees" element={<FeesEmi />} />
            <Route path="tracking" element={<ReferralTracking />} />
            <Route path="reports" element={<ReportsAnalytics />} />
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
