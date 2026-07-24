import type { Season } from "@/types";

/**
 * Professional experience rendered as Netflix "seasons".
 * Season 1 is the earliest role; Season 5 is current.
 * Every bullet below is taken from the CV's Professional Experience section.
 */
export const seasons: Season[] = [
  {
    season: 1,
    slug: "marketing-monkey",
    company: "Marketing Monkey",
    role: "Co-Founder",
    period: "Jun 2019 – Jun 2022",
    startYear: 2019,
    location: "India",
    logline:
      "Co-founded a marketing start-up during the pandemic, building the prototype for market validation while running operations, marketing, and HR.",
    episodes: [
      {
        number: 1,
        kind: "Responsibilities",
        title: "Founding Operations",
        runtime: "3 yrs",
        points: [
          "Built the prototype for market validation and managed operations, marketing, and HR.",
          "Led a small team delivering social media marketing for clients, owning client relationships end to end.",
        ],
      },
      {
        number: 2,
        kind: "Achievements",
        title: "Zero to Client Book",
        runtime: "3 yrs",
        points: [
          "Co-founded a marketing start-up during the pandemic and took it from prototype to serving clients.",
        ],
      },
      {
        number: 3,
        kind: "Technologies",
        title: "The Toolkit",
        runtime: "Stack",
        points: ["Social media marketing", "Client relationship management"],
      },
      {
        number: 4,
        kind: "Business Impact",
        title: "Commercial Outcome",
        runtime: "Impact",
        points: [
          "Established an operating marketing business with an end-to-end client delivery model during a period of severe market disruption.",
        ],
      },
    ],
  },
  {
    season: 2,
    slug: "hystay-living",
    company: "Hystay Living",
    role: "Sales & Marketing Executive",
    period: "Jun 2022 – May 2023",
    startYear: 2022,
    location: "India",
    logline:
      "Grew revenue and market share through strategic sales planning and corporate, travel-trade, airline, and government business development.",
    episodes: [
      {
        number: 1,
        kind: "Responsibilities",
        title: "Sales Plan & Pipeline",
        runtime: "1 yr",
        points: [
          "Implemented strategic sales plans to grow revenue and market share.",
          "Developed new business through outreach to corporate clients, travel agencies, airlines, and government accounts.",
        ],
      },
      {
        number: 2,
        kind: "Achievements",
        title: "Dual-Track Execution",
        runtime: "1 yr",
        points: [
          "Ran Google Ads and social media channels alongside the sales role.",
          "Used market and competitor analysis to sharpen pricing and sales strategy.",
        ],
      },
      {
        number: 3,
        kind: "Technologies",
        title: "The Toolkit",
        runtime: "Stack",
        points: ["Google Ads", "Social media channels", "Market & competitor analysis"],
      },
      {
        number: 4,
        kind: "Business Impact",
        title: "Commercial Outcome",
        runtime: "Impact",
        points: [
          "Grew revenue and market share while opening corporate, travel agency, airline, and government account channels.",
        ],
      },
    ],
  },
  {
    season: 3,
    slug: "vb-groups",
    company: "Vb Groups",
    role: "Digital Marketing Executive",
    period: "Jul 2023 – Sep 2024",
    startYear: 2023,
    location: "United Arab Emirates",
    logline:
      "Owned Google Ads end to end — strategy, copywriting, and ROI tracking — alongside content, branding, SEO, and social.",
    episodes: [
      {
        number: 1,
        kind: "Responsibilities",
        title: "Paid Search Ownership",
        runtime: "1 yr 3 mo",
        points: [
          "Managed Google Ads campaigns end to end — strategy, copywriting, and ROI tracking.",
          "Ran content strategy, branding, SEO, and social media campaigns.",
        ],
      },
      {
        number: 2,
        kind: "Achievements",
        title: "Reporting That Moved Budget",
        runtime: "1 yr 3 mo",
        points: [
          "Produced performance reporting that guided budget and creative decisions.",
          "Applied a data-driven approach to improve engagement and sales metrics.",
        ],
      },
      {
        number: 3,
        kind: "Technologies",
        title: "The Toolkit",
        runtime: "Stack",
        points: ["Google Ads", "SEO", "Content strategy", "Branding", "Social media"],
      },
      {
        number: 4,
        kind: "Business Impact",
        title: "Commercial Outcome",
        runtime: "Impact",
        points: [
          "Improved engagement and sales metrics through a data-driven approach to paid and organic channels.",
        ],
      },
    ],
  },
  {
    season: 4,
    slug: "sharjah-national-hotels",
    company: "Sharjah National Hotels",
    role: "Group Marketing Coordinator",
    period: "Oct 2024 – Nov 2025",
    startYear: 2024,
    location: "Sharjah, UAE",
    brands: [
      "Oceanic Khorfakkan Resort & Spa",
      "Marbella Resort",
      "Hotel Holiday International",
      "Nozol Al Rayaheen",
    ],
    logline:
      "Led the group's Ramadan digital campaign to 2,200+ inquiries and ran always-on digital across four properties.",
    episodes: [
      {
        number: 1,
        kind: "Responsibilities",
        title: "Four Properties, One Engine",
        runtime: "1 yr 2 mo",
        points: [
          "Executed digital and social media strategy across four properties.",
          "Ran always-on Meta, Google, and email campaigns to grow visibility, engagement, and direct bookings.",
        ],
      },
      {
        number: 2,
        kind: "Achievements",
        title: "The Ramadan Campaign",
        runtime: "Seasonal",
        points: [
          "Led the strategy and execution of the group's Ramadan digital campaign, generating 2,200+ customer inquiries.",
          "Set a new benchmark for the group's seasonal lead-generation performance.",
          "Activated 15+ regional influencers and UGC campaigns generating 1M+ reach and 500K+ video views.",
          "Negotiated co-marketing partnerships with Zomato, Sharaf DG, TravelPass, and Travel Trends Magazine.",
        ],
      },
      {
        number: 3,
        kind: "Technologies",
        title: "The Toolkit",
        runtime: "Stack",
        points: [
          "Meta Ads",
          "Google Ads",
          "Email marketing",
          "Influencer & UGC activation",
          "Co-marketing partnerships",
        ],
      },
      {
        number: 4,
        kind: "Business Impact",
        title: "Commercial Outcome",
        runtime: "Impact",
        points: [
          "2,200+ customer inquiries from a single seasonal campaign — a new group benchmark.",
          "1M+ reach and 500K+ video views from influencer and UGC activation.",
        ],
      },
    ],
  },
  {
    season: 5,
    slug: "durrani-group",
    company: "Durrani Group",
    role: "Cluster Marketing Executive & OTA Manager",
    period: "Nov 2025 – Present",
    startYear: 2025,
    location: "Dubai, UAE",
    current: true,
    brands: [
      "Durrani Holiday Homes",
      "Tycoon Real Estate",
      "Tycoon Construction",
      "Fleetjet Transportation",
    ],
    logline:
      "Acting Marketing Manager responsible for commercial marketing, OTA distribution, and revenue growth across four companies, leading a nine-member cross-functional team.",
    episodes: [
      {
        number: 1,
        kind: "Responsibilities",
        title: "Leadership",
        runtime: "Ongoing",
        points: [
          "Manage the nine-member marketing, OTA, reservations, and content team, allocating workloads and campaign priorities and approving campaign launches in the marketing lead's absence.",
        ],
      },
      {
        number: 2,
        kind: "Responsibilities",
        title: "Commercial",
        runtime: "Ongoing",
        points: [
          "Own paid media strategy across Google Ads (Search, Demand Gen) and Meta for four business units.",
          "Plan monthly and quarterly budget allocation and optimise spend through continuous testing and conversion-focused campaign management.",
        ],
      },
      {
        number: 3,
        kind: "Responsibilities",
        title: "Distribution",
        runtime: "Ongoing",
        points: [
          "Manage OTA distribution for 80+ holiday homes across major OTAs and global B2B wholesale networks (Booking.com, Airbnb, Expedia, Agoda, Hotelbeds, WebBeds, Dnata, Amadeus).",
          "Ensure rate parity, availability, and listing optimisation.",
        ],
      },
      {
        number: 4,
        kind: "Responsibilities",
        title: "Marketing & Reporting",
        runtime: "Ongoing",
        points: [
          "Coordinate marketing, reservations, housekeeping, and operations across four business units, managing external agencies and creative vendors delivering 30+ campaigns annually.",
          "Present monthly commercial and marketing performance reports to senior leadership, covering ROI, occupancy trends, lead generation, and strategic recommendations.",
        ],
      },
      {
        number: 5,
        kind: "Achievements",
        title: "The Numbers",
        runtime: "Impact",
        points: [
          "Lifted portfolio occupancy from 68% to 79% through listing optimisation, dynamic pricing, and channel expansion.",
          "Grew direct bookings from 5% to 16% of total bookings, increasing direct booking revenue from AED 40,000 to AED 160,000 per month and reducing OTA commission dependence (OTA share down from 95% to 84%).",
          "Increased qualified leads from 46 to 190 per month while cutting cost per lead from AED 48 to AED 19 — an estimated 4x+ blended return on ad spend.",
          "Cut weekly campaign reporting from 4–5 hours to 20–30 minutes by implementing AI-assisted reporting and workflow automation (n8n, Claude, Gemini).",
          "Expanded corporate distribution by onboarding SilverDoor and AltoVita, providing access to global corporate travel networks serving Fortune 500 organisations.",
        ],
      },
      {
        number: 6,
        kind: "Technologies",
        title: "The Toolkit",
        runtime: "Stack",
        points: [
          "Google Ads (Search, Demand Gen)",
          "Meta Ads Manager",
          "Booking.com, Airbnb, Expedia, Agoda extranets",
          "Hotelbeds, WebBeds, Dnata, Amadeus",
          "n8n, Claude, Gemini",
        ],
      },
      {
        number: 7,
        kind: "Business Impact",
        title: "Commercial Outcome",
        runtime: "Impact",
        points: [
          "4x direct booking revenue and an 11-point occupancy lift across an 80+ property portfolio.",
          "OTA commission dependence reduced from 95% to 84% of bookings.",
          "Corporate travel distribution expanded into networks serving Fortune 500 organisations.",
        ],
      },
    ],
  },
];

export const seasonsBySlug = Object.fromEntries(seasons.map((s) => [s.slug, s]));

/** Newest first — used for the "Career Highlights" row and the experience page hero. */
export const seasonsDesc = [...seasons].sort((a, b) => b.season - a.season);
