import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Crown,
  Layers,
  Package,
  Zap,
} from "lucide-react";
import { PRODUCT_MENU, PRODUCTS_URL, PRODUCTS_MORE_URL } from "../../features/products/productConfig";

const CATEGORY_ICONS = { core: Zap, single: Package, combo: Layers, master: Crown };

/**
 * Header "Products" item: a button with a dropdown arrow that opens a
 * category list + product cards panel (hover or click on desktop, tap on mobile).
 */
export default function ProductsMenu({ onNavigate }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(PRODUCT_MENU[0].id);
  const rootRef = useRef(null);
  const closeTimer = useRef(null);
  const location = useLocation();

  const category = PRODUCT_MENU.find((c) => c.id === active) || PRODUCT_MENU[0];

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) =>
      rootRef.current && !rootRef.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const canHover = () =>
    window.matchMedia("(hover: hover) and (min-width: 901px)").matches;
  const hoverOpen = () => {
    window.clearTimeout(closeTimer.current);
    if (canHover()) setOpen(true);
  };
  const hoverClose = () => {
    if (!canHover()) return;
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 140);
  };
  const close = () => {
    setOpen(false);
    onNavigate?.();
  };

  return (
    <div
      className={`products-menu${open ? " is-open" : ""}`}
      ref={rootRef}
      onMouseEnter={hoverOpen}
      onMouseLeave={hoverClose}
    >
      <button
        type="button"
        className="products-menu-trigger"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((v) => (canHover() ? true : !v))}
      >
        Products
        <ChevronDown size={15} className="products-menu-caret" />
      </button>

      {open && (
        <div className="products-menu-panel">
          <ul className="products-menu-cats" role="tablist">
            {PRODUCT_MENU.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id] || Package;
              const on = cat.id === active;
              return (
                <li key={cat.id}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={on}
                    className={on ? "on" : ""}
                    onMouseEnter={() => setActive(cat.id)}
                    onFocus={() => setActive(cat.id)}
                    onClick={() => setActive(cat.id)}
                  >
                    <Icon size={16} />
                    <span>{cat.label}</span>
                    {on && <ChevronRight size={16} className="cat-arrow" />}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="products-menu-body" role="tabpanel">
            <span className="products-menu-tag">{category.tag}</span>
            <h3>{category.label}</h3>
            <div className="products-menu-cards" key={category.id}>
              {category.items.map((item) => (
                <a
                  key={item.name}
                  className="products-menu-card"
                  href={item.href || PRODUCTS_URL}
                  onClick={close}
                >
                  <strong>{item.name}</strong>
                  <small>{item.text}</small>
                  <ArrowRight size={15} className="card-arrow" />
                </a>
              ))}
            </div>
            <a
              className="products-menu-more"
              href={PRODUCTS_MORE_URL}
              onClick={close}
            >
              Explore more <ArrowRight size={14} />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
