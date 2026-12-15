// Internship technologies and plans for the "Refer a candidate" form.
// The program dropdown is built from the chosen technology: "<technology> - <plan>".
export const INTERN_TECHNOLOGIES = [
  "InternX-AI",
  "InternX - Data Engineer",
  "InternX - AI Quality & Safety Engineer",
  "InternX - Cloud & AI Engineer",
  "InternX - Cyber Security Expert",
  "InternX - Blockchain Developer",
  "InternX - AI Product Manager",
  "InternX - Marketing Specialist",
  "InternX - FinTech AI Specialist",
  "InternX - HealthTech AI Specialist",
  "InternX - Robotics Engineer",
  "InternX - AI & IOT Engineer",
  "InternX - Drone & Automation Engineer",
  "InternX - Humanoid Robotics Engineer",
  "InternX - Smart Mobility Engineer",
  "InternX - XR & AI Developer",
];

export const INTERN_PLANS = [
  { label: "Elite plan (12 month)", months: 12 },
  { label: "Foundation plan (6 month)", months: 6 },
];

/** Program choices for one technology, e.g. "InternX-AI - Elite plan (12 month)". */
export function programsFor(technology) {
  return INTERN_PLANS.map((p) => ({ name: `${technology} - ${p.label}`, months: p.months }));
}
