import type { Tool } from "@/types";

/**
 * Logo wall.
 * Source: CV — Technical Skills section, verbatim tool list.
 */
export const tools: Tool[] = [
  // Performance Marketing
  { name: "Google Ads", category: "Performance Marketing", mark: "GA" },
  { name: "Meta Ads Manager", category: "Performance Marketing", mark: "MA" },
  { name: "Meta Business Suite", category: "Performance Marketing", mark: "MB" },

  // Analytics
  { name: "Google Analytics 4", category: "Analytics", mark: "G4" },
  { name: "Google Tag Manager", category: "Analytics", mark: "TM" },
  { name: "Looker Studio", category: "Analytics", mark: "LS" },
  { name: "Microsoft Clarity", category: "Analytics", mark: "MC" },

  // OTA & Distribution
  { name: "Booking.com", category: "OTA & Distribution", mark: "B." },
  { name: "Airbnb", category: "OTA & Distribution", mark: "Ab" },
  { name: "Expedia", category: "OTA & Distribution", mark: "Ex" },
  { name: "Agoda", category: "OTA & Distribution", mark: "Ag" },
  { name: "Trip.com", category: "OTA & Distribution", mark: "Tr" },
  { name: "Hotelbeds", category: "OTA & Distribution", mark: "Hb" },
  { name: "WebBeds", category: "OTA & Distribution", mark: "Wb" },
  { name: "Dnata", category: "OTA & Distribution", mark: "Dn" },
  { name: "Amadeus", category: "OTA & Distribution", mark: "Am" },

  // CRM
  { name: "HubSpot", category: "CRM", mark: "Hs" },
  { name: "Zoho CRM", category: "CRM", mark: "Zo" },
  { name: "WhatsApp Business", category: "CRM", mark: "Wa" },
  { name: "Meta Lead Forms", category: "CRM", mark: "LF" },

  // AI & Automation
  { name: "Claude", category: "AI & Automation", mark: "Cl" },
  { name: "ChatGPT", category: "AI & Automation", mark: "Gp" },
  { name: "Gemini", category: "AI & Automation", mark: "Ge" },
  { name: "GitHub Copilot", category: "AI & Automation", mark: "Co" },
  { name: "n8n", category: "AI & Automation", mark: "n8" },

  // Design & Video
  { name: "Canva", category: "Design & Video", mark: "Cv" },
  { name: "Adobe Photoshop", category: "Design & Video", mark: "Ps" },
  { name: "Adobe Illustrator", category: "Design & Video", mark: "Ai" },
  { name: "Adobe Lightroom", category: "Design & Video", mark: "Lr" },
  { name: "Adobe Premiere Pro", category: "Design & Video", mark: "Pr" },
  { name: "CapCut", category: "Design & Video", mark: "Cc" },
  { name: "Figma", category: "Design & Video", mark: "Fg" },

  // Project Management & PMS
  { name: "ClickUp", category: "Project Management & PMS", mark: "Cu" },
  { name: "Monday.com", category: "Project Management & PMS", mark: "Mo" },
  { name: "Oracle OPERA / Micros", category: "Project Management & PMS", mark: "Op" },
  { name: "Guesty", category: "Project Management & PMS", mark: "Gu" },
  { name: "Hostaway", category: "Project Management & PMS", mark: "Ha" },
  { name: "Hostify", category: "Project Management & PMS", mark: "Hf" },
  { name: "PriceLabs", category: "Project Management & PMS", mark: "PL" },
  { name: "SiteMinder", category: "Project Management & PMS", mark: "SM" },
];

export const toolCategories = [
  "Performance Marketing",
  "Analytics",
  "OTA & Distribution",
  "CRM",
  "AI & Automation",
  "Design & Video",
  "Project Management & PMS",
] as const;
