import { useEffect } from "react";
import { Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../store/hooks";
import CrmNav from "./components/CrmNav";
import { ROUTE_ROLES, homeFor, roleOf } from "./roles";
import "./crm.css";

export { homeFor } from "./roles";

const FONTS_ID = "cr-fonts";
const FONTS = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@600;700&display=swap";

/** /account → the signed-in user's home screen. */
export function AccountIndex() {
  const { user, authReady } = useAuth();
  if (!authReady) return <Checking />;
  if (!user) return <SignInPrompt />;
  return <Navigate to={homeFor(user)} replace />;
}

function Checking() {
  return (
    <main className="min-h-[60vh] px-4 py-20 text-center text-slate-400" role="status" aria-busy="true">
      Checking your session…
    </main>
  );
}

function SignInPrompt() {
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  return (
    <main className="min-h-[60vh] px-4 py-20 text-center text-white">
      <div className="mx-auto max-w-lg rounded-3xl border border-blue-200/10 bg-[#0b1932] p-8">
        <h1 className="text-2xl font-bold">Please sign in to continue</h1>
        <p className="mt-2 text-sm text-slate-400">Your dashboard is available after you sign in to your account.</p>
        <button onClick={() => navigate(`${pathname}${search}`, { state: { openLogin: true } })} className="mt-6 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-500">
          Go to sign in
        </button>
      </div>
    </main>
  );
}

function NoAccess({ user }) {
  const navigate = useNavigate();
  return (
    <main className="cr-pg" style={{ alignItems: "center", justifyContent: "center", minHeight: "70vh" }}>
      <section className="cr-cd" style={{ maxWidth: "460px", textAlign: "center", display: "flex", flexDirection: "column", gap: "10px" }}>
        <h1 className="cr-ttl" style={{ fontSize: "22px" }}>
          You do not have access to this page
        </h1>
        <p className="cr-sub">This screen is not part of your role. Your own dashboard has everything you can use.</p>
        <div>
          <button type="button" className="cr-btn cr-p" onClick={() => navigate(homeFor(user), { replace: true })}>
            Go to my dashboard
          </button>
        </div>
      </section>
    </main>
  );
}

export default function CrmLayout() {
  const { user, authReady } = useAuth();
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

  if (!authReady) return <Checking />;
  if (!user) return <SignInPrompt />;

  const section = pathname.replace(/^\/account\/?/, "").split("/")[0];
  const allowed = ROUTE_ROLES[section];
  const ok = !allowed || allowed.includes(roleOf(user));

  return (
    <div className="cr-app">
      <div className="cr-side">
        <CrmNav />
      </div>
      {ok ? <Outlet /> : <NoAccess user={user} />}
    </div>
  );
}
