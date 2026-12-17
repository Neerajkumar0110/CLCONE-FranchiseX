import mark from "../../assets/cnclogo-favicon.png";
import { SITE } from "../../config/site";

/**
 * Crisp brand logo: the 512px colour mark + live text, so it stays sharp on
 * every screen (the old logo.png was only 252x70 and blurred on HD / retina).
 * Size follows the parent's font-size (1em = mark height).
 */
export default function Logo({ className = "" }) {
  return (
    <span className={`clc-logo ${className}`} role="img" aria-label={SITE.name}>
      <img src={mark} alt="" aria-hidden="true" draggable="false" />
      <span className="clc-logo-text" aria-hidden="true">
        <span>Career Lab</span>
        <span>Consulting</span>
      </span>
    </span>
  );
}
