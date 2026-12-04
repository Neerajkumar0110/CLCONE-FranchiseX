import { useEffect } from "react";
import { ArrowRight, X } from "lucide-react";
import { Link } from "react-router-dom";
export default function DetailModal({
  item,
  onClose,
  actionLabel = "Enquire Now",
  actionTo = "/become-a-franchisee",
}) {
  useEffect(() => {
    if (!item) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div className="detail-overlay" onMouseDown={onClose}>
      <section
        className="detail-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          className="detail-close"
          type="button"
          onClick={onClose}
          aria-label="Close details"
        >
          <X size={21} />
        </button>
        <div className="detail-icon">{item.icon}</div>
        {item.category && (
          <span className="detail-category">{item.category}</span>
        )}
        <h2 id="detail-title">{item.title}</h2>
        <p>{item.description}</p>
        {item.investment && (
          <div className="detail-investment">
            <span>Investment information</span>
            <strong>{item.investment}</strong>
          </div>
        )}
        <div className="detail-actions">
          <Link className="btn" to={actionTo} onClick={onClose}>
            {actionLabel} <ArrowRight size={17} />
          </Link>
          <button className="btn ghost" type="button" onClick={onClose}>
            Close
          </button>
        </div>
      </section>
    </div>
  );
}
