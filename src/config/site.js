import { PRODUCTS_URL } from '../features/products/productConfig';

export const SITE = {
  name: 'Career Lab Consulting',
  phone: '+91 88765 43210',
  phoneHref: 'tel:+918876543210',
  email: 'info@careerlabconsulting.com',
};

// All internal navigation uses React Router paths (no in-page anchor scrolling).
export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Products', href: PRODUCTS_URL, external: true },
  { label: 'Services', to: '/services' },
  { label: 'Franchise', to: '/franchise' },
  { label: 'Contact', to: '/contact' },
];
