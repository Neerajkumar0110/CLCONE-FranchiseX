import { useEffect } from "react";
import { Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../store/hooks";
import CrmNav from "./components/CrmNav";
import "./crm.css";

const FONTS_ID = "cr-fonts";
const FONTS =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@600;700&display=swap";

/** First screen after sign-in, by account type. */
export function homeFor(user) {
  const t = `${user?.accountType || ""} ${user?.role || ""}`.toLowerCase();
  if (t.includes("franchisor")) return "/account/franchisor";
  if (t.includes("collaborator")) return "/account/collaborator";
  if (t.includes("student")) return "/account/student-referral";
  if (t.includes("franchisee")) return "/account/franchisee";
  return "/account/dashboard";
}

/** /account → the signed-in user's home screen. */
export function AccountIndex() {
  const { user } = useAuth();
  return <Navigate to={homeFor(user)} replace />;
}

export default function CrmLayout() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    if (document.getElementById(FONTS_ID)) return;
    const link = document.createElement("link");
    link.id = FONTS_ID;
    link.rel = "stylesheet";
    link.href = FONTS;
    document.head.appendChild(link);
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  if (!user)
    return (
      <main className="min-h-[60vh] px-4 py-20 text-center text-white">
        <div className="mx-auto max-w-lg rounded-3xl border border-blue-200/10 bg-[#0b1932] p-8">
          <h1 className="text-2xl font-bold">Please sign in to continue</h1>
          <p className="mt-2 text-sm text-slate-400">Your dashboard is available after you sign in to your account.</p>
          <button
            onClick={() => navigate("/", { state: { openLogin: true } })}
            className="mt-6 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-500"
          >
            Go to sign in
          </button>
        </div>
      </main>
    );

  return (
    <div className="cr-app">
      <div className="cr-side">
        <CrmNav />
      </div>
      <Outlet />
    </div>
  );
}
