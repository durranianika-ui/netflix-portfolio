import type { Persona, PersonaId } from "@/types";

/**
 * Four viewing personas.
 *
 * A persona only ever REORDERS and REFRAMES verified CV content — it never
 * introduces a fact that is not in the CV. Hero copy below is drawn from the
 * CV's own summary, career highlights and role descriptions.
 */
export const personas: Persona[] = [
  {
    id: "recruiter",
    name: "Recruiter",
    blurb: "Summary, experience, certifications, resume",
    avatar: ["#e50914", "#4a0206"],
    background: "media/persona-recruiter.jpg",
    heroKicker: "Six years. Five companies. Two countries.",
    heroLine:
      "Growth, Revenue and Commercial Marketing Leader, currently acting Marketing Manager across four companies with a nine-member cross-functional team.",
    rowOrder: [
      "top-picks",
      "professional-experience",
      "commercial-growth",
      "leadership-operations",
      "certifications",
      "skills",
      "education-languages",
      "tools",
      "case-studies",
      "creative-social",
      "websites-digital",
      "ota-revenue",
      "performance-marketing",
      "crm-ai",
      "continue-exploring",
      "contact",
    ],
  },
  {
    id: "hospitality-commercial",
    name: "Hospitality & Commercial Leader",
    blurb: "OTA distribution, occupancy, direct bookings",
    avatar: ["#0ea5e9", "#082f49"],
    background: "media/persona-hospitality.jpg",
    heroKicker: "80+ holiday homes. Occupancy 68% → 79%.",
    heroLine:
      "OTA distribution across Booking.com, Airbnb, Expedia, Agoda, Hotelbeds, WebBeds, Dnata and Amadeus — with direct booking revenue grown from AED 40,000 to AED 160,000 per month.",
    rowOrder: [
      "top-picks",
      "ota-revenue",
      "commercial-growth",
      "case-studies",
      "professional-experience",
      "leadership-operations",
      "tools",
      "performance-marketing",
      "crm-ai",
      "skills",
      "creative-social",
      "websites-digital",
      "certifications",
      "education-languages",
      "continue-exploring",
      "contact",
    ],
  },
  {
    id: "growth-marketing",
    name: "Growth Marketing Team",
    blurb: "Google Ads, Meta, CPL, CRM, AI workflows",
    avatar: ["#a855f7", "#2e1065"],
    background: "media/persona-growth.jpg",
    heroKicker: "CPL AED 48 → AED 19. Leads 46 → 190 per month.",
    heroLine:
      "Paid media across Google Ads (Search, Demand Gen) and Meta for four business units, with AI-assisted reporting that cut weekly campaign reporting by 90%.",
    rowOrder: [
      "top-picks",
      "performance-marketing",
      "crm-ai",
      "case-studies",
      "commercial-growth",
      "creative-social",
      "tools",
      "skills",
      "professional-experience",
      "ota-revenue",
      "websites-digital",
      "certifications",
      "leadership-operations",
      "education-languages",
      "continue-exploring",
      "contact",
    ],
  },
  {
    id: "business-partner",
    name: "Business Partner",
    blurb: "Multi-brand leadership, B2B/B2C, partnerships",
    avatar: ["#f59e0b", "#451a03"],
    background: "media/persona-partner.jpg",
    heroKicker: "Four companies. Nine-member team. 30+ campaigns a year.",
    heroLine:
      "Commercial marketing, OTA distribution and revenue growth across Durrani Holiday Homes, Tycoon Real Estate, Tycoon Construction and Fleetjet Transportation.",
    rowOrder: [
      "top-picks",
      "leadership-operations",
      "commercial-growth",
      "professional-experience",
      "ota-revenue",
      "case-studies",
      "skills",
      "tools",
      "performance-marketing",
      "crm-ai",
      "certifications",
      "creative-social",
      "websites-digital",
      "education-languages",
      "continue-exploring",
      "contact",
    ],
  },
];

export const personasById = personas.reduce<Record<string, Persona>>((acc, p) => {
  acc[p.id] = p;
  return acc;
}, {});

export const DEFAULT_PERSONA: PersonaId = "recruiter";

export function getPersona(id: string | undefined): Persona {
  return (id && personasById[id]) || personasById[DEFAULT_PERSONA];
}
