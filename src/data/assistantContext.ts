import { professionalSummary, careerHighlights } from "./profile";
import { experience } from "./experience";
import { achievements } from "./achievements";
import { caseStudies } from "./caseStudies";
import { coreCompetencies } from "./skills";
import { toolGroups } from "./tools";
import { certifications } from "./certifications";
import { education, languages, additionalInformation } from "./education";
import { contact } from "./contact";

export interface AssistantSection {
  topic: string;
  content: string;
}

/**
 * The ONLY knowledge the assistant may use — every line derives from the
 * final CV. The same builder feeds the Edge Function prompt and the offline
 * matcher, so both are grounded in identical, approved material.
 */
export function buildAssistantContext(): AssistantSection[] {
  return [
    {
      topic: "Professional summary",
      content: professionalSummary,
    },
    {
      topic: "Career highlights and commercial growth",
      content: careerHighlights.join("\n"),
    },
    {
      topic: "Verified metrics and results",
      content: achievements
        .map((a) =>
          a.from && a.to
            ? `${a.label}: ${a.from} → ${a.to} (${a.unit}). ${a.detail}`
            : `${a.label}: ${a.value} ${a.unit}. ${a.detail}`,
        )
        .join("\n"),
    },
    {
      topic: "Employment history and leadership experience",
      content: experience
        .map(
          (e) =>
            `${e.role}, ${e.company} (${e.period}, ${e.location}). ${e.summary}` +
            (e.entities ? ` ${e.entityLabel}: ${e.entities.join(", ")}.` : "") +
            ` Achievements: ${e.achievements.join(" ")}`,
        )
        .join("\n\n"),
    },
    {
      topic: "OTA distribution and hospitality platforms",
      content:
        "Managed OTA distribution for 80+ holiday homes across Booking.com, Airbnb, Expedia, Agoda, Trip.com, Hotelbeds, WebBeds, Dnata and Amadeus, ensuring rate parity, availability and listing optimisation. Expanded corporate distribution by onboarding SilverDoor and AltoVita, providing access to global corporate travel networks serving Fortune 500 organisations. Portfolio occupancy lifted from 68% to 79%. OTA share of bookings reduced from 95% to 84%. Hospitality and PMS tools: Guesty, Hostaway, Hostify, PriceLabs, SiteMinder, Oracle OPERA, Micros.",
    },
    {
      topic: "Paid media and performance marketing results",
      content:
        "Owns paid media strategy across Google Ads (Search, Demand Gen) and Meta for four business units. Increased qualified leads from 46 to 190 per month while cutting cost per lead from AED 48 to AED 19 — an estimated 4x+ blended return on ad spend. Led the Sharjah National Hotels Ramadan digital campaign generating 2,200+ customer inquiries. Activated 15+ regional influencers and UGC campaigns generating 1M+ reach and 500K+ video views.",
    },
    {
      topic: "AI automation and marketing operations",
      content:
        "Cut weekly campaign reporting from 4–5 hours to 20–30 minutes — a 90% reduction — by implementing AI-assisted reporting and workflow automation using n8n, Claude and Gemini. Applies AI content operations and prompt engineering to campaign production. Coordinates 30+ campaigns annually across four business units with external agencies and creative vendors.",
    },
    {
      topic: "Case studies and projects",
      content: caseStudies
        .map((c) => `${c.title} (${c.company}, ${c.period}): ${c.results.join(" ")}`)
        .join("\n"),
    },
    {
      topic: "Skills and core competencies",
      content: coreCompetencies
        .map((s) => `${s.title}: ${s.items.join(", ")}`)
        .join("\n"),
    },
    {
      topic: "Tools and platforms",
      content: toolGroups
        .map((g) => `${g.title}: ${g.tools.map((t) => t.name).join(", ")}`)
        .join("\n"),
    },
    {
      topic: "Certifications",
      content: certifications
        .map((c) => `${c.issuer} — ${c.name} (${c.status}${c.note ? `, ${c.note}` : ""})`)
        .join("\n"),
    },
    {
      topic: "Education, languages and relocation",
      content:
        education
          .map((e) => `${e.degree}, ${e.institution}, ${e.location} (${e.period}).`)
          .join(" ") +
        ` Languages: ${languages.map((l) => `${l.name} (${l.level})`).join(", ")}. ` +
        additionalInformation.join(". ") +
        ". Anika is based in Dubai, United Arab Emirates and is open to relocation to the Netherlands and the European Union.",
    },
    {
      topic: "Contact details and availability",
      content: `Email: ${contact.email}. Phone: ${contact.phone}. LinkedIn: ${contact.linkedin}. Location: ${contact.location}. Open to relocation: ${contact.relocation}. Open to opportunities in the UAE and Europe.`,
    },
  ];
}

/** Flattened prompt block for the Edge Function. */
export function assistantContextText(): string {
  return buildAssistantContext()
    .map((s) => `## ${s.topic}\n${s.content}`)
    .join("\n\n");
}
