import type { Metric } from "@/types";

/**
 * Featured animated counters.
 * Source: CV — Career Highlights and the Durrani Group achievement block.
 */
export const featuredMetrics: Metric[] = [
  {
    id: "direct-revenue",
    value: 4,
    suffix: "x",
    label: "Direct booking revenue growth",
    from: "AED 40,000",
    to: "AED 160,000",
    note: "per month",
  },
  {
    id: "occupancy",
    value: 79,
    suffix: "%",
    label: "Portfolio occupancy",
    from: "68%",
    to: "79%",
    note: "across 80+ holiday homes",
  },
  {
    id: "cpl",
    value: 19,
    prefix: "AED ",
    label: "Cost per lead",
    from: "AED 48",
    to: "AED 19",
    note: "a 60% reduction",
  },
  {
    id: "leads",
    value: 190,
    label: "Qualified leads per month",
    from: "46",
    to: "190",
    note: "monthly qualified leads",
  },
  {
    id: "reporting",
    value: 90,
    suffix: "%",
    label: "Reduction in reporting time",
    from: "4–5 hours",
    to: "20–30 minutes",
    note: "weekly campaign reporting",
  },
  {
    id: "homes",
    value: 80,
    suffix: "+",
    label: "Holiday homes managed",
    note: "OTA distribution portfolio",
  },
  {
    id: "companies",
    value: 4,
    label: "Companies managed",
    note: "Durrani Group business units",
  },
  {
    id: "team",
    value: 9,
    label: "Team members led",
    note: "cross-functional marketing team",
  },
];

/**
 * Career Highlights dashboard — before/after pairs.
 * Source: CV — Career Highlights + Durrani Group achievements.
 */
export const highlightDeltas = [
  {
    id: "direct-booking-revenue",
    label: "Direct booking revenue",
    from: "AED 40K",
    to: "AED 160K",
    unit: "per month",
    fromValue: 40,
    toValue: 160,
    detail:
      "Grew direct bookings from 5% to 16% of total bookings, reducing OTA commission dependence (OTA share down from 95% to 84%).",
  },
  {
    id: "occupancy",
    label: "Portfolio occupancy",
    from: "68%",
    to: "79%",
    unit: "across 80+ holiday homes",
    fromValue: 68,
    toValue: 79,
    detail:
      "Lifted through listing optimisation, dynamic pricing, and channel expansion.",
  },
  {
    id: "lead-cost",
    label: "Cost per lead",
    from: "AED 48",
    to: "AED 19",
    unit: "60% reduction",
    fromValue: 48,
    toValue: 19,
    detail:
      "Achieved while simultaneously scaling qualified lead volume — an estimated 4x+ blended return on ad spend.",
  },
  {
    id: "qualified-leads",
    label: "Qualified leads",
    from: "46",
    to: "190",
    unit: "per month",
    fromValue: 46,
    toValue: 190,
    detail:
      "Conversion-focused campaign management across Google Ads (Search, Demand Gen) and Meta.",
  },
  {
    id: "reporting",
    label: "Weekly reporting",
    from: "4–5 hours",
    to: "20–30 minutes",
    unit: "90% reduction",
    fromValue: 270,
    toValue: 25,
    detail:
      "Implemented AI-assisted reporting and workflow automation using n8n, Claude, and Gemini.",
  },
];
