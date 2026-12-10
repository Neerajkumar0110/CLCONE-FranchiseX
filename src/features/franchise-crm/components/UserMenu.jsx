import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../../store/hooks";

// The round avatar in each screen's top bar. In the design it shows sample
// initials; here it shows the signed-in user and opens the account menu.
export default function UserMenu({ initials }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const name = user?.fullName || user?.name || user?.email || "";
  const letters =
    name
      .split(/[\s@.]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join("") || initials;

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

  const pick = () => setOpen(false);
  return (
    <div className="cr-um" ref={box}>
      <button type="button" className="cr-umb" aria-haspopup="menu" aria-expanded={open} aria-label="Account menu" onClick={() => setOpen((v) => !v)}>
        <span className="cr-av">{letters}</span>
      </button>
      {open && (
        <div className="cr-ump" role="menu">
          <div className="cr-umh">
            <b>{name || "Member"}</b>
            {user?.email && <span>{user.email}</span>}
          </div>
          <Link role="menuitem" to="/" onClick={pick}>Back to website</Link>
          <button
            type="button"
            role="menuitem"
            className="cr-out"
            onClick={() => {
              logout();
              navigate("/");
            }}
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}
