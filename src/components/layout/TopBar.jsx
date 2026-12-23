import { useEffect, useRef, useState } from "react";
import { useAuth } from "../../store/hooks";
import { SITE } from "../../config/site";
import { roleOf, ROLE_LABEL } from "../../features/franchise-crm/roles";
import { errorText, useStateFranchisorsQuery } from "../../store/api/franchisexApi";
import { IndiaMap, StateMatchCard } from "../auth/StateMap";
import { PinStatus, usePincodeLookup } from "../../hooks/usePincodeLookup";
import OtpInput from "../auth/OtpInput";
import Logo from "../common/Logo";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  UserRound,
  X,
  Building2,
  Store,
  ArrowRight,
  UserPlus,
  Handshake,
  ChevronDown,
  ClipboardList,
  BarChart3,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { noticeCleared } from "../../store/slices/authSlice";
import { REGISTER_FRANCHISE_TYPES } from "../../data/formOptions";
import MultiSelectDropdown from "../forms/MultiSelectDropdown";
import { franchiseTypesOf, rememberFranchiseTypes } from "../../features/franchise-crm/franchiseTypes";
const OTP_LENGTH = 6;
const RESEND_SECONDS = 15;

export default function TopBar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [loginOpen, setLoginOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const accountMenuRef = useRef(null);
  const [authView, setAuthView] = useState("login"); // "login" | "signup"
  const [step, setStep] = useState("details"); // "details" -> "otp"
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(0); // resend countdown (seconds)
  const [pending, setPending] = useState(null); // what we send again on "Resend OTP"
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);
  // Sign-up: PIN code fills Location ("City, State"); the user can still edit it.
  const [pincode, setPincode] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [country, setCountry] = useState("India");
  const [franchiseTypes, setFranchiseTypes] = useState([]); // multi-select
  const { status: pinStatus, handlePin } = usePincodeLookup();
  const onPincode = (value) =>
    handlePin(value, (r) => {
      setPincode(r.pin);
      if (r.city !== undefined) setCity(r.city);
      if (r.state !== undefined) setStateName(r.state);
      if (r.country !== undefined) setCountry(r.country);
    });
  // Sign-up: once the state is known, check if it already has a franchisor.
  // Yes -> the person joins as a franchisee (map shows that franchisor).
  // No  -> the map asks "Do you want to become the Franchisor?" (user ask 2026-12-18).
  const [stateQ, setStateQ] = useState("");
  const [joinAs, setJoinAs] = useState(null); // "franchisor" | "franchisee" | null
  useEffect(() => {
    const t = setTimeout(() => setStateQ(stateName.trim()), 450);
    return () => clearTimeout(t);
  }, [stateName]);
  useEffect(() => setJoinAs(null), [stateQ]);
  const mapOn = loginOpen && authView === "signup" && stateQ.length >= 3;
  const frQuery = useStateFranchisorsQuery(stateQ, { skip: !mapOn });
  const frList = frQuery.currentData?.franchisors || [];
  const frStatus = !mapOn
    ? null
    : frQuery.isError
      ? "error"
      : !frQuery.currentData
        ? "loading"
        : frList.length
          ? "has"
          : "none";
  const accountType =
    frStatus === "none" && joinAs === "franchisor" ? "franchisor" : "franchisee";
  const mapTitle =
    frStatus === "has"
      ? `${stateQ} already has a franchisor`
      : frStatus === "none"
        ? `Be the first Franchisor in ${stateQ}`
        : frStatus === "error"
          ? stateQ
          : `Finding ${stateQ}…`;

  const {
    user: currentUser,
    authReady,
    requestRegisterOtp,
    requestLoginOtp,
    verifyRegister,
    verifyLogin,
  } = useAuth();
  const dispatch = useDispatch();
  const authNotice = useSelector((s) => s.auth.notice);

  // 15 s resend countdown
  useEffect(() => {
    if (timer <= 0) return undefined;
    const id = setTimeout(() => setTimer((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [timer]);

  const resetOtpState = () => {
    setStep("details");
    setOtp("");
    setTimer(0);
    setPending(null);
  };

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
    resetOtpState();
    setAuthView(view);
    setLoginOpen(true);
  };
  // A visitor sees the normal home page — the login opens from the Login button
  // (user ask 2026-12-12). It opens by itself only to show a message from the
  // auth slice ("Your session has ended…", "You have signed out.").
  useEffect(() => {
    if (!authReady) return;

    if (currentUser) {
      setLoginOpen(false);
      return;
    }

    if (!authNotice) return;
    setNotice(authNotice);
    if (authNotice) dispatch(noticeCleared());
    resetOtpState();
    setAuthView("login");
    setLoginOpen(true);
  }, [authReady, currentUser]);

  useEffect(() => {
    const openLoginModal = () => openAuth("login");
    window.addEventListener("franchisex-open-login", openLoginModal);
    return () =>
      window.removeEventListener("franchisex-open-login", openLoginModal);
  }, []);

  useEffect(() => {
    if (location.state?.openLogin) {
      // keep "You have signed out." when the menu sent us here after sign-out
      setNotice((current) => authNotice || current || "");
      if (authNotice) dispatch(noticeCleared());
      resetOtpState();
      setAuthView("login");
        setLoginOpen(true);
      navigate(`${location.pathname}${location.search}`, {
        replace: true,
        state: null,
      });
      return;
    }
    if (location.state?.openRegister) {
      setNotice("");
      resetOtpState();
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
    resetOtpState();
    setAuthView(view);
  };

  const startTimer = (seconds = RESEND_SECONDS) => setTimer(seconds);

  // Ask the backend to email a code (first send and "Resend OTP" use the same call).
  const sendOtp = async (details) => {
    const result =
      details.flow === "signup"
        ? await requestRegisterOtp(details.payload)
        : await requestLoginOtp(details.payload);
    setPending(details);
    setOtp("");
    setStep("otp");
    startTimer(RESEND_SECONDS);
    return result;
  };

  // Step 1: form -> Send OTP
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;
    const data = new FormData(event.currentTarget);
    const text = (name) => String(data.get(name) || "").trim();

    if (authView === "signup" && franchiseTypes.length === 0) {
      setNotice("Select at least one franchise type.");
      return;
    }
    if (authView === "signup" && frStatus === "loading") {
      setNotice(`Checking franchisors in ${stateQ}… please try again in a moment.`);
      return;
    }
    if (authView === "signup" && frStatus === "none" && !joinAs) {
      setNotice(`Choose whether you want to become the Franchisor for ${stateQ}.`);
      return;
    }

    const details =
      authView === "signup"
        ? {
            flow: "signup",
            email: text("email"),
            payload: {
              fullName: text("fullName"),
              email: text("email"),
              phone: text("phone"),
              pincode,
              location: [text("city"), text("state")].filter(Boolean).join(", "),
              city: text("city"),
              state: text("state"),
              country: text("country"),
              franchiseType: franchiseTypes.join(", "),
              franchiseTypes,
              accountType,
            },
          }
        : {
            flow: "login",
            email: text("identity"),
            payload: { identity: text("identity") },
          };

    setSubmitting(true);
    setNotice("");
    try {
      const result = await sendOtp(details);
      if (
        details.flow === "signup" &&
        details.payload.accountType === "franchisor" &&
        result?.accountType === "franchisee"
      ) {
        setJoinAs("franchisee");
        frQuery.refetch();
        setNotice(
          `${stateQ} now has a franchisor, so you'll register as a Franchisee.`,
        );
      }
    } catch (error) {
      setNotice(errorText(error));
    } finally {
      setSubmitting(false);
    }
  };

  // Step 2: 6 digits -> Verify OTP -> signed in -> /account
  const handleVerify = async (event) => {
    event.preventDefault();
    if (submitting || !pending) return;
    if (otp.length !== OTP_LENGTH) {
      setNotice("Enter the 6-digit code.");
      return;
    }
    setSubmitting(true);
    setNotice("");
    try {
      if (pending.flow === "signup") {
        await verifyRegister({ email: pending.payload.email, otp });
        rememberFranchiseTypes(pending.payload.email, pending.payload.franchiseTypes);
      } else {
        await verifyLogin({ identity: pending.payload.identity, otp });
      }
      setLoginOpen(false);
      resetOtpState();
      // back to the account page the visitor tried to open, else their home
      navigate(location.pathname.startsWith("/account") ? `${location.pathname}${location.search}` : "/account", { replace: true });
    } catch (error) {
      setNotice(errorText(error));
      setOtp("");
    } finally {
      setSubmitting(false);
    }
  };

  const handleResend = async () => {
    if (submitting || timer > 0 || !pending) return;
    setSubmitting(true);
    setNotice("");
    try {
      await sendOtp(pending);
      setNotice("A new code has been sent.");
    } catch (error) {
      // 429 = backend wants us to wait a little longer
      const wait = Number(error?.errors?.retryAfterSeconds);
      if (wait > 0) startTimer(wait);
      setNotice(errorText(error));
    } finally {
      setSubmitting(false);
    }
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
                    <small className="header-account-type is-franchise">
                      {franchiseTypesOf(currentUser).join(", ") ||
                        ROLE_LABEL[roleOf(currentUser)] ||
                        "Member"}
                    </small>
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
                        <strong>
                          {currentUser.fullName || currentUser.email}
                        </strong>
                        <small>
                          {ROLE_LABEL[roleOf(currentUser)] || "Member"} account
                        </small>
                        <small>{currentUser.email}</small>
                      </span>
                    </div>
                    <div className="top-account-menu-links">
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
            {currentUser ? (
              <a
                className="btn sm"
                href={SITE.buildWebsiteUrl}
                target="_blank"
                rel="noreferrer"
              >
                Build Your Website
              </a>
            ) : (
              <Link className="btn sm" to="/list-your-business">
                List Your Business
              </Link>
            )}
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
            <aside
              className={`auth-showcase${mapOn ? " is-map" : ""}`}
              aria-hidden={mapOn ? undefined : "true"}
            >
              {mapOn && (
                <div className="sm-panel">
                  <div className="sm-panel-head">
                    <p>YOUR STATE ON THE MAP</p>
                    <h3>{mapTitle}</h3>
                  </div>
                  <IndiaMap
                    stateName={stateQ}
                    franchisors={frList}
                    loading={frStatus === "loading"}
                  />
                  <StateMatchCard
                    stateName={stateQ}
                    status={frStatus}
                    franchisors={frList}
                    joinAs={joinAs}
                    onChoose={setJoinAs}
                    locked={step === "otp"}
                    popup
                  />
                </div>
              )}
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
                <Logo className="clc-logo-dialog" />
              </div>
              <h2 id="member-title">
                {step === "otp"
                  ? "Verify your email"
                  : authView === "signup"
                    ? "Create your account"
                    : "Welcome back"}
              </h2>
              <p className="member-subtitle">
                {step === "otp"
                  ? "Enter the 6-digit code we sent to your email."
                  : authView === "signup"
                    ? "Register to get started with Career Lab Consulting."
                    : "Sign in with a one-time code sent to your email."}
              </p>

              {step === "details" && (
                <div className="member-welcome" aria-hidden="true">
                  <span className="member-welcome-dot" />
                  <div className="member-welcome-lines">
                    <span>Secure sign-in with a one-time code</span>
                    <span>No passwords to remember</span>
                    <span>Your partner dashboard, one step away</span>
                  </div>
                </div>
              )}

              {step === "details" ? (
                <form className="member-form" onSubmit={handleSubmit}>
                  {authView === "signup" ? (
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

                      <label htmlFor="member-email">Email Address</label>
                      <input
                        id="member-email"
                        name="email"
                        type="email"
                        placeholder="Enter your email address"
                        autoComplete="email"
                        required
                      />

                      <label htmlFor="member-phone">Phone</label>
                      <input
                        id="member-phone"
                        name="phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        autoComplete="tel"
                        pattern="[+\(\)\d\s\-]{7,30}"
                        title="Enter a valid phone number"
                        required
                      />

                      <label htmlFor="member-pincode">PIN Code</label>
                      <input
                        id="member-pincode"
                        name="pincode"
                        type="text"
                        inputMode="numeric"
                        placeholder="6-digit PIN code"
                        autoComplete="postal-code"
                        pattern="[1-9][0-9]{5}"
                        title="Enter a valid 6-digit PIN code"
                        maxLength={6}
                        value={pincode}
                        onChange={(e) => onPincode(e.target.value)}
                        aria-describedby="member-pincode-status"
                        required
                      />
                      <PinStatus status={pinStatus} id="member-pincode-status" />
                      {!pinStatus.text && (
                        <p className="member-pin-status pin-idle">
                          City, state and country fill in from your PIN code.
                        </p>
                      )}

                      <label htmlFor="member-city">City</label>
                      <input
                        id="member-city"
                        name="city"
                        type="text"
                        placeholder="City"
                        autoComplete="address-level2"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        required
                      />

                      <label htmlFor="member-state">State</label>
                      <input
                        id="member-state"
                        name="state"
                        type="text"
                        placeholder="State"
                        autoComplete="address-level1"
                        value={stateName}
                        onChange={(e) => setStateName(e.target.value)}
                        required
                      />
                      {mapOn && (
                        <StateMatchCard
                          className="sm-card-inform"
                          stateName={stateQ}
                          status={frStatus}
                          franchisors={frList}
                          joinAs={joinAs}
                          onChoose={setJoinAs}
                        />
                      )}

                      <label htmlFor="member-country">Country</label>
                      <input
                        id="member-country"
                        name="country"
                        type="text"
                        placeholder="Country"
                        autoComplete="country-name"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        required
                      />

                      <label htmlFor="member-franchise-type">
                        Franchise Type
                      </label>
                      <MultiSelectDropdown
                        id="member-franchise-type"
                        options={REGISTER_FRANCHISE_TYPES}
                        value={franchiseTypes}
                        onChange={setFranchiseTypes}
                        placeholder="Select franchise types"
                      />
                    </>
                  ) : (
                    <>
                      <label htmlFor="member-identity">Email or Username</label>
                      <input
                        id="member-identity"
                        name="identity"
                        type="text"
                        placeholder="Enter your email or username"
                        autoComplete="username"
                        required
                      />
                    </>
                  )}

                  <button
                    className={`member-signin ${accountType}`}
                    type="submit"
                    disabled={submitting}
                  >
                    {submitting ? "Sending..." : "Send OTP"}{" "}
                    <ArrowRight size={17} />
                  </button>
                  {notice && (
                    <p className="member-notice" role="status">
                      {notice}
                    </p>
                  )}
                </form>
              ) : (
                <form className="member-form" onSubmit={handleVerify}>
                  <p className="otp-help">
                    Code sent to <strong>{pending?.email}</strong>{" "}
                    <button
                      type="button"
                      className="otp-change-btn"
                      onClick={() => {
                        setNotice("");
                        resetOtpState();
                      }}
                    >
                      Change
                    </button>
                  </p>

                  <OtpInput
                    value={otp}
                    onChange={setOtp}
                    length={OTP_LENGTH}
                    disabled={submitting}
                  />

                  <button
                    className={`member-signin ${accountType}`}
                    type="submit"
                    disabled={submitting || otp.length !== OTP_LENGTH}
                  >
                    {submitting ? "Verifying..." : "Verify OTP"}{" "}
                    <ArrowRight size={17} />
                  </button>

                  <div className="otp-resend-row">
                    {timer > 0 && (
                      <span aria-live="polite">
                        Resend code in 0:{String(timer).padStart(2, "0")}
                      </span>
                    )}
                    <button
                      type="button"
                      className="otp-resend-btn"
                      onClick={handleResend}
                      disabled={timer > 0 || submitting}
                    >
                      Resend OTP
                    </button>
                  </div>
                  {notice && (
                    <p className="member-notice" role="status">
                      {notice}
                    </p>
                  )}
                </form>
              )}

              {step === "details" && (
                <p className="member-register">
                  {authView === "login" ? (
                    <>
                      New here?{" "}
                      <button
                        type="button"
                        onClick={() => changeView("signup")}
                      >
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
                  ) : null}
                </p>
              )}
              {step === "details" && (
                <p className="member-help">
                  Need help signing in? Contact our support team.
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
