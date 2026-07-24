/**
 * Domain models.
 *
 * FACTS come from `Anika_Mehendiratta_CV_Final.docx` (authoritative).
 * MEDIA comes from the uploaded portfolio PDF.
 * Where the two disagree, the CV wins — see README "Content integrity".
 */

export type PersonaId =
  | "recruiter"
  | "hospitality-commercial"
  | "growth-marketing"
  | "business-partner";

export interface Persona {
  id: PersonaId;
  name: string;
  /** Short line under the avatar on the Who's Watching screen. */
  blurb: string;
  /** Two-tone avatar gradient. */
  avatar: [string, string];
  /** Background image for this persona's home screen. */
  background: string;
  /** Persona-specific hero copy. Reframes CV facts; adds none. */
  heroKicker: string;
  heroLine: string;
  /** Row ids, in the order this persona should see them. */
  rowOrder: string[];
}

export interface ProfileBanner {
  name: string;
  primaryPositioning: string;
  secondaryPositioning: string;
  location: string;
  summary: string;
  portrait: string;
  resumeUrl: string;
  linkedinUrl: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  startYear: number;
  location: string;
  /** Sub-companies / properties, where the CV lists them. */
  entities?: string[];
  entityLabel?: string;
  summary: string;
  current?: boolean;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
  impact: string[];
}

export interface Achievement {
  id: string;
  label: string;
  from?: string;
  to?: string;
  value?: string;
  unit: string;
  detail: string;
  category: AchievementCategory;
}

export type AchievementCategory =
  | "revenue"
  | "distribution"
  | "acquisition"
  | "operations"
  | "leadership"
  | "campaign";

export interface CaseStudy {
  id: string;
  title: string;
  category: string;
  company: string;
  period: string;
  /** Business context. */
  context: string;
  challenge: string;
  responsibilities: string[];
  strategy: string[];
  channels: string[];
  /** Verified results — CV wording. */
  results: string[];
  metrics: { label: string; from?: string; to?: string; value?: string }[];
  /** Path into /media, or null when no supporting visual exists. */
  visual: string | null;
  /** Where each fact came from, shown in the UI. */
  source: "Final CV" | "Final CV + portfolio media";
  poster: [string, string];
}

export interface SkillGroup {
  id: string;
  title: string;
  blurb: string;
  items: string[];
}

export interface ToolGroup {
  id: string;
  title: string;
  tools: { name: string; mark: string }[];
}

export interface Certification {
  name: string;
  issuer: string;
  status: "Completed" | "In Progress";
  note?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export interface Language {
  name: string;
  level: string;
}

export interface Contact {
  name: string;
  location: string;
  phone: string;
  phoneHref: string;
  email: string;
  linkedin: string;
  linkedinUrl: string;
  relocation: string;
  resumeUrl: string;
}

export interface CreativeAsset {
  id: string;
  src: string;
  caption: string;
  category: CreativeCategory;
}

export type CreativeCategory =
  | "Social Media"
  | "Campaign Creative"
  | "Website & Digital"
  | "OTA & Listings"
  | "Photography"
  | "Advertising Results";

export interface RowDefinition {
  id: string;
  title: string;
  kind:
    | "caseStudies"
    | "experience"
    | "achievements"
    | "skills"
    | "tools"
    | "certifications"
    | "education"
    | "creative"
    | "links";
  /** Optional explicit item ids, in order. */
  items?: string[];
  href?: string;
}

/** Async data envelope used by every query hook. */
export interface QueryState<T> {
  data: T;
  loading: boolean;
  error: string | null;
  /** True when Supabase was unreachable/empty and bundled data is showing. */
  usingFallback: boolean;
}
