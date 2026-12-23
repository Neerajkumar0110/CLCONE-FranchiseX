import { PRODUCTS_URL } from "../features/products/productConfig";

export const SITE = {
  name: "Career Lab Consulting",
  phone: "+91 87002 36923",
  phoneHref: "tel:+9187002 36923",
  email: "info@careerlabconsulting.com",
  // "Build Your Website" (AI Website & Content) product page on the official site.
  buildWebsiteUrl: "https://www.careerlabconsulting.com/products/content",
};

// Prime Minister's Internship Scheme (PMIS) section on the home page.
// Official branding / partnership claims are OFF until authorisation is confirmed:
//   1. set `partnerConfirmed: true`
//   2. fill `partnerStatement` with the exact wording you are authorised to use
//   3. (optional) set `logo` to the authorised logo path/URL
export const PMIS = {
  portalUrl: "https://pminternship.mca.gov.in/login/",
  userManualUrl: "https://pminternship.mca.gov.in/assets/docs/User_Manual.pdf",
  partnerCompaniesUrl: "https://pminternship.mca.gov.in/assets/docs/Partner_Companies.pdf",
  helpline: "1800-11-6090",
  partnerConfirmed: false,
  partnerStatement: "",
  // What we are authorised to say we do for the scheme (shown only when partnerConfirmed is true).
  partnerContributions: [],
  logo: "",   // authorised PMIS / government logo (path or URL)
  banner: "", // authorised campaign banner image (path or URL); replaces the illustration in the banner
};

// All internal navigation uses React Router paths (no in-page anchor scrolling).
export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Products", href: PRODUCTS_URL, external: true, menu: "products" },
  { label: "Services", to: "/services" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
];
