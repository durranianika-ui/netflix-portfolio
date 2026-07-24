/**
 * Domain models for the portfolio.
 *
 * Every value that populates these models comes from
 * `Anika_Mehendiratta_CV_Final.docx`. Nothing is invented.
 */

export type Profile = {
  name: string;
  firstName: string;
  headline: string[];
  location: string;
  phone: string;
  phoneHref: string;
  email: string;
  linkedin: string;
  linkedinUrl: string;
  relocation: string;
  summary: string;
  resumePath: string;
  /** Drop a real portrait at this path to replace the monogram avatar. */
  portraitPath: string;
};

export type Metric = {
  id: string;
  /** Big animated value, e.g. "4x" or "79". */
  value: number;
  prefix?: string;
  suffix?: string;
  /** Rendered as "from → to" beneath the counter when present. */
  from?: string;
  to?: string;
  label: string;
  note?: string;
  decimals?: number;
};

export type Episode = {
  number: number;
  title: string;
  /** "Responsibilities" | "Achievements" | "Technologies" | "Business Impact" */
  kind: EpisodeKind;
  runtime: string;
  points: string[];
};

export type EpisodeKind =
  | "Responsibilities"
  | "Achievements"
  | "Technologies"
  | "Business Impact";

export type Season = {
  season: number;
  slug: string;
  company: string;
  role: string;
  period: string;
  startYear: number;
  location: string;
  /** Sub-brands / properties under the employer, where the CV lists them. */
  brands?: string[];
  logline: string;
  current?: boolean;
  episodes: Episode[];
};

export type ProjectMetric = {
  label: string;
  from?: string;
  to?: string;
  value?: string;
};

export type TimelineEntry = {
  phase: string;
  detail: string;
};

export type Project = {
  slug: string;
  title: string;
  /** Netflix-style category line under the title. */
  category: string;
  year: string;
  company: string;
  maturityRating: string;
  runtime: string;
  tagline: string;
  overview: string;
  challenge: string;
  strategy: string[];
  execution: string[];
  technology: string[];
  results: string[];
  metrics: ProjectMetric[];
  timeline: TimelineEntry[];
  learnings: string[];
  /** Slugs of related projects. */
  related: string[];
  /** Two-tone poster gradient (from, to). */
  palette: [string, string];
};

export type SkillGroup = {
  id: string;
  title: string;
  blurb: string;
  items: string[];
};

export type Tool = {
  name: string;
  category: ToolCategory;
  /** Two-letter monogram used in the logo wall tile. */
  mark: string;
};

export type ToolCategory =
  | "Performance Marketing"
  | "Analytics"
  | "OTA & Distribution"
  | "CRM"
  | "AI & Automation"
  | "Design & Video"
  | "Project Management & PMS";

export type Certification = {
  name: string;
  issuer: string;
  status: "Completed" | "In Progress";
  note?: string;
};

export type RowDefinition = {
  id: string;
  title: string;
  kind: "projects" | "seasons" | "skills" | "certifications" | "tools" | "metrics";
  /** Optional filter — slugs or ids to include, in order. */
  items?: string[];
  href?: string;
};
