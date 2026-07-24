import type { Project } from "@/types";

/**
 * Featured projects.
 *
 * Each project is a lens on documented work from the CV. Every metric,
 * platform, partner and outcome below appears in
 * `Anika_Mehendiratta_CV_Final.docx`. Narrative fields (tagline, overview,
 * challenge, strategy, learnings) restate those documented facts — they do
 * not add new claims.
 */
export const projects: Project[] = [
  {
    slug: "durrani-group-growth",
    title: "Durrani Group Growth",
    category: "Commercial Growth · Multi-Brand",
    year: "2025 – Present",
    company: "Durrani Group",
    maturityRating: "EXEC",
    runtime: "Ongoing",
    tagline: "Four companies. One marketing engine. Nine people.",
    palette: ["#7f1d1d", "#0a0a0a"],
    overview:
      "Acting Marketing Manager responsible for commercial marketing, OTA distribution, and revenue growth across four companies — Durrani Holiday Homes, Tycoon Real Estate, Tycoon Construction, and Fleetjet Transportation — leading a nine-member cross-functional team.",
    challenge:
      "Four business units in different sectors — holiday homes, real estate, construction, and transportation — needed coordinated paid media, distribution, and reporting from a single marketing function, with budget split across all of them.",
    strategy: [
      "Own paid media strategy across Google Ads (Search, Demand Gen) and Meta for all four business units.",
      "Plan monthly and quarterly budget allocation and optimise spend through continuous testing and conversion-focused campaign management.",
      "Coordinate marketing, reservations, housekeeping, and operations across the four units under one calendar.",
    ],
    execution: [
      "Manage the nine-member marketing, OTA, reservations, and content team — allocating workloads and campaign priorities, and approving campaign launches in the marketing lead's absence.",
      "Manage external agencies and creative vendors delivering 30+ campaigns annually.",
      "Present monthly commercial and marketing performance reports to senior leadership covering ROI, occupancy trends, lead generation, and strategic recommendations.",
    ],
    technology: [
      "Google Ads (Search, Demand Gen)",
      "Meta Ads Manager",
      "Google Analytics 4",
      "Looker Studio",
      "ClickUp",
      "Monday.com",
    ],
    results: [
      "Direct booking revenue increased from AED 40,000 to AED 160,000 per month.",
      "Portfolio occupancy lifted from 68% to 79%.",
      "Qualified leads grew from 46 to 190 per month while cost per lead fell from AED 48 to AED 19.",
      "Weekly campaign reporting cut from 4–5 hours to 20–30 minutes.",
    ],
    metrics: [
      { label: "Business units", value: "4" },
      { label: "Team led", value: "9" },
      { label: "Campaigns annually", value: "30+" },
      { label: "Direct booking revenue", from: "AED 40K", to: "AED 160K" },
    ],
    timeline: [
      { phase: "Nov 2025", detail: "Appointed Cluster Marketing Executive & OTA Manager." },
      { phase: "Ongoing", detail: "Acting Marketing Manager across four business units." },
      { phase: "Monthly", detail: "Commercial performance reporting to senior leadership." },
    ],
    learnings: [
      "A single marketing function can serve four unrelated sectors when budget planning and campaign approval sit with one owner.",
      "Vendor and agency management scales campaign output without scaling headcount.",
    ],
    related: ["commercial-growth-strategy", "ota-optimisation", "ai-marketing-automation"],
  },
  {
    slug: "sharjah-national-hotels",
    title: "Sharjah National Hotels",
    category: "Hospitality · Seasonal Campaign",
    year: "2024 – 2025",
    company: "Sharjah National Hotels",
    maturityRating: "GROUP",
    runtime: "1 yr 2 mo",
    tagline: "One Ramadan campaign. 2,200+ inquiries. A new group benchmark.",
    palette: ["#78350f", "#0a0a0a"],
    overview:
      "Group Marketing Coordinator across four properties — Oceanic Khorfakkan Resort & Spa, Marbella Resort, Hotel Holiday International, and Nozol Al Rayaheen — running always-on digital and leading the group's flagship seasonal campaign.",
    challenge:
      "Four distinct properties needed a coordinated digital presence and a seasonal campaign capable of setting a new lead-generation benchmark for the group.",
    strategy: [
      "Lead the strategy and execution of the group's Ramadan digital campaign.",
      "Execute digital and social media strategy across all four properties.",
      "Extend reach through influencer, UGC, and co-marketing partnerships rather than paid media alone.",
    ],
    execution: [
      "Ran always-on Meta, Google, and email campaigns to grow visibility, engagement, and direct bookings.",
      "Activated 15+ regional influencers and UGC campaigns.",
      "Negotiated co-marketing partnerships with Zomato, Sharaf DG, TravelPass, and Travel Trends Magazine.",
    ],
    technology: [
      "Meta Ads Manager",
      "Google Ads",
      "Email marketing",
      "Canva",
      "Adobe Premiere Pro",
      "CapCut",
    ],
    results: [
      "Ramadan digital campaign generated 2,200+ customer inquiries.",
      "Set a new benchmark for the group's seasonal lead-generation performance.",
      "Influencer and UGC campaigns generated 1M+ reach and 500K+ video views.",
    ],
    metrics: [
      { label: "Campaign inquiries", value: "2,200+" },
      { label: "Influencers activated", value: "15+" },
      { label: "Campaign reach", value: "1M+" },
      { label: "Video views", value: "500K+" },
    ],
    timeline: [
      { phase: "Oct 2024", detail: "Joined as Group Marketing Coordinator." },
      { phase: "Ramadan", detail: "Led group flagship digital campaign end to end." },
      { phase: "Always-on", detail: "Meta, Google, and email across four properties." },
      { phase: "Nov 2025", detail: "Concluded tenure." },
    ],
    learnings: [
      "Seasonal moments in the UAE hospitality calendar concentrate demand — a single well-executed campaign can outperform months of always-on activity.",
      "Influencer and co-marketing partnerships extend reach at a materially lower cost than paid media alone.",
    ],
    related: ["meta-lead-generation", "google-ads-performance", "durrani-group-growth"],
  },
  {
    slug: "holiday-home-distribution",
    title: "Holiday Home Distribution",
    category: "OTA Distribution · Portfolio Scale",
    year: "2025 – Present",
    company: "Durrani Group",
    maturityRating: "80+",
    runtime: "Ongoing",
    tagline: "80+ properties, live across every major channel.",
    palette: ["#0c4a6e", "#0a0a0a"],
    overview:
      "OTA distribution management for 80+ holiday homes across major OTAs and global B2B wholesale networks, holding rate parity, availability, and listing quality across every channel.",
    challenge:
      "An 80+ property portfolio distributed across multiple OTAs and wholesale networks risks rate disparity, stale availability, and inconsistent listing quality — each of which suppresses conversion and channel ranking.",
    strategy: [
      "Manage distribution across Booking.com, Airbnb, Expedia, Agoda, Hotelbeds, WebBeds, Dnata, and Amadeus.",
      "Ensure rate parity and availability accuracy across every connected channel.",
      "Treat listing optimisation as an ongoing discipline rather than a one-time setup task.",
    ],
    execution: [
      "Maintain listing content, imagery, and pricing across major OTA extranets.",
      "Apply dynamic pricing and channel expansion to lift occupancy.",
      "Expand corporate distribution by onboarding SilverDoor and AltoVita.",
    ],
    technology: [
      "Booking.com",
      "Airbnb",
      "Expedia",
      "Agoda",
      "Trip.com",
      "Hotelbeds",
      "WebBeds",
      "Dnata",
      "Amadeus",
      "PriceLabs",
      "SiteMinder",
      "Guesty",
      "Hostaway",
      "Hostify",
    ],
    results: [
      "Portfolio occupancy lifted from 68% to 79%.",
      "Corporate distribution expanded via SilverDoor and AltoVita, providing access to global corporate travel networks serving Fortune 500 organisations.",
      "OTA commission dependence reduced as direct bookings grew — OTA share down from 95% to 84%.",
    ],
    metrics: [
      { label: "Properties", value: "80+" },
      { label: "Occupancy", from: "68%", to: "79%" },
      { label: "OTA share of bookings", from: "95%", to: "84%" },
      { label: "Channels managed", value: "8+" },
    ],
    timeline: [
      { phase: "Setup", detail: "Rate parity, availability, and listing audit across all channels." },
      { phase: "Optimise", detail: "Listing optimisation and dynamic pricing rollout." },
      { phase: "Expand", detail: "Corporate distribution onboarding — SilverDoor, AltoVita." },
    ],
    learnings: [
      "Occupancy gains at portfolio scale come from listing quality and pricing discipline, not from adding channels alone.",
      "Corporate travel networks are a distinct demand pool from leisure OTAs and require separate onboarding.",
    ],
    related: ["ota-optimisation", "durrani-group-growth", "commercial-growth-strategy"],
  },
  {
    slug: "ai-marketing-automation",
    title: "AI Marketing Automation",
    category: "Marketing Operations · AI",
    year: "2025 – Present",
    company: "Durrani Group",
    maturityRating: "AUTO",
    runtime: "Ongoing",
    tagline: "Four to five hours of reporting, down to twenty minutes.",
    palette: ["#4c1d95", "#0a0a0a"],
    overview:
      "AI-assisted reporting and workflow automation built to remove manual campaign reporting from the weekly marketing cycle across four business units.",
    challenge:
      "Weekly campaign reporting across four business units consumed 4–5 hours — time spent assembling data rather than acting on it.",
    strategy: [
      "Automate the assembly and summarisation stages of weekly campaign reporting.",
      "Keep human judgement on interpretation and recommendations; automate collection and formatting.",
      "Extend the same approach to AI content operations.",
    ],
    execution: [
      "Implemented AI-assisted reporting and workflow automation using n8n, Claude, and Gemini.",
      "Applied AI content operations and prompt engineering to campaign production.",
      "Fed automated outputs into monthly commercial reporting for senior leadership.",
    ],
    technology: ["n8n", "Claude", "Gemini", "ChatGPT", "GitHub Copilot", "Looker Studio"],
    results: [
      "Weekly campaign reporting cut from 4–5 hours to 20–30 minutes — a 90% reduction.",
      "Reporting cadence maintained across four business units without additional headcount.",
    ],
    metrics: [
      { label: "Weekly reporting time", from: "4–5 hours", to: "20–30 min" },
      { label: "Time reduction", value: "90%" },
      { label: "Business units covered", value: "4" },
    ],
    timeline: [
      { phase: "Audit", detail: "Mapped the manual weekly reporting workflow." },
      { phase: "Build", detail: "n8n workflows with Claude and Gemini for assembly and summarisation." },
      { phase: "Operate", detail: "Automated outputs feed monthly leadership reporting." },
    ],
    learnings: [
      "Automating data assembly — not analysis — is where the hours actually are.",
      "Reporting speed changes decision speed: faster reporting means optimisation happens within the campaign, not after it.",
    ],
    related: ["durrani-group-growth", "commercial-growth-strategy", "google-ads-performance"],
  },
  {
    slug: "meta-lead-generation",
    title: "Meta Lead Generation",
    category: "Performance Marketing · Paid Social",
    year: "2025 – Present",
    company: "Durrani Group",
    maturityRating: "CPL",
    runtime: "Ongoing",
    tagline: "46 leads to 190. AED 48 down to AED 19.",
    palette: ["#1e3a8a", "#0a0a0a"],
    overview:
      "Conversion-focused paid social lead generation across four business units, scaling qualified lead volume while cutting acquisition cost.",
    challenge:
      "Qualified lead volume sat at 46 per month at a cost per lead of AED 48 — too few leads, too expensive, across four business units competing for the same budget.",
    strategy: [
      "Run conversion-focused campaign management rather than reach or engagement optimisation.",
      "Optimise spend through continuous testing across creative and audience.",
      "Route captured leads into CRM and WhatsApp automation for follow-up.",
    ],
    execution: [
      "Managed Meta Ads Manager and Meta Business Suite campaigns across four business units.",
      "Used Meta lead forms feeding CRM and WhatsApp Business automation.",
      "Applied A/B testing and continuous optimisation against cost per lead.",
    ],
    technology: [
      "Meta Ads Manager",
      "Meta Business Suite",
      "Meta lead forms",
      "WhatsApp Business",
      "HubSpot",
      "Zoho CRM",
      "Google Analytics 4",
    ],
    results: [
      "Qualified leads increased from 46 to 190 per month.",
      "Cost per lead reduced from AED 48 to AED 19 — a 60% reduction.",
      "An estimated 4x+ blended return on ad spend.",
    ],
    metrics: [
      { label: "Qualified leads / month", from: "46", to: "190" },
      { label: "Cost per lead", from: "AED 48", to: "AED 19" },
      { label: "CPL reduction", value: "60%" },
      { label: "Blended ROAS", value: "4x+" },
    ],
    timeline: [
      { phase: "Baseline", detail: "46 qualified leads per month at AED 48 CPL." },
      { phase: "Test", detail: "Continuous creative and audience testing." },
      { phase: "Scale", detail: "190 qualified leads per month at AED 19 CPL." },
    ],
    learnings: [
      "Lead volume and lead cost are not a trade-off when campaign objectives are set to conversion rather than reach.",
      "Automated follow-up via WhatsApp protects lead quality as volume scales.",
    ],
    related: ["google-ads-performance", "durrani-group-growth", "sharjah-national-hotels"],
  },
  {
    slug: "google-ads-performance",
    title: "Google Ads Performance",
    category: "Performance Marketing · Paid Search",
    year: "2023 – Present",
    company: "Vb Groups · Durrani Group",
    maturityRating: "ROI",
    runtime: "Multi-role",
    tagline: "Search and Demand Gen, owned end to end.",
    palette: ["#065f46", "#0a0a0a"],
    overview:
      "End-to-end Google Ads ownership across two roles — strategy, copywriting, and ROI tracking at Vb Groups, then Search and Demand Gen across four business units at Durrani Group.",
    challenge:
      "Paid search budget needed to be justified against ROI rather than volume, across brands with very different purchase cycles — real estate, construction, transportation, and short-stay accommodation.",
    strategy: [
      "Own campaigns end to end: strategy, copywriting, and ROI tracking.",
      "Plan monthly and quarterly budget allocation across business units.",
      "Use performance reporting to guide budget and creative decisions.",
    ],
    execution: [
      "Managed Google Ads campaigns end to end at Vb Groups — strategy, copywriting, and ROI tracking.",
      "Ran Google Ads Search and Demand Gen for four business units at Durrani Group.",
      "Optimised spend through continuous testing and conversion-focused campaign management.",
    ],
    technology: [
      "Google Ads (Search, Demand Gen)",
      "Google Analytics 4",
      "Google Tag Manager",
      "Looker Studio",
      "Microsoft Clarity",
    ],
    results: [
      "Cost per lead reduced from AED 48 to AED 19 alongside paid social.",
      "Qualified leads scaled from 46 to 190 per month.",
      "Performance reporting guided budget and creative decisions, improving engagement and sales metrics.",
    ],
    metrics: [
      { label: "Cost per lead", from: "AED 48", to: "AED 19" },
      { label: "Qualified leads / month", from: "46", to: "190" },
      { label: "Business units", value: "4" },
      { label: "Blended ROAS", value: "4x+" },
    ],
    timeline: [
      { phase: "Jul 2023", detail: "Vb Groups — end-to-end Google Ads ownership." },
      { phase: "Sep 2024", detail: "Concluded Vb Groups tenure." },
      { phase: "Nov 2025", detail: "Durrani Group — Search and Demand Gen across four units." },
    ],
    learnings: [
      "Reporting that ties spend to ROI is what earns budget, not campaign volume.",
      "Demand Gen and Search serve different stages — splitting them by intent beats running one blended campaign.",
    ],
    related: ["meta-lead-generation", "ai-marketing-automation", "commercial-growth-strategy"],
  },
  {
    slug: "commercial-growth-strategy",
    title: "Commercial Growth Strategy",
    category: "Commercial · Budget Ownership",
    year: "2025 – Present",
    company: "Durrani Group",
    maturityRating: "P&L",
    runtime: "Ongoing",
    tagline: "Where the budget goes, and why.",
    palette: ["#831843", "#0a0a0a"],
    overview:
      "Monthly and quarterly budget allocation across four business units, with commercial performance reported directly to senior leadership.",
    challenge:
      "Four business units with different margins, sales cycles, and demand patterns competing for one marketing budget, with allocation decisions needing to be defensible to senior leadership every month.",
    strategy: [
      "Plan monthly and quarterly budget allocation across four business units.",
      "Optimise spend through continuous testing rather than fixed splits.",
      "Report ROI, occupancy trends, and lead generation to leadership on a monthly cadence.",
    ],
    execution: [
      "Owned paid media strategy across Google Ads and Meta for all four units.",
      "Managed external agencies and creative vendors delivering 30+ campaigns annually.",
      "Presented monthly commercial and marketing performance reports covering ROI, occupancy trends, lead generation, and strategic recommendations.",
    ],
    technology: [
      "Looker Studio",
      "Google Analytics 4",
      "Google Ads",
      "Meta Ads Manager",
      "ClickUp",
      "Monday.com",
    ],
    results: [
      "Direct booking revenue grew from AED 40,000 to AED 160,000 per month.",
      "OTA commission dependence reduced — OTA share down from 95% to 84% of bookings.",
      "Blended return on ad spend estimated at 4x+.",
    ],
    metrics: [
      { label: "Direct booking revenue", from: "AED 40K", to: "AED 160K" },
      { label: "Direct share of bookings", from: "5%", to: "16%" },
      { label: "Campaigns annually", value: "30+" },
      { label: "Blended ROAS", value: "4x+" },
    ],
    timeline: [
      { phase: "Monthly", detail: "Budget allocation across four business units." },
      { phase: "Quarterly", detail: "Strategic reallocation based on ROI performance." },
      { phase: "Monthly", detail: "Commercial reporting to senior leadership." },
    ],
    learnings: [
      "Shifting revenue from commissioned channels to direct is the highest-leverage commercial move in holiday-home operations.",
      "Budget defensibility depends on reporting cadence as much as on results.",
    ],
    related: ["durrani-group-growth", "ota-optimisation", "google-ads-performance"],
  },
  {
    slug: "ota-optimisation",
    title: "OTA Optimisation",
    category: "Revenue · Channel Mix",
    year: "2025 – Present",
    company: "Durrani Group",
    maturityRating: "REV",
    runtime: "Ongoing",
    tagline: "From 95% OTA-dependent to a direct booking channel that pays.",
    palette: ["#9a3412", "#0a0a0a"],
    overview:
      "Rebalancing the booking channel mix — lifting occupancy through listing optimisation and dynamic pricing while growing the direct channel to reduce commission dependence.",
    challenge:
      "95% of bookings came through OTAs, making revenue structurally dependent on commissioned channels, while occupancy sat at 68% across the portfolio.",
    strategy: [
      "Lift occupancy through listing optimisation, dynamic pricing, and channel expansion.",
      "Grow the direct booking channel to reduce OTA commission dependence.",
      "Expand into corporate travel distribution as a third demand source.",
    ],
    execution: [
      "Applied listing optimisation and dynamic pricing across 80+ holiday homes.",
      "Expanded channels across major OTAs and global B2B wholesale networks.",
      "Onboarded SilverDoor and AltoVita for corporate travel distribution.",
    ],
    technology: [
      "PriceLabs",
      "SiteMinder",
      "Booking.com",
      "Airbnb",
      "Expedia",
      "Agoda",
      "Hotelbeds",
      "WebBeds",
      "Amadeus",
      "Guesty",
    ],
    results: [
      "Portfolio occupancy lifted from 68% to 79%.",
      "Direct bookings grew from 5% to 16% of total bookings.",
      "Direct booking revenue increased from AED 40,000 to AED 160,000 per month.",
      "OTA share of bookings reduced from 95% to 84%.",
      "Corporate distribution expanded into networks serving Fortune 500 organisations.",
    ],
    metrics: [
      { label: "Occupancy", from: "68%", to: "79%" },
      { label: "Direct bookings", from: "5%", to: "16%" },
      { label: "Direct revenue / month", from: "AED 40K", to: "AED 160K" },
      { label: "OTA dependence", from: "95%", to: "84%" },
    ],
    timeline: [
      { phase: "Baseline", detail: "68% occupancy, 95% OTA-dependent." },
      { phase: "Optimise", detail: "Listing optimisation and dynamic pricing across 80+ homes." },
      { phase: "Rebalance", detail: "Direct channel grown to 16% of bookings." },
      { phase: "Expand", detail: "Corporate distribution via SilverDoor and AltoVita." },
    ],
    learnings: [
      "Direct bookings do not replace OTA volume — they change its margin. Reducing OTA share from 95% to 84% quadrupled direct revenue without shrinking the business.",
      "Dynamic pricing and listing quality compound: both feed channel ranking, which feeds occupancy.",
    ],
    related: ["holiday-home-distribution", "commercial-growth-strategy", "durrani-group-growth"],
  },
];

export const projectsBySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));

export function getProject(slug: string): Project | undefined {
  return projectsBySlug[slug];
}

export function getRelated(slug: string): Project[] {
  const project = projectsBySlug[slug];
  if (!project) return [];
  return project.related
    .map((s) => projectsBySlug[s])
    .filter((p): p is Project => Boolean(p));
}
