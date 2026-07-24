import type { ExperienceItem } from "@/types";

/**
 * Professional experience, newest first.
 * Every line is taken from the final CV's Professional Experience section.
 */
export const experience: ExperienceItem[] = [
  {
    id: "durrani-group",
    company: "Durrani Group",
    role: "Cluster Marketing Executive & OTA Manager",
    period: "November 2025 – Present",
    startYear: 2025,
    location: "Dubai, UAE",
    current: true,
    entityLabel: "Companies handled",
    entities: [
      "Durrani Holiday Homes",
      "Tycoon Real Estate",
      "Tycoon Construction",
      "Fleetjet Transportation",
    ],
    summary:
      "Acting Marketing Manager responsible for commercial marketing, OTA distribution, and revenue growth across four companies, leading a nine-member cross-functional team.",
    responsibilities: [
      "Manage the nine-member marketing, OTA, reservations, and content team, allocating workloads and campaign priorities and approving campaign launches in the marketing lead's absence.",
      "Own paid media strategy across Google Ads (Search, Demand Gen) and Meta for four business units, planning monthly and quarterly budget allocation and optimising spend through continuous testing and conversion-focused campaign management.",
      "Manage OTA distribution for 80+ holiday homes across major OTAs and global B2B wholesale networks (Booking.com, Airbnb, Expedia, Agoda, Hotelbeds, WebBeds, Dnata, Amadeus), ensuring rate parity, availability, and listing optimisation.",
      "Coordinate marketing, reservations, housekeeping, and operations across four business units, managing external agencies and creative vendors delivering 30+ campaigns annually.",
      "Present monthly commercial and marketing performance reports to senior leadership, covering ROI, occupancy trends, lead generation, and strategic recommendations.",
    ],
    achievements: [
      "Lifted portfolio occupancy from 68% to 79% through listing optimisation, dynamic pricing, and channel expansion.",
      "Grew direct bookings from 5% to 16% of total bookings, increasing direct booking revenue from AED 40,000 to AED 160,000 per month and reducing OTA commission dependence (OTA share down from 95% to 84%).",
      "Increased qualified leads from 46 to 190 per month while cutting cost per lead from AED 48 to AED 19 — an estimated 4x+ blended return on ad spend.",
      "Cut weekly campaign reporting from 4–5 hours to 20–30 minutes by implementing AI-assisted reporting and workflow automation (n8n, Claude, Gemini).",
      "Expanded corporate distribution by onboarding SilverDoor and AltoVita, providing access to global corporate travel networks serving Fortune 500 organisations.",
    ],
    technologies: [
      "Google Ads (Search, Demand Gen)",
      "Meta Ads Manager",
      "Booking.com",
      "Airbnb",
      "Expedia",
      "Agoda",
      "Hotelbeds",
      "WebBeds",
      "Dnata",
      "Amadeus",
      "n8n",
      "Claude",
      "Gemini",
    ],
    impact: [
      "4x direct booking revenue and an 11-point occupancy lift across an 80+ property portfolio.",
      "OTA commission dependence reduced from 95% to 84% of bookings.",
      "Corporate travel distribution expanded into networks serving Fortune 500 organisations.",
    ],
  },
  {
    id: "sharjah-national-hotels",
    company: "Sharjah National Hotels",
    role: "Group Marketing Coordinator",
    period: "October 2024 – November 2025",
    startYear: 2024,
    location: "Sharjah, UAE",
    entityLabel: "Properties handled",
    entities: [
      "Oceanic Khorfakkan Resort & Spa",
      "Marbella Resort",
      "Hotel Holiday International",
      "Nozol Al Rayaheen",
    ],
    summary:
      "Led the strategy and execution of the group's Ramadan digital campaign, generating 2,200+ customer inquiries and setting a new benchmark for the group's seasonal lead-generation performance.",
    responsibilities: [
      "Executed digital and social media strategy across four properties, running always-on Meta, Google, and email campaigns to grow visibility, engagement, and direct bookings.",
      "Led the strategy and execution of the group's Ramadan digital campaign.",
    ],
    achievements: [
      "Generated 2,200+ customer inquiries through the Ramadan digital campaign, setting a new benchmark for the group's seasonal lead-generation performance.",
      "Activated 15+ regional influencers and UGC campaigns generating 1M+ reach and 500K+ video views.",
      "Negotiated co-marketing partnerships with Zomato, Sharaf DG, TravelPass, and Travel Trends Magazine.",
    ],
    technologies: [
      "Meta Ads",
      "Google Ads",
      "Email marketing",
      "Influencer & UGC activation",
      "Co-marketing partnerships",
    ],
    impact: [
      "2,200+ customer inquiries from a single seasonal campaign — a new group benchmark.",
      "1M+ reach and 500K+ video views from influencer and UGC activation.",
    ],
  },
  {
    id: "vb-groups",
    company: "Vb Groups",
    role: "Digital Marketing Executive",
    period: "July 2023 – September 2024",
    startYear: 2023,
    location: "United Arab Emirates",
    summary:
      "Managed Google Ads campaigns end to end — strategy, copywriting, and ROI tracking — alongside content strategy, branding, SEO, and social media campaigns.",
    responsibilities: [
      "Managed Google Ads campaigns end to end — strategy, copywriting, and ROI tracking.",
      "Ran content strategy, branding, SEO, and social media campaigns.",
    ],
    achievements: [
      "Produced performance reporting that guided budget and creative decisions, applying a data-driven approach to improve engagement and sales metrics.",
    ],
    technologies: ["Google Ads", "SEO", "Content strategy", "Branding", "Social media"],
    impact: [
      "Improved engagement and sales metrics through a data-driven approach to paid and organic channels.",
    ],
  },
  {
    id: "hystay-living",
    company: "Hystay Living",
    role: "Sales & Marketing Executive",
    period: "June 2022 – May 2023",
    startYear: 2022,
    location: "India",
    summary:
      "Implemented strategic sales plans to grow revenue and market share, developing new business through outreach to corporate clients, travel agencies, airlines, and government accounts.",
    responsibilities: [
      "Implemented strategic sales plans to grow revenue and market share.",
      "Developed new business through outreach to corporate clients, travel agencies, airlines, and government accounts.",
    ],
    achievements: [
      "Ran Google Ads and social media channels alongside the sales role, using market and competitor analysis to sharpen pricing and sales strategy.",
    ],
    technologies: ["Google Ads", "Social media channels", "Market & competitor analysis"],
    impact: [
      "Grew revenue and market share while opening corporate, travel agency, airline, and government account channels.",
    ],
  },
  {
    id: "marketing-monkey",
    company: "Marketing Monkey",
    role: "Co-Founder",
    period: "June 2019 – June 2022",
    startYear: 2019,
    location: "India",
    summary:
      "Co-founded a marketing start-up during the pandemic; built the prototype for market validation and managed operations, marketing, and HR.",
    responsibilities: [
      "Built the prototype for market validation and managed operations, marketing, and HR.",
      "Led a small team delivering social media marketing for clients, owning client relationships end to end.",
    ],
    achievements: [
      "Co-founded a marketing start-up during the pandemic and took it from prototype to serving clients.",
    ],
    technologies: ["Social media marketing", "Client relationship management"],
    impact: [
      "Established an operating marketing business with an end-to-end client delivery model during a period of severe market disruption.",
    ],
  },
];

export const experienceById = experience.reduce<Record<string, ExperienceItem>>(
  (acc, e) => {
    acc[e.id] = e;
    return acc;
  },
  {},
);
