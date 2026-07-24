/**
 * Database types.
 *
 * Hand-maintained to match `supabase/migrations`. Regenerate any time with:
 *   supabase gen types typescript --project-id <ref> > src/lib/database.types.ts
 */

export interface BaseRow {
  id: string;
  sort_order: number;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProfileBannerRow extends BaseRow {
  name: string;
  primary_positioning: string;
  secondary_positioning: string;
  location: string;
  summary: string;
  portrait_path: string;
  resume_path: string;
  linkedin_url: string;
}

export interface PersonaRow extends BaseRow {
  slug: string;
  name: string;
  blurb: string;
  avatar_from: string;
  avatar_to: string;
  background_path: string | null;
  hero_kicker: string;
  hero_line: string;
  row_order: string[];
}

export interface NavigationItemRow extends BaseRow {
  label: string;
  path: string;
}

export interface HomepageRowRow extends BaseRow {
  slug: string;
  title: string;
  kind: string;
  item_ids: string[] | null;
  href: string | null;
}

export interface ExperienceRow extends BaseRow {
  slug: string;
  company: string;
  role: string;
  period: string;
  start_year: number;
  location: string;
  entity_label: string | null;
  entities: string[] | null;
  summary: string;
  is_current: boolean;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
  impact: string[];
}

export interface AchievementRow extends BaseRow {
  slug: string;
  label: string;
  value_from: string | null;
  value_to: string | null;
  value_single: string | null;
  unit: string;
  detail: string;
  category: string;
}

export interface CaseStudyRow extends BaseRow {
  slug: string;
  title: string;
  category: string;
  company: string;
  period: string;
  context: string;
  challenge: string;
  responsibilities: string[];
  strategy: string[];
  channels: string[];
  results: string[];
  metrics: { label: string; from?: string; to?: string; value?: string }[];
  visual_path: string | null;
  source: string;
  poster_from: string;
  poster_to: string;
}

export interface SkillGroupRow extends BaseRow {
  slug: string;
  title: string;
  blurb: string;
  items: string[];
}

export interface ToolGroupRow extends BaseRow {
  slug: string;
  title: string;
  tools: { name: string; mark: string }[];
}

export interface CertificationRow extends BaseRow {
  name: string;
  issuer: string;
  status: string;
  note: string | null;
}

export interface EducationRow extends BaseRow {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export interface LanguageRow extends BaseRow {
  name: string;
  level: string;
}

export interface CreativeAssetRow extends BaseRow {
  slug: string;
  src_path: string;
  title: string;
  category: string;
  company: string | null;
  approximate_period: string | null;
  source_type: string;
  purpose: string;
  verified_claims: string[];
  conflicting_embedded_text: string[];
  remediation: string;
  caption: string;
  publish: boolean;
}

export interface ContactRow extends BaseRow {
  name: string;
  location: string;
  phone: string;
  phone_href: string;
  email: string;
  linkedin: string;
  linkedin_url: string;
  relocation: string;
  resume_path: string;
}

export interface AssistantContextRow extends BaseRow {
  topic: string;
  content: string;
}

interface Table<Row> {
  Row: Row;
  Insert: Partial<Row>;
  Update: Partial<Row>;
}

export interface Database {
  public: {
    Tables: {
      profile_banner: Table<ProfileBannerRow>;
      personas: Table<PersonaRow>;
      navigation_items: Table<NavigationItemRow>;
      homepage_rows: Table<HomepageRowRow>;
      experience: Table<ExperienceRow>;
      achievements: Table<AchievementRow>;
      case_studies: Table<CaseStudyRow>;
      skills: Table<SkillGroupRow>;
      tools: Table<ToolGroupRow>;
      certifications: Table<CertificationRow>;
      education: Table<EducationRow>;
      languages: Table<LanguageRow>;
      creative_assets: Table<CreativeAssetRow>;
      contact: Table<ContactRow>;
      assistant_context: Table<AssistantContextRow>;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}

export type TableName = keyof Database["public"]["Tables"];
