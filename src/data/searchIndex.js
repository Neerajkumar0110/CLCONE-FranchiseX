// Site-wide search index used by the hero search and the header search.
// Every entry is a real destination on the site (internal route) or on
// careerlabconsulting.com (external link). Search never checks login state.
import { SERVICES } from "./services";
import { FRANCHISES } from "./franchises";

const PRODUCT_URL = "https://www.careerlabconsulting.com/product";

const PAGES = [
  {
    title: "Home",
    type: "Page",
    to: "/",
    keywords: ["home", "main", "start", "franchisex"],
  },
  {
    title: "Services",
    type: "Page",
    to: "/services",
    keywords: ["services", "solutions", "career", "business", "consulting"],
  },
  {
    title: "Franchise Opportunities",
    type: "Page",
    to: "/franchise",
    keywords: [
      "franchise",
      "franchises",
      "opportunity",
      "opportunities",
      "verticals",
      "brands",
    ],
  },
  {
    title: "Become a Franchisee",
    type: "Form",
    to: "/become-a-franchisee",
    keywords: [
      "become a franchisee",
      "become franchise",
      "franchisee",
      "investor",
      "invest",
      "apply",
      "application",
      "single",
      "individual",
    ],
  },
  {
    title: "List Your Business",
    type: "Form",
    to: "/list-your-brand",
    keywords: [
      "list your business",
      "list your brand",
      "list business",
      "list brand",
      "franchisor",
      "register brand",
      "entity",
      "company",
      "proprietor",
      "private limited",
      "public limited",
    ],
  },
  {
    title: "Contact Us",
    type: "Page",
    to: "/contact",
    keywords: [
      "contact",
      "support",
      "help",
      "call",
      "email",
      "phone",
      "consultation",
      "enquiry",
      "inquiry",
    ],
  },
];

const PRODUCTS = [
  ["MANEE", "Omnichannel AI communication"],
  ["CRM-X", "AI growth engine"],
  ["LMS-X", "Learning AI"],
  ["EduX", "Institution OS"],
  ["TwinX", "Executive digital twin"],
  ["HR-X", "Recruitment intelligence"],
].map(([title, description]) => ({
  title,
  description,
  type: "Product",
  href: PRODUCT_URL,
  keywords: ["product", "products", "ai product", "saas"],
}));

const EXTRA_LINKS = [
  {
    title: "AI Solutions",
    description: "Custom AI workforces and autonomous agents",
    type: "Solution",
    href: PRODUCT_URL,
    keywords: [
      "ai",
      "artificial intelligence",
      "agents",
      "automation",
      "agentic",
    ],
  },
  {
    title: "Talent Network",
    description: "Vetted digital talent and freelancers",
    type: "Platform",
    href: "https://www.careerlabconsulting.com/freelancer-platform",
    keywords: ["talent", "freelancer", "hire talent", "network"],
  },
  {
    title: "Launch Your Project",
    description: "Individual projects from idea to product",
    type: "Platform",
    href: "https://www.careerlabconsulting.com/individual-projects",
    keywords: ["project", "projects", "build", "launch"],
  },
];

const SERVICE_ENTRIES = SERVICES.map((service) => ({
  title: service.title,
  description: service.text,
  type: "Service",
  href: service.href,
  keywords: ["service"],
}));

const FRANCHISE_ENTRIES = FRANCHISES.map((item) => ({
  title: item.name,
  description: item.description,
  type: item.category,
  href: item.url,
  keywords: [item.category],
}));

export const SEARCH_INDEX = [
  ...PAGES,
  ...SERVICE_ENTRIES,
  ...FRANCHISE_ENTRIES,
  ...PRODUCTS,
  ...EXTRA_LINKS,
].map((entry, index) => ({ id: `search-${index}`, ...entry }));

const normalize = (value = "") =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9₹]+/g, " ")
    .trim();

// Short queries (e.g. "ai", "hr") only match at the start of a word,
// so "ai" doesn't match "training". Longer queries can match anywhere.
const has = (text, q) =>
  q.length > 3
    ? text.includes(q)
    : text.split(" ").some((word) => word.startsWith(q)) ||
      text.includes(` ${q}`);

function scoreEntry(entry, q, tokens) {
  const title = normalize(entry.title);
  const keywords = (entry.keywords || []).map(normalize);
  const description = normalize(entry.description);
  const haystack = `${title} ${keywords.join(" ")} ${description}`;

  let score = 0;
  if (title === q) score = 100;
  else if (title.startsWith(q)) score = 80;
  else if (keywords.includes(q)) score = 75;
  else if (has(title, q)) score = 65;
  else if (keywords.some((k) => k.startsWith(q))) score = 55;
  else if (keywords.some((k) => has(k, q))) score = 45;
  else if (tokens.every((t) => has(haystack, t))) score = 30;
  else if (has(description, q)) score = 20;

  // Prefer internal pages slightly when scores tie.
  if (score && entry.to) score += 2;
  return score;
}

export function searchSite(query, limit = 6) {
  const q = normalize(query);
  if (!q) return [];
  const tokens = q.split(" ").filter(Boolean);
  return SEARCH_INDEX.map((entry) => ({
    entry,
    score: scoreEntry(entry, q, tokens),
  }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.entry);
}
