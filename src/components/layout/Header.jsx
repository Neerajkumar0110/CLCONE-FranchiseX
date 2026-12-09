import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Search,
  Store,
  UserRound,
  ChevronDown,
  ClipboardList,
  Bell,
  UserPlus,
  Handshake,
  BarChart3,
  Headphones,
  LogOut,
} from "lucide-react";
import logo from "../../assets/logo.png";
import { NAV_LINKS, SITE } from "../../config/site";
export default function Header({ query, onQueryChange }) {
  const [open, setOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(
        sessionStorage.getItem("franchisex_current_user") || "null",
      );
    } catch {
      return null;
    }
  });
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const accountMenuRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const syncUser = () => {
      try {
        setCurrentUser(
          JSON.parse(
            sessionStorage.getItem("franchisex_current_user") || "null",
          ),
        );
      } catch {
        setCurrentUser(null);
      }
    };
    window.addEventListener("franchisex-auth-change", syncUser);
    return () => window.removeEventListener("franchisex-auth-change", syncUser);
  }, []);

  useEffect(() => {
    if (!accountMenuOpen) return;
    const closeOutside = (event) =>
      accountMenuRef.current &&
      !accountMenuRef.current.contains(event.target) &&
      setAccountMenuOpen(false);
    const closeEscape = (event) =>
      event.key === "Escape" && setAccountMenuOpen(false);
    document.addEventListener("mousedown", closeOutside);
    document.addEventListener("keydown", closeEscape);
    return () => {
      document.removeEventListener("mousedown", closeOutside);
      document.removeEventListener("keydown", closeEscape);
    };
  }, [accountMenuOpen]);

  const handleLogout = () => {
    sessionStorage.removeItem("franchisex_current_user");
    setCurrentUser(null);
    setAccountMenuOpen(false);
    window.dispatchEvent(new CustomEvent("franchisex-auth-change"));
    navigate("/");
  };

  const handleSearch = (e) => {
    e.preventDefault();

    const searchValue = query.trim();

    if (!searchValue) return;

    // Same search route used by the first hero card
    navigate(`/franchise?search=${encodeURIComponent(searchValue)}`);

    setOpen(false);
  };

  return (
    <header>
      <div className="wrap">
        <Link
          className="logo"
          to="/"
          aria-label={`${SITE.name} home`}
          onClick={() => setOpen(false)}
        >
          <img src={logo} alt={SITE.name} />
        </Link>

        <nav className={open ? "open" : ""} aria-label="Main navigation">
          {NAV_LINKS.map((link) =>
            link.external ? (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ) : (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) => (isActive ? "on" : "")}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            ),
          )}

          <Link
            className="mobile-list-brand"
            to="/list-your-brand"
            onClick={() => setOpen(false)}
          >
            List Your Brand
          </Link>
        </nav>

        <div className="hs">
          <form className="header-search" onSubmit={handleSearch}>
            <Search size={17} className="search-icon" />

            <input
              type="search"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Search services, franchises..."
              aria-label="Search services and franchises"
            />

            <button
              type="submit"
              className="header-search-btn"
              aria-label="Search"
            >
              <Search size={16} />
              <span>Search</span>
            </button>
          </form>

          <Link className="btn header-franchise" to="/list-your-brand">
            <Store size={16} />
            List Your Brand
          </Link>

          {currentUser ? (
            <div className="header-account-wrap" ref={accountMenuRef}>
              <button
                className={`btn header-account-trigger ${accountMenuOpen ? "is-open" : ""}`}
                type="button"
                onClick={() => setAccountMenuOpen((value) => !value)}
                aria-haspopup="menu"
                aria-expanded={accountMenuOpen}
              >
                <span className="header-account-avatar">
                  {currentUser.fullName?.trim()?.[0]?.toUpperCase() || (
                    <UserRound size={16} />
                  )}
                </span>
                <span className="header-account-name">
                  {currentUser.fullName?.split(" ")[0] || "My account"}
                </span>
                <ChevronDown
                  size={16}
                  className={
                    accountMenuOpen
                      ? "header-account-chevron rotated"
                      : "header-account-chevron"
                  }
                />
              </button>
              {accountMenuOpen && (
                <div className="header-account-dropdown" role="menu">
                  <div className="header-account-dropdown-head">
                    <span className="header-account-avatar large">
                      {currentUser.fullName?.trim()?.[0]?.toUpperCase() || "U"}
                    </span>
                    <span className="header-account-meta">
                      <strong>{currentUser.fullName || "Member"}</strong>
                      <small>{currentUser.email || "Signed in"}</small>
                    </span>
                  </div>
                  {[
                    {
                      id: "overview",
                      label: "Dashboard overview",
                      icon: UserRound,
                    },
                    {
                      id: "applications",
                      label: "My applications",
                      icon: ClipboardList,
                    },
                    { id: "notifications", label: "Notifications", icon: Bell },
                    { id: "profile", label: "My profile", icon: UserPlus },
                    { id: "referrals", label: "My referrals", icon: Handshake },
                    { id: "charts", label: "Analytics", icon: BarChart3 },
                    {
                      id: "support",
                      label: "Support center",
                      icon: Headphones,
                    },
                  ].map((item) => (
                    <Link
                      key={item.id}
                      role="menuitem"
                      to={`/account?section=${item.id}`}
                      onClick={() => setAccountMenuOpen(false)}
                    >
                      <item.icon size={16} />
                      <span>{item.label}</span>
                    </Link>
                  ))}
                  <Link
                    className="header-account-open"
                    to="/account"
                    onClick={() => setAccountMenuOpen(false)}
                  >
                    Open user account <span>→</span>
                  </Link>
                  <button
                    type="button"
                    className="header-account-logout"
                    onClick={handleLogout}
                  >
                    <LogOut size={16} /> Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              className="btn header-login"
              type="button"
              onClick={() =>
                window.dispatchEvent(new CustomEvent("franchisex-open-login"))
              }
            >
              <UserRound size={16} /> Login
            </button>
          )}
        </div>

        <button
          className="burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
    </header>
  );
}
