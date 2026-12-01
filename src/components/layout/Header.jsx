import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X, Search, Store } from "lucide-react";
import logo from "../../assets/logo.png";
import { NAV_LINKS, SITE } from "../../config/site";
export default function Header({ query, onQueryChange }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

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

          <Link className="btn header-franchise" to="/become-a-franchisee">
            <Store size={16} />
            Become a Franchise
          </Link>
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
