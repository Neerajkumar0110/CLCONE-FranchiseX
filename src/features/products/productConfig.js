// Product catalogue is hosted on the official Career Lab Consulting website.
export const PRODUCTS_URL = 'https://www.careerlabconsulting.com/product';

// "Explore more" link at the bottom of the Products dropdown panel.
export const PRODUCTS_MORE_URL = 'https://www.careerlabconsulting.com/product/more';

// Mega-menu content for the header "Products" dropdown.
// Every card opens its own product / suite page on the official website.
export const PRODUCT_MENU = [
  {
    id: 'core',
    label: 'Core Products',
    tag: 'Autonomous AI infrastructure for every department',
    items: [
      { name: 'Manee', text: 'Omni-Channel AI Communication', href: 'https://www.careerlabconsulting.com/product/manee' },
      { name: 'CRM-X', text: 'Autonomous Growth & Marketing', href: 'https://www.careerlabconsulting.com/product/crmx' },
      { name: 'TwinX', text: 'Intelligent Executive Assistant', href: 'https://www.careerlabconsulting.com/product/twinx' },
      { name: 'FinX', text: 'AI Finance & Ledger Command', href: 'https://www.careerlabconsulting.com/product/erpx' },
      { name: 'HR-X', text: 'Autonomous Recruitment AI', href: 'https://www.careerlabconsulting.com/product/hrx' },
      { name: 'SuppX', text: '24/7 Autonomous Support', href: 'https://www.careerlabconsulting.com/product/suppx' },
      { name: 'LegalX', text: 'Autonomous Legal Intelligence', href: 'https://www.careerlabconsulting.com/product/legalos' },
      { name: 'LMS-X', text: '3D AR/VR Immersive Learning', href: 'https://www.careerlabconsulting.com/product/lmsx' },
    ],
  },
  {
    id: 'single',
    label: 'Single Suite Products',
    tag: 'Point solutions for specific business needs',
    items: [
      { name: 'Sales Suite', text: 'AI lead conversion', href: 'https://www.careerlabconsulting.com/products/sales' },
      { name: 'Marketing Suite', text: 'Omnichannel automation', href: 'https://www.careerlabconsulting.com/products/marketing' },
      { name: 'AI Website & Content', text: 'GenAI site builder', href: 'https://www.careerlabconsulting.com/products/content' },
      { name: 'Finance & Commerce', text: 'Automated ledger', href: 'https://www.careerlabconsulting.com/products/finance' },
      { name: 'People Suite', text: 'Next-gen HR & Talent', href: 'https://www.careerlabconsulting.com/products/people' },
      { name: 'Support & Knowledge', text: 'AI Helpdesk & Wiki', href: 'https://www.careerlabconsulting.com/products/support' },
      { name: 'Automation Platform', text: 'Workflow orchestration', href: 'https://www.careerlabconsulting.com/products/automation' },
      { name: 'Intelligence Suite', text: 'Advanced analytics', href: 'https://www.careerlabconsulting.com/products/intelligence' },
    ],
  },
  {
    id: 'combo',
    label: 'Combo Suite Products',
    tag: 'Integrated bundles for faster growth',
    items: [
      { name: 'Business Suite (Flagship)', text: 'Sales + Marketing + Content', href: 'https://www.careerlabconsulting.com/products/business-suite' },
      { name: 'Operations Suite', text: 'People + Finance + Inventory', href: 'https://www.careerlabconsulting.com/products/operations-suite' },
      { name: 'Growth Suite', text: 'Business + Finance + Support', href: 'https://www.careerlabconsulting.com/products/growth-suite' },
      { name: 'Enterprise Suite', text: 'Automation + Support + Governance', href: 'https://www.careerlabconsulting.com/products/execution-suite' },
      { name: 'Education Enterprise', text: 'Education + People + Finance', href: 'https://www.careerlabconsulting.com/products/education-enterprise' },
    ],
  },
  {
    id: 'master',
    label: 'Master Product',
    tag: 'The complete AI ecosystem',
    items: [{ name: 'CLC One', text: 'All-in-One AI SaaS: All suites combined', href: 'https://www.careerlabconsulting.com/products/clc-one' }],
  },
];
