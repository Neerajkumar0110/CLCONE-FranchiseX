import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, CornerDownLeft, ExternalLink, Search } from "lucide-react";
import { searchSite } from "../../data/searchIndex";

/**
 * Shared search used by the hero (variant="hero") and the header
 * (variant="header"). It keeps each variant's original markup/classes so the
 * existing styles still apply, and adds:
 *  - live suggestions with keyboard support (↑ ↓ Enter Esc)
 *  - direct redirect to the matched page, no login check, no page reload
 *  - autocomplete off + autofill colour fix (see .site-search in tailwind.css)
 */
export default function SiteSearch({
  variant = "hero",
  value,
  onValueChange,
  placeholder,
  ariaLabel,
  onNavigate,
}) {
  const navigate = useNavigate();
  const listId = useId();
  const wrapRef = useRef(null);
  const inputRef = useRef(null);
  const [innerValue, setInnerValue] = useState("");
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(-1);

  const query = value ?? innerValue;
  const setQuery = (next) => {
    if (onValueChange) onValueChange(next);
    if (value === undefined) setInnerValue(next);
  };

  const suggestions = useMemo(() => searchSite(query), [query]);
  const hasQuery = query.trim().length > 0;

  useEffect(() => setHighlight(-1), [query]);

  useEffect(() => {
    if (!open) return undefined;
    const closeOutside = (event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target))
        setOpen(false);
    };
    document.addEventListener("mousedown", closeOutside);
    return () => document.removeEventListener("mousedown", closeOutside);
  }, [open]);

  const goTo = (entry) => {
    if (!entry) return;
    setOpen(false);
    inputRef.current?.blur();
    onNavigate?.();
    if (entry.to) {
      // Client-side navigation: no reload, so the login popup is not re-triggered.
      navigate(entry.to);
      setQuery("");
    } else if (entry.href) {
      window.location.assign(entry.href);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!hasQuery) {
      inputRef.current?.focus();
      return;
    }
    const target = highlight >= 0 ? suggestions[highlight] : suggestions[0];
    if (target) goTo(target);
    else setOpen(true); // shows the "no results" panel
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowDown" && suggestions.length) {
      event.preventDefault();
      setOpen(true);
      setHighlight((i) => (i + 1) % suggestions.length);
    } else if (event.key === "ArrowUp" && suggestions.length) {
      event.preventDefault();
      setOpen(true);
      setHighlight((i) => (i <= 0 ? suggestions.length - 1 : i - 1));
    } else if (event.key === "Escape") {
      setOpen(false);
      setHighlight(-1);
    }
  };

  const isHero = variant === "hero";
  const showPanel = open && hasQuery;

  return (
    <form
      ref={wrapRef}
      className={`${isHero ? "hero-franchise-search" : "header-search"} site-search site-search-${variant}`}
      onSubmit={handleSubmit}
      role="search"
      autoComplete="off"
    >
      <Search size={isHero ? 23 : 17} className="search-icon" />
      <input
        ref={inputRef}
        type="text"
        name={isHero ? "site-search-hero" : "site-search-header"}
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        aria-label={ariaLabel}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        role="combobox"
        aria-expanded={showPanel}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={
          highlight >= 0 ? `${listId}-${highlight}` : undefined
        }
      />
      <button
        type="submit"
        className={isHero ? undefined : "header-search-btn"}
        aria-label="Search"
      >
        {isHero ? (
          <>
            Search <ArrowRight size={18} />
          </>
        ) : (
          <>
            <Search size={16} />
            <span>Search</span>
          </>
        )}
      </button>

      {showPanel && (
        <div className="site-search-panel" id={listId} role="listbox">
          {suggestions.length ? (
            <>
              {suggestions.map((entry, index) => (
                <button
                  type="button"
                  key={entry.id}
                  id={`${listId}-${index}`}
                  role="option"
                  aria-selected={highlight === index}
                  className={`site-search-option${highlight === index ? " is-active" : ""}`}
                  onMouseEnter={() => setHighlight(index)}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => goTo(entry)}
                >
                  <span className="site-search-option-copy">
                    <strong>{entry.title}</strong>
                    {entry.description && <small>{entry.description}</small>}
                  </span>
                  <span className="site-search-option-tag">
                    {entry.type}
                    {entry.href && <ExternalLink size={12} />}
                  </span>
                </button>
              ))}
              <p className="site-search-hint">
                <CornerDownLeft size={12} /> Enter opens the top result
              </p>
            </>
          ) : (
            <p className="site-search-empty">
              No results for “{query.trim()}”. Try “franchise”, “services” or
              “contact”.
            </p>
          )}
        </div>
      )}
    </form>
  );
}
