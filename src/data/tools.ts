import type { ToolGroup } from "@/types";

/**
 * Source: final CV — Technical Skills.
 * Text marks are used instead of third-party logos to avoid trademark issues.
 */
export const toolGroups: ToolGroup[] = [
  {
    id: "performance-marketing",
    title: "Performance Marketing",
    tools: [
      { name: "Google Ads", mark: "GA" },
      { name: "Meta Ads Manager", mark: "MA" },
      { name: "Meta Business Suite", mark: "MB" },
    ],
  },
  {
    id: "analytics",
    title: "Analytics",
    tools: [
      { name: "Google Analytics 4", mark: "G4" },
      { name: "Google Tag Manager", mark: "TM" },
      { name: "Looker Studio", mark: "LS" },
      { name: "Microsoft Clarity", mark: "MC" },
    ],
  },
  {
    id: "ota-distribution",
    title: "OTA & Distribution",
    tools: [
      { name: "Booking.com", mark: "B." },
      { name: "Airbnb", mark: "Ab" },
      { name: "Expedia", mark: "Ex" },
      { name: "Agoda", mark: "Ag" },
      { name: "Trip.com", mark: "Tr" },
      { name: "Hotelbeds", mark: "Hb" },
      { name: "WebBeds", mark: "Wb" },
      { name: "Dnata", mark: "Dn" },
      { name: "Amadeus", mark: "Am" },
    ],
  },
  {
    id: "crm",
    title: "CRM",
    tools: [
      { name: "HubSpot", mark: "Hs" },
      { name: "Zoho CRM", mark: "Zo" },
      { name: "WhatsApp Business", mark: "Wa" },
      { name: "Meta lead forms", mark: "LF" },
    ],
  },
  {
    id: "ai-automation",
    title: "AI & Automation",
    tools: [
      { name: "Claude", mark: "Cl" },
      { name: "ChatGPT", mark: "Gp" },
      { name: "Gemini", mark: "Ge" },
      { name: "GitHub Copilot", mark: "Co" },
      { name: "n8n", mark: "n8" },
    ],
  },
  {
    id: "design-video",
    title: "Design & Video",
    tools: [
      { name: "Canva", mark: "Cv" },
      { name: "Adobe Photoshop", mark: "Ps" },
      { name: "Adobe Illustrator", mark: "Ai" },
      { name: "Adobe Lightroom", mark: "Lr" },
      { name: "Adobe Premiere Pro", mark: "Pr" },
      { name: "CapCut", mark: "Cc" },
      { name: "Figma", mark: "Fg" },
    ],
  },
  {
    id: "pm-pms",
    title: "Project Management & PMS",
    tools: [
      { name: "ClickUp", mark: "Cu" },
      { name: "Monday.com", mark: "Mo" },
      { name: "Oracle OPERA", mark: "Op" },
      { name: "Micros", mark: "Mi" },
      { name: "Guesty", mark: "Gu" },
      { name: "Hostaway", mark: "Ha" },
      { name: "Hostify", mark: "Hf" },
      { name: "PriceLabs", mark: "PL" },
      { name: "SiteMinder", mark: "SM" },
    ],
  },
];

export const allTools = toolGroups.flatMap((g) => g.tools);
