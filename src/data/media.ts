/**
 * MEDIA CONFLICT RULE — implementation.
 *
 * The final CV is authoritative for all factual content. Portfolio media is
 * authoritative only as visual evidence of creative work, campaign execution,
 * website work, social-media management, OTA work and design capability.
 *
 * Conflicting embedded text is never copied into site copy and never treated
 * as verified. Assets with unresolved factual, ownership, privacy or brand
 * conflicts carry `publish: false` and are excluded from every surface.
 *
 * Dashboard/figure imagery is never edited to manufacture agreement with the
 * CV — such assets are simply withheld.
 */

export type MediaCategory =
  | "Portrait"
  | "Campaign Creative"
  | "Social Media"
  | "Website & Digital"
  | "OTA & Listings"
  | "Advertising Results"
  | "Design Capability";

export type MediaSourceType =
  | "Portfolio PDF — original photograph"
  | "Portfolio PDF — campaign creative"
  | "Portfolio PDF — website screenshot"
  | "Portfolio PDF — infographic"
  | "Portfolio PDF — third-party design sample";

export interface MediaAsset {
  id: string;
  src: string;
  title: string;
  category: MediaCategory;
  /** Employer/client, only where the CV supports the connection. */
  company: string | null;
  approximatePeriod: string | null;
  sourceType: MediaSourceType;
  purpose: string;
  /** What this asset legitimately evidences. Never a metric claim. */
  verifiedClaims: string[];
  /** Text baked into the image that conflicts with the final CV. */
  conflictingEmbeddedText: string[];
  remediation: string;
  caption: string;
  /** False when factual, ownership, privacy or brand conflicts are unresolved. */
  publish: boolean;
}

