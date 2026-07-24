import type { RowDefinition } from "@/types";

/**
 * Browse page rows, in display order.
 * Mirrors the Netflix home-screen shelf structure.
 */
export const browseRows: RowDefinition[] = [
  {
    id: "featured-achievements",
    title: "Featured Achievements",
    kind: "metrics",
    href: "/highlights",
  },
  {
    id: "career-highlights",
    title: "Career Highlights",
    kind: "seasons",
    href: "/experience",
  },
  {
    id: "commercial-growth",
    title: "Commercial Growth",
    kind: "projects",
    items: ["commercial-growth-strategy", "durrani-group-growth", "ota-optimisation"],
  },
  {
    id: "performance-marketing",
    title: "Performance Marketing",
    kind: "projects",
    items: ["meta-lead-generation", "google-ads-performance", "sharjah-national-hotels"],
  },
  {
    id: "google-ads",
    title: "Google Ads",
    kind: "projects",
    items: ["google-ads-performance", "durrani-group-growth", "commercial-growth-strategy"],
  },
  {
    id: "meta-ads",
    title: "Meta Ads",
    kind: "projects",
    items: ["meta-lead-generation", "sharjah-national-hotels"],
  },
  {
    id: "ota-distribution",
    title: "OTA Distribution",
    kind: "projects",
    items: ["holiday-home-distribution", "ota-optimisation"],
  },
  {
    id: "crm-ai-automation",
    title: "CRM & AI Automation",
    kind: "projects",
    items: ["ai-marketing-automation", "meta-lead-generation"],
  },
  {
    id: "revenue-optimisation",
    title: "Revenue Optimisation",
    kind: "projects",
    items: ["ota-optimisation", "commercial-growth-strategy", "holiday-home-distribution"],
  },
  {
    id: "hospitality-projects",
    title: "Hospitality Projects",
    kind: "projects",
    items: ["sharjah-national-hotels", "holiday-home-distribution", "ota-optimisation"],
  },
  {
    id: "marketing-operations",
    title: "Marketing Operations",
    kind: "projects",
    items: ["ai-marketing-automation", "durrani-group-growth"],
  },
  {
    id: "professional-experience",
    title: "Professional Experience",
    kind: "seasons",
    href: "/experience",
  },
  {
    id: "technical-skills",
    title: "Technical Skills",
    kind: "skills",
    href: "/skills",
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    kind: "tools",
    href: "/tools",
  },
  {
    id: "certifications",
    title: "Recently Released — Certifications",
    kind: "certifications",
    href: "/certifications",
  },
];

/** Top navigation. */
export const navLinks = [
  { label: "Home", href: "/browse" },
  { label: "Highlights", href: "/highlights" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Tools", href: "/tools" },
  { label: "Certifications", href: "/certifications" },
  { label: "Contact", href: "/contact" },
];
