import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../../store/hooks";
import { useLogoutAllMutation } from "../../../store/api/franchisexApi";
import { useDispatch } from "react-redux";
import { loggedOut } from "../../../store/slices/authSlice";
import { initialsOf, useAvatar } from "../avatar";

// The round avatar in each screen's top bar: the signed-in user + account menu.
export default function UserMenu() {
  const { user, logout } = useAuth();
  const [logoutAll] = useLogoutAllMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const box = useRef(null);
  const name = user?.fullName || user?.email || "";
  const avatar = useAvatar(user);

  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => box.current && !box.current.contains(e.target) && setOpen(false);
    const esc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  // after sign-out the account pages are gone: replace history so Back does not show them
  const signOut = async (everywhere) => {
    setBusy(true);
    if (everywhere) {
      try {
        await logoutAll().unwrap();
      } catch {
        // signed out locally anyway
      }
      dispatch(loggedOut({ notice: "You have signed out on every device." }));
    } else await logout();
    navigate("/", { replace: true, state: { openLogin: true } });
  };

  return (
    <div className="cr-um" ref={box}>
      <button type="button" className="cr-umb" aria-haspopup="menu" aria-expanded={open} aria-label="Account menu" onClick={() => setOpen((v) => !v)}>
        <span className="cr-av" style={{ overflow: "hidden" }}>{avatar.src ? <img src={avatar.src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : initialsOf(user)}</span>
      </button>
      {open && (
        <div className="cr-ump" role="menu">
          <div className="cr-umh">
            <b>{name || "Member"}</b>
            {user?.email && <span>{user.email}</span>}
          </div>
          <Link role="menuitem" to="/account/profile" onClick={() => setOpen(false)}>
            My profile
          </Link>
          <Link role="menuitem" to="/" onClick={() => setOpen(false)}>
            Back to website
          </Link>
          <button type="button" role="menuitem" className="cr-out" disabled={busy} onClick={() => signOut(false)}>
            Sign out
          </button>
          <button type="button" role="menuitem" className="cr-out" disabled={busy} onClick={() => signOut(true)}>
            Sign out on all devices
          </button>
        </div>
      )}
    </div>
  );
}
