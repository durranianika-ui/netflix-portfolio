import type { CaseStudy } from "@/types";

/**
 * Commercial case studies.
 *
 * These are real commercial work, not invented software projects. Every metric
 * and company is quoted from the final CV. Narrative fields (context,
 * challenge, strategy) restate CV facts and add no new claims, and no causal
 * claim is made beyond what the CV itself states.
 */
export const caseStudies: CaseStudy[] = [
  {
    id: "direct-booking-revenue-growth",
    title: "Direct Booking Revenue Growth",
    category: "Revenue · Channel Mix",
    company: "Durrani Group",
    period: "Nov 2025 – Present",
    context:
      "Durrani Holiday Homes distributed almost entirely through commissioned OTA channels, with 95% of bookings arriving via OTAs.",
    challenge:
      "Revenue was structurally dependent on commissioned channels, capping margin on every booking.",
    responsibilities: [
      "Own paid media strategy across Google Ads (Search, Demand Gen) and Meta.",
      "Manage OTA distribution and rate parity across all connected channels.",
    ],
    strategy: [
      "Grow the direct booking channel to reduce OTA commission dependence.",
      "Apply listing optimisation and dynamic pricing across the portfolio.",
      "Expand channels across major OTAs and global B2B wholesale networks.",
    ],
    channels: ["Google Ads", "Meta Ads", "Booking.com", "Airbnb", "PriceLabs", "SiteMinder"],
    results: [
      "Direct bookings grew from 5% to 16% of total bookings.",
      "Direct booking revenue increased from AED 40,000 to AED 160,000 per month — a 4x increase.",
      "OTA share of bookings reduced from 95% to 84%.",
    ],
    metrics: [
      { label: "Direct booking revenue", from: "AED 40,000", to: "AED 160,000" },
      { label: "Direct share of bookings", from: "5%", to: "16%" },
      { label: "OTA share of bookings", from: "95%", to: "84%" },
    ],
    visual: "media/durrani-holiday-homes-skyline.jpg",
    source: "Final CV + portfolio media",
    poster: ["#7f1d1d", "#0a0a0a"],
  },
  {
    id: "occupancy-optimisation",
    title: "Holiday-Home Occupancy Optimisation",
    category: "Distribution · Portfolio Scale",
    company: "Durrani Group",
    period: "Nov 2025 – Present",
    context:
      "A portfolio of 80+ holiday homes distributed across major OTAs and global B2B wholesale networks.",
    challenge:
      "Portfolio occupancy sat at 68%, with listing quality, pricing and availability varying across channels.",
    responsibilities: [
      "Manage OTA distribution for 80+ holiday homes.",
      "Ensure rate parity, availability, and listing optimisation across every connected channel.",
    ],
    strategy: [
      "Treat listing optimisation as an ongoing discipline rather than one-time setup.",
      "Apply dynamic pricing across the portfolio.",
      "Expand channel coverage.",
    ],
    channels: [
      "Booking.com",
      "Airbnb",
      "Expedia",
      "Agoda",
      "Hotelbeds",
      "WebBeds",
      "Dnata",
      "Amadeus",
      "PriceLabs",
    ],
    results: ["Lifted portfolio occupancy from 68% to 79% across 80+ holiday homes."],
    metrics: [
      { label: "Portfolio occupancy", from: "68%", to: "79%" },
      { label: "Properties managed", value: "80+" },
    ],
    visual: "media/durrani-holiday-homes-pool.jpg",
    source: "Final CV + portfolio media",
    poster: ["#0c4a6e", "#0a0a0a"],
  },
  {
    id: "paid-lead-generation-efficiency",
    title: "Paid Lead Generation Efficiency",
    category: "Performance Marketing · Paid Media",
    company: "Durrani Group",
    period: "Nov 2025 – Present",
    context:
      "Paid acquisition across four business units — holiday homes, real estate, construction and transportation — competing for one budget.",
    challenge:
      "Qualified lead volume sat at 46 per month at a cost per lead of AED 48.",
    responsibilities: [
      "Plan monthly and quarterly budget allocation across four business units.",
      "Optimise spend through continuous testing and conversion-focused campaign management.",
    ],
    strategy: [
      "Run conversion-focused campaign management rather than reach optimisation.",
      "Test continuously across creative and audience.",
    ],
    channels: [
      "Google Ads (Search, Demand Gen)",
      "Meta Ads Manager",
      "Meta lead forms",
      "Google Analytics 4",
    ],
    results: [
      "Increased qualified leads from 46 to 190 per month.",
      "Cut cost per lead from AED 48 to AED 19.",
      "An estimated 4x+ blended return on ad spend.",
    ],
    metrics: [
      { label: "Qualified leads", from: "46", to: "190" },
      { label: "Cost per lead", from: "AED 48", to: "AED 19" },
      { label: "Blended ROAS", value: "4x+" },
    ],
    visual: null,
    source: "Final CV",
    poster: ["#1e3a8a", "#0a0a0a"],
  },
  {
    id: "ai-reporting-automation",
    title: "AI-Assisted Reporting Automation",
    category: "Marketing Operations · AI",
    company: "Durrani Group",
    period: "Nov 2025 – Present",
    context:
      "Weekly campaign reporting across four business units, feeding monthly commercial reporting to senior leadership.",
    challenge: "Weekly campaign reporting consumed 4–5 hours.",
    responsibilities: [
      "Present monthly commercial and marketing performance reports to senior leadership covering ROI, occupancy trends, lead generation and strategic recommendations.",
    ],
    strategy: [
      "Automate the assembly and summarisation stages of weekly reporting.",
      "Apply AI to content operations alongside reporting.",
    ],
    channels: ["n8n", "Claude", "Gemini", "Looker Studio"],
    results: [
      "Cut weekly campaign reporting from 4–5 hours to 20–30 minutes — a 90% reduction.",
    ],
    metrics: [
      { label: "Weekly reporting time", from: "4–5 hours", to: "20–30 minutes" },
      { label: "Time reduction", value: "90%" },
    ],
    visual: null,
    source: "Final CV",
    poster: ["#4c1d95", "#0a0a0a"],
  },
  {
    id: "ota-corporate-distribution",
    title: "OTA & Corporate Distribution Expansion",
    category: "Distribution · Corporate Travel",
    company: "Durrani Group",
    period: "Nov 2025 – Present",
    context:
      "Distribution across major OTAs and global B2B wholesale networks for an 80+ property portfolio.",
    challenge:
      "Leisure OTA demand alone left the portfolio exposed to a single demand pool.",
    responsibilities: [
      "Manage OTA distribution across major OTAs and global B2B wholesale networks.",
    ],
    strategy: [
      "Expand into corporate travel distribution as a separate demand source.",
    ],
    channels: ["SilverDoor", "AltoVita", "Hotelbeds", "WebBeds", "Dnata", "Amadeus"],
    results: [
      "Expanded corporate distribution by onboarding SilverDoor and AltoVita, providing access to global corporate travel networks serving Fortune 500 organisations.",
    ],
    metrics: [
      { label: "Networks onboarded", value: "SilverDoor, AltoVita" },
      { label: "Wholesale networks managed", value: "Hotelbeds, WebBeds, Dnata, Amadeus" },
    ],
    visual: null,
    source: "Final CV",
    poster: ["#9a3412", "#0a0a0a"],
  },
  {
    id: "ramadan-campaign",
    title: "Sharjah National Hotels Ramadan Campaign",
    category: "Campaign · Seasonal Lead Generation",
    company: "Sharjah National Hotels",
    period: "Oct 2024 – Nov 2025",
    context:
      "Four properties — Oceanic Khorfakkan Resort & Spa, Marbella Resort, Hotel Holiday International and Nozol Al Rayaheen.",
    challenge:
      "The group needed a seasonal campaign capable of setting a new lead-generation benchmark.",
    responsibilities: [
      "Led the strategy and execution of the group's Ramadan digital campaign.",
    ],
    strategy: [
      "Concentrate effort on the seasonal moment where UAE hospitality demand peaks.",
      "Run always-on Meta, Google and email alongside the campaign.",
    ],
    channels: ["Meta Ads", "Google Ads", "Email marketing"],
    results: [
      "Generated 2,200+ customer inquiries.",
      "Set a new benchmark for the group's seasonal lead-generation performance.",
    ],
    metrics: [
      { label: "Customer inquiries", value: "2,200+" },
      { label: "Properties covered", value: "4" },
    ],
    visual: null,
    source: "Final CV",
    poster: ["#78350f", "#0a0a0a"],
  },
  {
    id: "influencer-ugc-programme",
    title: "Influencer & UGC Campaign Programme",
    category: "Campaign · Earned Reach",
    company: "Sharjah National Hotels",
    period: "Oct 2024 – Nov 2025",
    context: "Brand visibility programme across four Sharjah properties.",
    challenge:
      "Reach targets exceeded what the paid budget alone could deliver.",
    responsibilities: [
      "Activated regional influencers and UGC campaigns.",
      "Negotiated co-marketing partnerships.",
    ],
    strategy: [
      "Extend reach through influencer, UGC and co-marketing rather than paid media alone.",
    ],
    channels: [
      "Influencer activation",
      "UGC campaigns",
      "Zomato",
      "Sharaf DG",
      "TravelPass",
      "Travel Trends Magazine",
    ],
    results: [
      "Activated 15+ regional influencers and UGC campaigns.",
      "Generated 1M+ reach and 500K+ video views.",
      "Negotiated co-marketing partnerships with Zomato, Sharaf DG, TravelPass and Travel Trends Magazine.",
    ],
    metrics: [
      { label: "Influencers activated", value: "15+" },
      { label: "Reach", value: "1M+" },
      { label: "Video views", value: "500K+" },
    ],
    visual: null,
    source: "Final CV",
    poster: ["#831843", "#0a0a0a"],
  },
  {
    id: "multi-brand-operations",
    title: "Multi-Brand Marketing Operations",
    category: "Leadership · Operations",
    company: "Durrani Group",
    period: "Nov 2025 – Present",
    context:
      "Four business units in different sectors under one marketing function.",
    challenge:
      "Coordinating paid media, distribution, reporting and campaign delivery across four unrelated sectors from a single team.",
    responsibilities: [
      "Manage the nine-member marketing, OTA, reservations and content team, allocating workloads and campaign priorities and approving campaign launches in the marketing lead's absence.",
      "Coordinate marketing, reservations, housekeeping and operations across four business units.",
      "Manage external agencies and creative vendors.",
    ],
    strategy: [
      "Put budget planning and campaign approval with a single owner.",
      "Use vendors and agencies to scale output without scaling headcount.",
    ],
    channels: ["ClickUp", "Monday.com", "Google Ads", "Meta Ads", "Looker Studio"],
    results: [
      "Led marketing operations across four companies with a nine-member cross-functional team.",
      "Delivered 30+ campaigns annually with external agencies and creative vendors.",
    ],
    metrics: [
      { label: "Business units", value: "4" },
      { label: "Team led", value: "9" },
      { label: "Campaigns annually", value: "30+" },
    ],
    visual: null,
    source: "Final CV",
    poster: ["#065f46", "#0a0a0a"],
  },
  {
    id: "durrani-social-media",
    title: "Durrani Holiday Homes Social Media Work",
    category: "Creative · Social & Campaign Design",
    company: "Durrani Group",
    period: "Nov 2025 – Present",
    context:
      "Direct booking creative for Durrani Holiday Homes, produced alongside the paid media programme.",
    challenge:
      "Growing the direct channel required booking creative that could carry campaigns independently of OTA listings.",
    responsibilities: [
      "Coordinate marketing and content across the business units, managing external agencies and creative vendors.",
    ],
    strategy: [
      "Produce direct-response booking creative for the Durrani Holiday Homes brand.",
    ],
    channels: ["Canva", "Adobe Photoshop", "Adobe Illustrator", "Meta Ads"],
    results: [
      "Direct booking creative supporting the growth of direct bookings from 5% to 16% of total bookings.",
    ],
    metrics: [{ label: "Direct share of bookings", from: "5%", to: "16%" }],
    visual: "media/durrani-holiday-homes-02.jpg",
    source: "Final CV + portfolio media",
    poster: ["#0f766e", "#0a0a0a"],
  },
];

export const caseStudiesById = caseStudies.reduce<Record<string, CaseStudy>>(
  (acc, c) => {
    acc[c.id] = c;
    return acc;
  },
  {},
);

export function relatedCaseStudies(id: string, limit = 3): CaseStudy[] {
  const current = caseStudiesById[id];
  if (!current) return [];
  return caseStudies
    .filter((c) => c.id !== id && c.company === current.company)
    .concat(caseStudies.filter((c) => c.id !== id && c.company !== current.company))
    .slice(0, limit);
}
