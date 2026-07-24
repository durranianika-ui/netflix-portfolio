import type { Profile } from "@/types";

/** Source: CV header + Professional Summary. */
export const profile: Profile = {
  name: "ANIKA MEHENDIRATTA",
  firstName: "Anika",
  headline: [
    "Growth, Revenue & Commercial Marketing",
    "OTA Distribution",
    "CRM & AI Marketing Operations",
  ],
  location: "Dubai, United Arab Emirates",
  phone: "+971 58 920 1927",
  phoneHref: "+971589201927",
  email: "anikamehendiratta02@gmail.com",
  linkedin: "linkedin.com/in/anika-mehendiratta",
  linkedinUrl: "https://linkedin.com/in/anika-mehendiratta",
  relocation: "Netherlands / European Union",
  summary:
    "Growth, Revenue and Commercial Marketing Leader with experience scaling hospitality, travel, holiday-home, and real estate businesses across the UAE. Specialises in paid customer acquisition, demand generation, OTA distribution, CRM and lifecycle automation, revenue optimisation, and AI-enabled marketing operations. Experienced in managing multi-brand portfolios, leading cross-functional teams, and driving measurable commercial growth.",
  resumePath: "/resume/Anika_Mehendiratta_CV.docx",
  portraitPath: "/images/portrait.jpg",
};

/** Source: CV — Education, Languages & Additional Information. */
export const education = {
  degree: "Bachelor's Degree in Tourism Studies",
  institution: "Indira Gandhi National Open University (IGNOU)",
  location: "New Delhi, India",
  period: "2018 – 2022",
};

export const languages = [
  { name: "English", level: "Fluent" },
  { name: "Hindi", level: "Native" },
  { name: "Punjabi", level: "Conversational" },
  { name: "Russian", level: "Basic" },
];

export const additional = ["UAE driving licence", "Open to relocation: Netherlands / EU"];

/** Source: CV — Career Highlights. Verbatim. */
export const careerHighlights: string[] = [
  "Increased direct booking revenue 4x (AED 40,000 → AED 160,000 per month)",
  "Lifted portfolio occupancy from 68% to 79% across 80+ holiday homes",
  "Reduced cost per lead by 60% (AED 48 → AED 19) while growing qualified leads from 46 to 190 per month",
  "Reduced weekly reporting time by 90% through AI workflow automation",
  "Led marketing operations across four companies with a nine-member cross-functional team",
  "Managed OTA distribution across Booking.com, Airbnb, Expedia, Agoda, Hotelbeds, WebBeds, and Amadeus",
];

/**
 * Source: CV — Durrani Group achievement,
 * "Expanded corporate distribution by onboarding SilverDoor and AltoVita",
 * plus the OTA / wholesale networks named under Distribution.
 */
export const corporateDistribution = [
  "SilverDoor",
  "AltoVita",
  "Hotelbeds",
  "WebBeds",
  "Dnata",
  "Amadeus",
];
