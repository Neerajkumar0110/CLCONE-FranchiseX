import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import TopBar from "./TopBar";
import Header from "./Header";
import Footer from "./Footer";
import FloatingCareerAdvice from "../../features/ai-chat/components/FloatingCareerAdvice";
import AmbientBubbles from "../../features/ambient-background/components/AmbientBubbles";
export default function Layout({ query, onQueryChange }) {
  const { pathname } = useLocation();
  const isAccountPage = pathname.startsWith("/account");
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, [pathname]);

  return (
    <div className="app">
      {!isAccountPage && <AmbientBubbles />}
      {!isAccountPage && (
        <div className="site-header-stack">
          <TopBar />
          <Header query={query} onQueryChange={onQueryChange} />
        </div>
      )}
      <main>
        <Outlet />
      </main>
      {!isAccountPage && <Footer />}
      {!isAccountPage && <FloatingCareerAdvice />}
    </div>
  );
}
