import { useEffect, useRef, useState } from "react";
import { authenticateMockUser } from "../../data/mockUsers";
import companyLogo from "../../assets/logo.png";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  UserRound,
  X,
  Building2,
  Store,
  Eye,
  EyeOff,
  ArrowRight,
  UserPlus,
  Handshake,
  ChevronDown,
  ClipboardList,
  Bell,
  BarChart3,
  Headphones,
  KeyRound,
} from "lucide-react";
export default function TopBar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [loginOpen, setLoginOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const accountMenuRef = useRef(null);
  const [accountType, setAccountType] = useState("franchisor");
  const [authView, setAuthView] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [notice, setNotice] = useState("");
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(
        sessionStorage.getItem("franchisex_current_user") || "null",
      );
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (!accountMenuOpen) return undefined;
    const closeOnOutside = (event) => {
      if (
        accountMenuRef.current &&
        !accountMenuRef.current.contains(event.target)
      )
        setAccountMenuOpen(false);
    };
    const closeOnEscape = (event) =>
      event.key === "Escape" && setAccountMenuOpen(false);
    document.addEventListener("mousedown", closeOnOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [accountMenuOpen]);

  useEffect(() => {
    if (!loginOpen) return undefined;
    const onKeyDown = (event) => event.key === "Escape" && setLoginOpen(false);
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [loginOpen]);

  const openAuth = (view) => {
    setNotice("");
    setShowPassword(false);
    setShowConfirmPassword(false);
    setAuthView(view);
    setLoginOpen(true);
  };

  useEffect(() => {
    const openLoginModal = () => openAuth("login");
    window.addEventListener("franchisex-open-login", openLoginModal);
    return () =>
      window.removeEventListener("franchisex-open-login", openLoginModal);
  }, []);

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
    if (location.state?.openLogin) {
      setNotice("");
      setAuthView("login");
      setAccountType("franchisee");
      setLoginOpen(true);
      navigate(`${location.pathname}${location.search}`, {
        replace: true,
        state: null,
      });
      return;
    }
    if (location.state?.openRegister) {
      setNotice("");
      setShowPassword(false);
      setShowConfirmPassword(false);
      setAuthView("signup");
      setLoginOpen(true);
      navigate(`${location.pathname}${location.search}`, {
        replace: true,
        state: null,
      });
    }
  }, [
    location.key,
    location.pathname,
    location.search,
    location.state,
    navigate,
  ]);

  const changeView = (view) => {
    setNotice("");
    setShowPassword(false);
    setShowConfirmPassword(false);
    setAuthView(view);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const password = data.get("password");

    if (authView === "forgot") {
      setNotice(
        "If an account exists for this email, password reset instructions will be sent. Connect a backend email/reset service to enable password recovery.",
      );
      return;
    }

    if (authView === "signup") {
      if (password !== data.get("confirmPassword")) {
        setNotice("Passwords do not match. Please try again.");
        return;
      }
      setNotice(
        "Your registration form is ready. Connect a backend authentication API to create and securely save accounts.",
      );
      return;
    }

    const identity = data.get("email") || data.get("username");
    const user = authenticateMockUser(identity, password, accountType);
    if (!user) {
      setNotice(
        "Sign-in failed. Check your account type, email/username and password, then try again.",
      );
      return;
    }
    const { password: _password, ...safeUser } = user;
    sessionStorage.setItem("franchisex_current_user", JSON.stringify(safeUser));
    setCurrentUser(safeUser);
    window.dispatchEvent(new CustomEvent("franchisex-auth-change"));
    setLoginOpen(false);
    setNotice("");
    navigate("/account");
  };

  return (
    <>
      <div className="top">
        <div className="wrap">
          <div className="top-contact">
            <span className="top-tagline">Franchise · Grow Together</span>
          </div>
          <div className="r top-auth-actions">
            {currentUser ? (
              <div className="top-account-menu-wrap" ref={accountMenuRef}>
                <button
                  type="button"
                  className={`top-account-trigger ${accountMenuOpen ? "is-open" : ""}`}
                  onClick={() => setAccountMenuOpen((open) => !open)}
                  aria-haspopup="menu"
                  aria-expanded={accountMenuOpen}
                  aria-label="Open user account menu"
                >
                  <span className="top-account-avatar">
                    {currentUser.fullName?.trim()?.[0]?.toUpperCase() || (
                      <UserRound size={17} />
                    )}
                  </span>
                  <span className="top-account-name">
                    {currentUser.fullName?.split(" ")[0] || "My account"}
                  </span>
                  <ChevronDown
                    size={15}
                    className={`top-account-chevron ${accountMenuOpen ? "rotated" : ""}`}
                  />
                </button>
                {accountMenuOpen && (
                  <div className="top-account-dropdown" role="menu">
                    <div className="top-account-dropdown-head">
                      <span className="top-account-avatar large">
                        {currentUser.fullName?.trim()?.[0]?.toUpperCase() ||
                          "U"}
                      </span>
                      <span className="top-account-user-meta">
                        <strong>{currentUser.fullName || "Demo User"}</strong>
                        <small>{currentUser.email}</small>
                      </span>
                    </div>
                    <div className="top-account-menu-links">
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
                        {
                          id: "notifications",
                          label: "Notifications",
                          icon: Bell,
                        },
                        { id: "profile", label: "My profile", icon: UserPlus },
                        {
                          id: "referrals",
                          label: "My referrals",
                          icon: Handshake,
                        },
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
                          <item.icon size={16} /> <span>{item.label}</span>
                        </Link>
                      ))}
                    </div>
                    <Link
                      className="top-account-view-all"
                      to="/account"
                      onClick={() => setAccountMenuOpen(false)}
                    >
                      Open user account <ArrowRight size={14} />
                    </Link>
                  </div>
                )}
              </div>
            ) : (
              <>
                <button
                  type="button"
                  className="top-auth-btn top-login-btn"
                  onClick={() => openAuth("login")}
                  aria-haspopup="dialog"
                  aria-expanded={loginOpen && authView === "login"}
                >
                  <UserRound size={15} /> Login
                </button>
                <button
                  type="button"
                  className="top-auth-btn top-register-btn"
                  onClick={() => openAuth("signup")}
                  aria-haspopup="dialog"
                  aria-expanded={loginOpen && authView === "signup"}
                >
                  <UserPlus size={15} /> Register
                </button>
              </>
            )}
            <Link className="btn sm" to="/list-your-brand">
              List Your Franchise
            </Link>
          </div>
        </div>
      </div>

      {loginOpen && (
        <div
          className="member-overlay"
          role="presentation"
          onMouseDown={(event) =>
            event.target === event.currentTarget && setLoginOpen(false)
          }
        >
          <section
            className="member-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="member-title"
          >
            <button
              className="member-close"
              type="button"
              onClick={() => setLoginOpen(false)}
              aria-label="Close account form"
            >
              <X size={21} />
            </button>
            <aside className="auth-showcase" aria-hidden="true">
              <div className="auth-showcase-glow" />
              <div className="auth-orbit auth-orbit-one">
                <span />
              </div>
              <div className="auth-orbit auth-orbit-two">
                <span />
              </div>
              <div className="auth-orbit auth-orbit-three">
                <span />
              </div>
              <div className="auth-3d-core">
                <div className="auth-core-face auth-core-front">
                  <Building2 size={42} />
                </div>
                <div className="auth-core-face auth-core-back">
                  <Store size={38} />
                </div>
              </div>
              <div className="auth-float-card auth-float-card-top">
                <span className="auth-float-icon">
                  <Building2 size={17} />
                </span>
                <span>
                  <strong>Build your brand</strong>
                  <small>Grow with confidence</small>
                </span>
              </div>
              <div className="auth-float-card auth-float-card-bottom">
                <span className="auth-float-icon">
                  <UserPlus size={17} />
                </span>
                <span>
                  <strong>Find opportunities</strong>
                  <small>Your next step starts here</small>
                </span>
              </div>
              <div className="auth-float-card auth-float-card-extra">
                <span className="auth-float-icon">
                  <Handshake size={17} />
                </span>
                <span>
                  <strong>Grow together</strong>
                  <small>Build lasting partnerships</small>
                </span>
              </div>
              <div className="auth-showcase-copy">
                <p>CAREER LAB CONSULTING</p>
                <h3>
                  Where ambition
                  <br />
                  meets opportunity.
                </h3>
                <span>
                  Connect, discover and grow with the right franchise network.
                </span>
              </div>
            </aside>
            <div className="member-form-panel">
              <div className="company-brand-row">
                <img src={companyLogo} alt="Career Lab Consulting logo" />
              </div>
              <h2
                id="member-title"
                className={authView === "forgot" ? "member-title-forgot" : ""}
              >
                {authView === "forgot" && (
                  <KeyRound className="forgot-title-icon" aria-hidden="true" />
                )}
                {authView === "signup"
                  ? "Create your account"
                  : authView === "forgot"
                    ? "Forgot password?"
                    : "Welcome back"}
              </h2>
              <p className="member-subtitle">
                {authView === "signup"
                  ? "Register to get started with Career Lab Consulting."
                  : authView === "forgot"
                    ? "Enter your registered email address and we’ll help you reset your password."
                    : "Sign in to your account to continue."}
              </p>

              {authView !== "forgot" && (
                <div
                  className="member-tabs"
                  role="tablist"
                  aria-label="Account type"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={accountType === "franchisor"}
                    className={accountType === "franchisor" ? "active" : ""}
                    onClick={() => {
                      setAccountType("franchisor");
                      setNotice("");
                    }}
                  >
                    <Building2 size={17} /> Franchisor
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={accountType === "franchisee"}
                    className={accountType === "franchisee" ? "active" : ""}
                    onClick={() => {
                      setAccountType("franchisee");
                      setNotice("");
                    }}
                  >
                    <Store size={17} /> Franchisee
                  </button>
                </div>
              )}

              <form className="member-form" onSubmit={handleSubmit}>
                {authView === "signup" && (
                  <>
                    <label htmlFor="member-fullname">Full Name</label>
                    <input
                      id="member-fullname"
                      name="fullName"
                      type="text"
                      placeholder="Enter your full name"
                      autoComplete="name"
                      required
                    />
                  </>
                )}

                <label htmlFor="member-identity">
                  {authView === "forgot" ||
                  authView === "signup" ||
                  accountType === "franchisee"
                    ? "Email Address"
                    : "Username"}
                </label>
                <input
                  id="member-identity"
                  name={
                    authView === "forgot" ||
                    authView === "signup" ||
                    accountType === "franchisee"
                      ? "email"
                      : "username"
                  }
                  type={
                    authView === "forgot" ||
                    authView === "signup" ||
                    accountType === "franchisee"
                      ? "email"
                      : "text"
                  }
                  placeholder={
                    authView === "forgot" ||
                    authView === "signup" ||
                    accountType === "franchisee"
                      ? "Enter your email address"
                      : "Enter your username"
                  }
                  autoComplete={
                    authView === "forgot" ||
                    authView === "signup" ||
                    accountType === "franchisee"
                      ? "email"
                      : "username"
                  }
                  required
                />

                {authView !== "forgot" && (
                  <>
                    <label htmlFor="member-password">Password</label>
                    <div className="member-password-wrap">
                      <input
                        id="member-password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder={
                          authView === "signup"
                            ? "Create a password"
                            : "Enter your password"
                        }
                        autoComplete={
                          authView === "signup"
                            ? "new-password"
                            : "current-password"
                        }
                        minLength={6}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((value) => !value)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>

                    {authView === "signup" && (
                      <>
                        <label htmlFor="member-confirm-password">
                          Confirm Password
                        </label>
                        <div className="member-password-wrap">
                          <input
                            id="member-confirm-password"
                            name="confirmPassword"
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Confirm your password"
                            autoComplete="new-password"
                            minLength={6}
                            required
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setShowConfirmPassword((value) => !value)
                            }
                            aria-label={
                              showConfirmPassword
                                ? "Hide confirm password"
                                : "Show confirm password"
                            }
                          >
                            {showConfirmPassword ? (
                              <EyeOff size={18} />
                            ) : (
                              <Eye size={18} />
                            )}
                          </button>
                        </div>
                      </>
                    )}
                  </>
                )}

                <button
                  className={`member-signin ${accountType}`}
                  type="submit"
                >
                  {authView === "signup"
                    ? "Create Account"
                    : authView === "forgot"
                      ? "Send Reset Instructions"
                      : "Sign In"}{" "}
                  <ArrowRight size={17} />
                </button>
                {authView === "login" && (
                  <button
                    type="button"
                    className="member-forgot"
                    onClick={() => changeView("forgot")}
                  >
                    Forgot password?
                  </button>
                )}
                {notice && (
                  <p className="member-notice" role="status">
                    {notice}
                  </p>
                )}
              </form>

              <p className="member-register">
                {authView === "login" ? (
                  <>
                    New here?{" "}
                    <button type="button" onClick={() => changeView("signup")}>
                      Create your account
                    </button>
                  </>
                ) : authView === "signup" ? (
                  <>
                    Already have an account?{" "}
                    <button type="button" onClick={() => changeView("login")}>
                      Sign in
                    </button>
                  </>
                ) : (
                  <>
                    Remembered your password?{" "}
                    <button type="button" onClick={() => changeView("login")}>
                      Back to sign in
                    </button>
                  </>
                )}
              </p>
              {authView !== "forgot" && (
                <p className="member-help">
                  {accountType === "franchisor" ? "Franchisor" : "Franchisee"}{" "}
                  account access. Contact admin if you need help.
                </p>
              )}

              <div className="member-footer">
                © 2026 Career Lab Consulting ·{" "}
                <a href="/" onClick={() => setLoginOpen(false)}>
                  Visit site
                </a>
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
