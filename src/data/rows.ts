import type { RowDefinition } from "@/types";

/**
 * Home-screen rows. Persona `rowOrder` reorders these; it never adds or
 * removes content, so every persona can reach every fact.
 */
export const rows: RowDefinition[] = [
  {
    id: "top-picks",
    title: "Top Picks for You",
    kind: "caseStudies",
    items: [
      "direct-booking-revenue-growth",
      "paid-lead-generation-efficiency",
      "occupancy-optimisation",
      "ai-reporting-automation",
      "ramadan-campaign",
    ],
  },
  {
    id: "commercial-growth",
    title: "Commercial Growth Highlights",
    kind: "achievements",
    items: [
      "direct-booking-revenue",
      "occupancy",
      "ota-share",
      "cost-per-lead",
      "qualified-leads",
      "reporting-time",
    ],
    href: "/achievements",
  },
  {
    id: "professional-experience",
    title: "Professional Experience",
    kind: "experience",
    href: "/experience",
  },
  {
    id: "ota-revenue",
    title: "OTA Distribution & Revenue",
    kind: "caseStudies",
    items: [
      "occupancy-optimisation",
      "direct-booking-revenue-growth",
      "ota-corporate-distribution",
    ],
    href: "/ota-distribution",
  },
  {
    id: "performance-marketing",
    title: "Performance Marketing",
    kind: "caseStudies",
    items: ["paid-lead-generation-efficiency", "ramadan-campaign", "influencer-ugc-programme"],
    href: "/performance-marketing",
  },
  {
    id: "crm-ai",
    title: "CRM & AI Automation",
    kind: "caseStudies",
    items: ["ai-reporting-automation", "paid-lead-generation-efficiency"],
    href: "/crm-ai-automation",
  },
  {
    id: "leadership-operations",
    title: "Leadership & Operations",
    kind: "achievements",
    items: ["companies", "team", "campaigns", "holiday-homes"],
    href: "/achievements",
  },
  {
    id: "case-studies",
    title: "Campaign Case Studies",
    kind: "caseStudies",
    href: "/projects",
  },
  {
    id: "creative-social",
    title: "Creative & Social Media Work",
    kind: "creative",
    href: "/creative-work",
  },
  {
    id: "websites-digital",
    title: "Websites & Digital Projects",
    kind: "caseStudies",
    items: ["durrani-social-media", "multi-brand-operations"],
    href: "/projects",
  },
  { id: "tools", title: "Tools I Work With", kind: "tools", href: "/skills" },
  {
    id: "certifications",
    title: "Certifications",
    kind: "certifications",
    href: "/certifications",
  },
  {
    id: "education-languages",
    title: "Education & Languages",
    kind: "education",
    href: "/education",
  },
  { id: "skills", title: "Skills & Competencies", kind: "skills", href: "/skills" },
  {
    id: "continue-exploring",
    title: "Continue Exploring",
    kind: "links",
  },
  { id: "contact", title: "Contact Anika", kind: "links" },
];

export const rowsById = rows.reduce<Record<string, RowDefinition>>((acc, r) => {
  acc[r.id] = r;
  return acc;
}, {});

/** Top navigation, mirroring the reference repo's nav model. */
export const navigationItems = [
  { label: "Home", to: "/profile" },
  { label: "Experience", to: "/experience" },
  { label: "Achievements", to: "/achievements" },
  { label: "OTA & Revenue", to: "/ota-distribution" },
  { label: "Performance", to: "/performance-marketing" },
  { label: "CRM & AI", to: "/crm-ai-automation" },
  { label: "Projects", to: "/projects" },
  { label: "Creative", to: "/creative-work" },
  { label: "Skills", to: "/skills" },
  { label: "Certifications", to: "/certifications" },
  { label: "Education", to: "/education" },
  { label: "Ask Anika", to: "/ask-anika" },
  { label: "Contact", to: "/contact" },
];
