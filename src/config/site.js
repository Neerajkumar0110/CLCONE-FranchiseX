import { PRODUCTS_URL } from "../features/products/productConfig";

export const SITE = {
  name: "Career Lab Consulting",
  phone: "+91 87002 36923",
  phoneHref: "tel:+9187002 36923",
  email: "info@careerlabconsulting.com",
};

// All internal navigation uses React Router paths (no in-page anchor scrolling).
export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Products", href: PRODUCTS_URL, external: true, menu: "products" },
  { label: "Services", to: "/services" },
  { label: "Partner With Us", to: "/franchise" },
  { label: "Contact", to: "/contact" },
];
