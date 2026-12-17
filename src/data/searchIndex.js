// Site-wide search index used by the hero search and the header search.
// Every entry is a real destination on the site (internal route) or on
// careerlabconsulting.com (external link). Search never checks login state.
import { SERVICES } from "./services";
import { FRANCHISES } from "./franchises";
import {
  PRODUCT_MENU,
  PRODUCTS_URL as PRODUCT_URL,
} from "../features/products/productConfig";

const PAGES = [
  {
    title: "About Us",
    type: "Page",
    to: "/about",
    keywords: ["about", "about us", "company", "mission", "vision", "values", "partner", "partner with us", "who we are", "offices"],
  },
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
    to: "/list-your-business",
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
    to: "/list-your-business",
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

// Other names people type for a product. Each product opens its OWN page.
const PRODUCT_ALIASES = {
  Manee: ["many", "mani", "maney", "omnichannel", "chatbot"],
  "CRM-X": ["crm", "crmx", "crm x", "growth", "marketing"],
  TwinX: ["twin x", "twinx", "twin", "executive assistant", "digital twin"],
  FinX: ["fin x", "erp", "erpx", "ledger", "finance", "accounting"],
  "HR-X": ["hrx", "hr x", "hirex", "hire x", "hirx", "hr", "recruitment", "hiring"],
  SuppX: ["supp x", "supx", "support x", "helpdesk", "customer support"],
  LegalX: ["legal x", "legal", "legalos", "legal os", "law"],
  "LMS-X": ["lms", "lmsx", "lms x", "learning", "elearning", "vr", "ar"],
  "CLC One": ["clc", "clcone", "clc one", "all in one"],
};

const PRODUCTS = PRODUCT_MENU.flatMap((category) =>
  category.items.map((item) => ({
    title: item.name,
    description: item.text,
    type: "Product",
    href: item.href || PRODUCT_URL,
    aliases: PRODUCT_ALIASES[item.name] || [],
    keywords: ["product", "products", "ai product", "saas"],
  })),
);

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

// "hr-x", "hr x" and "hrx" all become "hrx".
const compact = (value = "") => normalize(value).replace(/ /g, "");

// Edit distance, used to forgive one or two typos in product names.
function distance(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 3;
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const cur = row[j];
      row[j] =
        a[i - 1] === b[j - 1]
          ? prev
          : 1 + Math.min(prev, row[j], row[j - 1]);
      prev = cur;
    }
  }
  return row[b.length];
}

function scoreEntry(entry, q, tokens) {
  const title = normalize(entry.title);
  const keywords = (entry.keywords || []).map(normalize);
  const aliases = (entry.aliases || []).map(normalize);
  const description = normalize(entry.description);
  const haystack = `${title} ${keywords.join(" ")} ${aliases.join(" ")} ${description}`;
  const qc = q.replace(/ /g, "");

  let score = 0;
  if (entry.type === "Product") {
    // A product name (or alias) typed in full opens that product, ahead of
    // franchise cards whose text merely mentions it.
    const names = [compact(entry.title), ...aliases.map(compact)];
    if (names.includes(qc)) score = 120;
    else if (qc.length >= 2 && names.some((n) => n.startsWith(qc))) score = 90;
    else if (
      qc.length >= 4 &&
      names.some((n) => n.length >= 4 && distance(n, qc) <= (qc.length > 5 ? 2 : 1))
    )
      score = 70;
  }
  if (!score) {
    if (title === q) score = 100;
    else if (title.startsWith(q)) score = 80;
    else if (keywords.includes(q)) score = 75;
    else if (has(title, q)) score = 65;
    else if (keywords.some((k) => k.startsWith(q))) score = 55;
    else if (aliases.some((k) => k.startsWith(q))) score = 55;
    else if (keywords.some((k) => has(k, q))) score = 45;
    else if (tokens.every((t) => has(haystack, t))) score = 30;
    else if (has(description, q)) score = 20;
  }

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