export const mediaAssets: MediaAsset[] = [
  {
    id: "portrait",
    src: "media/portrait.png",
    title: "Professional portrait",
    category: "Portrait",
    company: null,
    approximatePeriod: null,
    sourceType: "Portfolio PDF — original photograph",
    purpose: "Hero subject and contact portrait.",
    verifiedClaims: ["Portrait of Anika Mehendiratta, confirmed by the portfolio owner."],
    conflictingEmbeddedText: [],
    remediation: "None required.",
    caption: "Anika Mehendiratta — Dubai, United Arab Emirates",
    publish: true,
  },
  {
    id: "durrani-skyline",
    src: "media/durrani-holiday-homes-skyline.jpg",
    title: "Durrani Holiday Homes — Dubai skyline booking banner",
    category: "Campaign Creative",
    company: "Durrani Group (Durrani Holiday Homes)",
    approximatePeriod: "2025–2026",
    sourceType: "Portfolio PDF — campaign creative",
    purpose:
      "Evidence of direct-booking campaign creative produced for the Durrani Holiday Homes brand.",
    verifiedClaims: [
      "Direct-booking campaign creative for a company named in the final CV.",
      "Demonstrates brand-led creative execution for holiday-home distribution.",
    ],
    conflictingEmbeddedText: [],
    remediation: "None required — no figures or claims embedded in the asset.",
    caption:
      "Durrani Holiday Homes — direct booking campaign creative. Durrani Group, 2025–2026.",
    publish: true,
  },
  {
    id: "durrani-pool",
    src: "media/durrani-holiday-homes-pool.jpg",
    title: "Durrani Holiday Homes — poolside lifestyle banner",
    category: "Campaign Creative",
    company: "Durrani Group (Durrani Holiday Homes)",
    approximatePeriod: "2025–2026",
    sourceType: "Portfolio PDF — campaign creative",
    purpose: "Evidence of lifestyle campaign creative for holiday-home direct bookings.",
    verifiedClaims: [
      "Lifestyle campaign creative for a company named in the final CV.",
    ],
    conflictingEmbeddedText: [],
    remediation: "None required.",
    caption:
      "Durrani Holiday Homes — lifestyle booking creative. Durrani Group, 2025–2026.",
    publish: true,
  },
  {
    id: "durrani-social-02",
    src: "media/durrani-holiday-homes-02.jpg",
    title: "Durrani Holiday Homes — social booking creative",
    category: "Social Media",
    company: "Durrani Group (Durrani Holiday Homes)",
    approximatePeriod: "2025–2026",
    sourceType: "Portfolio PDF — campaign creative",
    purpose: "Evidence of social-media creative supporting the direct booking channel.",
    verifiedClaims: ["Social campaign creative for a company named in the final CV."],
    conflictingEmbeddedText: [],
    remediation: "None required.",
    caption: "Durrani Holiday Homes — social booking creative. Durrani Group, 2025–2026.",
    publish: true,
  },
  {
    id: "durrani-social-04",
    src: "media/durrani-holiday-homes-04.jpg",
    title: "Durrani Holiday Homes — social booking creative",
    category: "Social Media",
    company: "Durrani Group (Durrani Holiday Homes)",
    approximatePeriod: "2025–2026",
    sourceType: "Portfolio PDF — campaign creative",
    purpose: "Evidence of social-media creative supporting the direct booking channel.",
    verifiedClaims: ["Social campaign creative for a company named in the final CV."],
    conflictingEmbeddedText: [],
    remediation: "None required.",
    caption: "Durrani Holiday Homes — social booking creative. Durrani Group, 2025–2026.",
    publish: true,
  },

  /* ------------------------------------------------------------------ *
   * WITHHELD — publish: false. Retained here as an auditable record of  *
   * what was reviewed and why it was excluded. Never rendered.          *
   * ------------------------------------------------------------------ */
  {
    id: "key-achievements-infographic",
    src: "",
    title: "“My Key Achievements” infographic",
    category: "Advertising Results",
    company: null,
    approximatePeriod: null,
    sourceType: "Portfolio PDF — infographic",
    purpose: "Would have illustrated headline commercial outcomes.",
    verifiedClaims: [],
    conflictingEmbeddedText: [
      "“5,226+ Qualified leads” — final CV states 190 qualified leads per month and 2,200+ Ramadan campaign inquiries.",
      "“5M+ campaign reach” — final CV states 1M+ reach.",
      "“37+ B2B & 100+ B2C distribution channels” — not present in the final CV.",
    ],
    remediation:
      "Cannot be cropped without destroying the asset, and editing the figures would manufacture false agreement with the CV. Withheld. Verified outcome metrics are presented as structured text sourced from the final CV instead.",
    caption: "",
    publish: false,
  },
  {
    id: "ai-automation-infographic",
    src: "",
    title: "“AI & Automation” tools infographic",
    category: "Design Capability",
    company: null,
    approximatePeriod: null,
    sourceType: "Portfolio PDF — infographic",
    purpose: "Would have illustrated the AI and automation toolset.",
    verifiedClaims: [],
    conflictingEmbeddedText: [
      "“Hands-on Experience with 50+ AI Productivity & Marketing Tools” — not present in the final CV.",
      "Tool names are corrupted: “h8n” (n8n), “Gernini” (Gemini), “Gitifub” / “GitHub Copliat” (GitHub Copilot), “Midjournay”, “cunson”.",
    ],
    remediation:
      "Corrupted brand names would misrepresent third-party trademarks and the tool count is unsupported. Withheld; the tools list is rendered as structured text from the final CV.",
    caption: "",
    publish: false,
  },
  {
    id: "nestovia-website",
    src: "",
    title: "Nestovia Holiday Homes website screenshot",
    category: "Website & Digital",
    company: null,
    approximatePeriod: null,
    sourceType: "Portfolio PDF — website screenshot",
    purpose: "Would have evidenced website and digital project work.",
    verifiedClaims: [],
    conflictingEmbeddedText: [
      "“99% Dubai occupancy” — final CV states portfolio occupancy of 79%.",
      "“50 apartments worldwide” — final CV states 80+ holiday homes.",
      "Nestovia Holiday Homes is not named anywhere in the final CV, so ownership and affiliation cannot be verified.",
    ],
    remediation:
      "Rule 6 and Rule 8: brand connection unverifiable from the CV, and embedded figures conflict. Withheld pending confirmation of the working relationship.",
    caption: "",
    publish: false,
  },
  {
    id: "third-party-design-grid",
    src: "",
    title: "Graphic design sample grid",
    category: "Design Capability",
    company: null,
    approximatePeriod: null,
    sourceType: "Portfolio PDF — third-party design sample",
    purpose: "Would have evidenced graphic design capability.",
    verifiedClaims: [],
    conflictingEmbeddedText: [
      "Brands shown — Cambridge Chapter, Ameer-e-Hamza (Karachi), LearningPro, Gravity, Jakwani — appear nowhere in the final CV.",
      "Content includes MERN-stack development course creative, unrelated to the CV's marketing scope.",
    ],
    remediation:
      "Rule 8: origin and relevance cannot be verified from the final CV. Withheld pending confirmation that this is Anika's own work.",
    caption: "",
    publish: false,
  },
];

/** The only list any UI surface may render. */
export const publishedMedia = mediaAssets.filter((m) => m.publish);

export const withheldMedia = mediaAssets.filter((m) => !m.publish);

export function mediaById(id: string): MediaAsset | undefined {
  return publishedMedia.find((m) => m.id === id);
}

export const publishedByCategory = publishedMedia
  .filter((m) => m.category !== "Portrait")
  .reduce<Record<string, MediaAsset[]>>((acc, m) => {
    (acc[m.category] ||= []).push(m);
    return acc;
  }, {});
