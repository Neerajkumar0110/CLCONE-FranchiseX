import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  UserRound,
  ChevronDown,
  ClipboardList,
  UserPlus,
  Handshake,
  BarChart3,
  LogOut,
  Store,
  Globe,
} from "lucide-react";
import Logo from "../common/Logo";
import { NAV_LINKS, SITE } from "../../config/site";
import { useAuth } from "../../store/hooks";
import { roleOf, ROLE_LABEL } from "../../features/franchise-crm/roles";
import SiteSearch from "../common/SiteSearch";
import ProductsMenu from "./ProductsMenu";
import { franchiseTypesOf } from "../../features/franchise-crm/franchiseTypes";
export default function Header({ query, onQueryChange }) {
  const [open, setOpen] = useState(false);
  const { user: currentUser, logout } = useAuth();
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const accountMenuRef = useRef(null);
  const navigate = useNavigate();
  const accountTypeLabel = currentUser
    ? ROLE_LABEL[roleOf(currentUser)] || "Member"
    : "";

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
    logout();
    setAccountMenuOpen(false);
    navigate("/");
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
          <Logo />
        </Link>

        <nav className={open ? "open" : ""} aria-label="Main navigation">
          {NAV_LINKS.map((link) =>
            link.menu === "products" ? (
              <ProductsMenu key={link.label} onNavigate={() => setOpen(false)} />
            ) : link.external ? (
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
        </nav>

        <div className="hs">
          <SiteSearch
            variant="header"
            value={query}
            onValueChange={onQueryChange}
            onNavigate={() => setOpen(false)}
            placeholder="Search services, franchises..."
            ariaLabel="Search services and franchises"
          />

          {currentUser ? (
            <a
              className="btn header-list-business"
              href={SITE.buildWebsiteUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
            >
              <Globe size={16} /> Build Your Website
            </a>
          ) : (
            <Link
              className="btn header-list-business"
              to="/list-your-business"
              onClick={() => setOpen(false)}
            >
              <Store size={16} /> List Your Business
            </Link>
          )}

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
                  <small className="header-account-type is-franchise">
                    {franchiseTypesOf(currentUser).join(", ") || accountTypeLabel}
                  </small>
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
                      <small>{accountTypeLabel} account</small>
                      <small>{currentUser.email || "Signed in"}</small>
                    </span>
                  </div>
                  {[
                    { id: "dashboard", to: "/account", label: "Dashboard", icon: UserRound },
                    { id: "refer", to: "/account/referral-form", label: "Refer a candidate", icon: UserPlus },
                    { id: "candidates", to: "/account/candidates", label: "Candidates", icon: ClipboardList },
                    { id: "tracking", to: "/account/tracking", label: "Referral tracking", icon: Handshake },
                    { id: "reports", to: "/account/reports", label: "Reports", icon: BarChart3 },
                  ].map((item) => (
                    <Link
                      key={item.id}
                      role="menuitem"
                      to={item.to}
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
              onClick={() => navigate("/login")}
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
