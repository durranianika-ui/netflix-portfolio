import type { SkillGroup } from "@/types";

/**
 * Skills rendered as streaming rows.
 * Source: CV — Core Competencies + Technical Skills.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "performance-marketing",
    title: "Performance Marketing",
    blurb: "Paid acquisition across search and social, measured to ROAS.",
    items: [
      "Google Ads (Search, Demand Gen)",
      "Meta Ads",
      "PPC",
      "Paid social",
      "A/B testing",
      "ROAS reporting",
    ],
  },
  {
    id: "commercial-strategy",
    title: "Commercial Strategy",
    blurb: "Multi-brand commercial planning and budget ownership.",
    items: [
      "Commercial strategy",
      "Growth strategy",
      "Budget management",
      "Multi-brand marketing",
      "B2B/B2C partnerships",
    ],
  },
  {
    id: "revenue-optimisation",
    title: "Revenue Optimisation",
    blurb: "Revenue growth and management across a property portfolio.",
    items: [
      "Revenue growth",
      "Revenue management",
      "Dynamic pricing",
      "Rate parity",
      "Direct bookings",
    ],
  },
  {
    id: "ota-distribution",
    title: "OTA Distribution",
    blurb: "Channel and wholesale network management at portfolio scale.",
    items: [
      "OTA account management",
      "B2B wholesale networks",
      "Channel management",
      "Listing optimisation",
    ],
  },
  {
    id: "crm",
    title: "CRM",
    blurb: "Pipeline, scoring, and reporting across the funnel.",
    items: [
      "Lead scoring",
      "Sales pipeline management",
      "CRM reporting",
      "Meta lead forms",
    ],
  },
  {
    id: "lifecycle-marketing",
    title: "Lifecycle Marketing",
    blurb: "Automated journeys from first touch to repeat booking.",
    items: [
      "Lifecycle automation",
      "Customer journey",
      "WhatsApp automation",
      "Email marketing",
      "Lead nurturing",
    ],
  },
  {
    id: "marketing-analytics",
    title: "Marketing Analytics",
    blurb: "Attribution, funnels, and dashboards that drive decisions.",
    items: [
      "GA4",
      "Attribution",
      "Funnel analysis",
      "KPI reporting",
      "Performance dashboards",
      "Market & competitor analysis",
    ],
  },
  {
    id: "leadership",
    title: "Leadership",
    blurb: "Leading a nine-member cross-functional team across four companies.",
    items: [
      "Team leadership",
      "Marketing operations",
      "Stakeholder management",
      "Vendor & agency management",
      "Cross-functional coordination",
    ],
  },
  {
    id: "business-development",
    title: "Business Development",
    blurb: "Opening corporate, travel-trade, and wholesale channels.",
    items: [
      "Business development",
      "Corporate accounts",
      "Travel agency & airline outreach",
      "Government accounts",
    ],
  },
  {
    id: "ai-automation",
    title: "AI Automation",
    blurb: "AI-enabled reporting and workflow automation.",
    items: [
      "AI reporting",
      "AI content operations",
      "Workflow automation",
      "Prompt engineering",
      "n8n",
    ],
  },
  {
    id: "creative-design",
    title: "Creative Design",
    blurb: "In-house creative production for campaigns and listings.",
    items: ["Canva", "Adobe Photoshop", "Illustrator", "Lightroom", "Figma"],
  },
  {
    id: "video-production",
    title: "Video Production",
    blurb: "Short-form and campaign video for social and UGC.",
    items: ["Adobe Premiere Pro", "CapCut", "UGC campaigns", "Influencer content"],
  },
];

/** Additional competency detail retained verbatim from the CV for the skills page. */
export const coreCompetencies = [
  {
    title: "Growth & Performance Marketing",
    detail:
      "Customer acquisition, demand generation, Google Ads (Search, Demand Gen), Meta Ads, PPC, paid social, SEO, conversion rate optimisation (CRO), A/B testing, ROAS reporting",
  },
  {
    title: "Commercial & Revenue",
    detail:
      "Revenue growth, revenue management, growth strategy, commercial strategy, budget management, multi-brand marketing, B2B/B2C partnerships, business development",
  },
  {
    title: "OTA Distribution",
    detail:
      "OTA account management, B2B wholesale networks, channel management, rate parity, dynamic pricing, listing optimisation, direct bookings",
  },
  {
    title: "CRM & Lifecycle Marketing",
    detail:
      "Lead scoring, lifecycle automation, sales pipeline management, customer journey, WhatsApp automation, email marketing, lead nurturing, CRM reporting",
  },
  {
    title: "Marketing Analytics",
    detail:
      "GA4, attribution, funnel analysis, KPI reporting, performance dashboards, market and competitor analysis",
  },
  {
    title: "Leadership & Operations",
    detail:
      "Marketing operations, team leadership, stakeholder management, vendor and agency management, cross-functional coordination",
  },
];
