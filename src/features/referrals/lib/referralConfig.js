export const REFERRAL_STORAGE_KEY = 'franchisex_referrals_v1';
export const REFERRAL_PORTALS = [
  { value: 'internship', label: 'Internships', audience: 'Student', url: 'https://www.careerlabconsulting.com/internship' },
  { value: 'freelance', label: 'Freelance Portal', audience: 'Freelancer', url: 'https://www.careerlabconsulting.com/freelancex' },
  { value: 'jobs', label: 'Hiring & Job Portal', audience: 'Job Seeker', url: 'https://www.careerlabconsulting.com/hirex' },
  { value: 'products', label: 'SaaS Products', audience: 'Business Owner', url: 'https://www.careerlabconsulting.com/product' },
  { value: 'franchise', label: 'Franchisee & Reseller Portal', audience: 'Entrepreneur', url: 'https://www.careerlabconsulting.com/FranchiseX' },
  { value: 'ai-development', label: 'Custom AI Development', audience: 'Business Owner', url: 'https://www.careerlabconsulting.com/' },
];

export function readReferrals() {
  try {
    const value = JSON.parse(localStorage.getItem(REFERRAL_STORAGE_KEY) || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function writeReferrals(referrals) {
  localStorage.setItem(REFERRAL_STORAGE_KEY, JSON.stringify(referrals));
}

export function makeReferralCode() {
  return `CL${Math.random().toString(36).slice(2, 6).toUpperCase()}${Date.now().toString(36).slice(-4).toUpperCase()}`;
}

export function getPortal(value) {
  return REFERRAL_PORTALS.find((portal) => portal.value === value) || REFERRAL_PORTALS[0];
}
