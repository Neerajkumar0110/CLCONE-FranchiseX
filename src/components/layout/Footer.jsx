import { Link } from "react-router-dom";
import Logo from "../common/Logo";
import { SITE } from "../../config/site";
export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fg">
          <div>
            <Logo className="clc-logo-footer" />
            <p>
              Connecting learners, entrepreneurs and top franchise brands across
              India.
            </p>
          </div>
          <div>
            <h4>Browse</h4>
            <Link to="/franchise">All Franchises</Link>
            <Link to="/franchise">Top Brands</Link>
            <Link to="/services">Industries</Link>
            <Link to="/list-your-business">List Your Business</Link>
          </div>
          <div>
            <h4>Company</h4>
            <Link to="/about">About Us</Link>
            <Link to="/services">Services</Link>
            <Link to="/contact">Contact</Link>
            <a href="https://www.careerlabconsulting.com/privacy-policy">
              Privacy Policy
            </a>
            <a href="https://www.careerlabconsulting.com/terms-of-service">
              Terms of Service
            </a>
          </div>
          <div>
            <h4>Contact</h4>
            <a href={SITE.phoneHref}>{SITE.phone}</a>
            <a href="https://www.careerlabconsulting.com/">{SITE.email}</a>
          </div>
        </div>
        <div className="copy">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
