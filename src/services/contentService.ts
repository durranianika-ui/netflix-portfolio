import { fetchCollection, fetchSingle } from "./repository";
import type {
  ProfileBannerRow,
  PersonaRow,
  ExperienceRow,
  AchievementRow,
  CaseStudyRow,
  SkillGroupRow,
  ToolGroupRow,
  CertificationRow,
  EducationRow,
  LanguageRow,
  CreativeAssetRow,
  ContactRow,
  HomepageRowRow,
} from "@/lib/database.types";
import type {
  ProfileBanner,
  Persona,
  ExperienceItem,
  Achievement,
  CaseStudy,
  SkillGroup,
  ToolGroup,
  Certification,
  EducationItem,
  Language,
  RowDefinition,
  PersonaId,
  AchievementCategory,
} from "@/types";
import type { MediaAsset } from "@/data/media";

import { profileBanner } from "@/data/profile";
import { personas } from "@/data/personas";
import { experience } from "@/data/experience";
import { achievements } from "@/data/achievements";
import { caseStudies } from "@/data/caseStudies";
import { coreCompetencies } from "@/data/skills";
import { toolGroups } from "@/data/tools";
import { certifications } from "@/data/certifications";
import { education, languages } from "@/data/education";
import { mediaAssets } from "@/data/media";
import { contact } from "@/data/contact";
import { rows } from "@/data/rows";

/**
 * Service layer. Components call these — never Supabase directly.
 * Each returns bundled data when Supabase is unavailable or empty.
 */

export const getProfileBanner = () =>
  fetchSingle<ProfileBannerRow, ProfileBanner>("profile_banner", profileBanner, (r) => ({
    name: r.name,
    primaryPositioning: r.primary_positioning,
    secondaryPositioning: r.secondary_positioning,
    location: r.location,
    summary: r.summary,
    portrait: r.portrait_path,
    resumeUrl: r.resume_path,
    linkedinUrl: r.linkedin_url,
  }));

export const getPersonas = () =>
  fetchCollection<PersonaRow, Persona>("personas", personas, (r) => ({
    id: r.slug as PersonaId,
    name: r.name,
    blurb: r.blurb,
    avatar: [r.avatar_from, r.avatar_to],
    background: r.background_path ?? "",
    heroKicker: r.hero_kicker,
    heroLine: r.hero_line,
    rowOrder: r.row_order,
  }));

export const getExperience = () =>
  fetchCollection<ExperienceRow, ExperienceItem>("experience", experience, (r) => ({
    id: r.slug,
    company: r.company,
    role: r.role,
    period: r.period,
    startYear: r.start_year,
    location: r.location,
    entityLabel: r.entity_label ?? undefined,
    entities: r.entities ?? undefined,
    summary: r.summary,
    current: r.is_current,
    responsibilities: r.responsibilities,
    achievements: r.achievements,
    technologies: r.technologies,
    impact: r.impact,
  }));

export const getAchievements = () =>
  fetchCollection<AchievementRow, Achievement>("achievements", achievements, (r) => ({
    id: r.slug,
    label: r.label,
    from: r.value_from ?? undefined,
    to: r.value_to ?? undefined,
    value: r.value_single ?? undefined,
    unit: r.unit,
    detail: r.detail,
    category: r.category as AchievementCategory,
  }));

export const getCaseStudies = () =>
  fetchCollection<CaseStudyRow, CaseStudy>("case_studies", caseStudies, (r) => ({
    id: r.slug,
    title: r.title,
    category: r.category,
    company: r.company,
    period: r.period,
    context: r.context,
    challenge: r.challenge,
    responsibilities: r.responsibilities,
    strategy: r.strategy,
    channels: r.channels,
    results: r.results,
    metrics: r.metrics,
    visual: r.visual_path,
    source: r.source as CaseStudy["source"],
    poster: [r.poster_from, r.poster_to],
  }));

export const getSkills = () =>
  fetchCollection<SkillGroupRow, SkillGroup>("skills", coreCompetencies, (r) => ({
    id: r.slug,
    title: r.title,
    blurb: r.blurb,
    items: r.items,
  }));

export const getTools = () =>
  fetchCollection<ToolGroupRow, ToolGroup>("tools", toolGroups, (r) => ({
    id: r.slug,
    title: r.title,
    tools: r.tools,
  }));

export const getCertifications = () =>
  fetchCollection<CertificationRow, Certification>(
    "certifications",
    certifications,
    (r) => ({
      name: r.name,
      issuer: r.issuer,
      status: r.status as Certification["status"],
      note: r.note ?? undefined,
    }),
  );

export const getEducation = () =>
  fetchCollection<EducationRow, EducationItem>("education", education, (r) => ({
    degree: r.degree,
    institution: r.institution,
    location: r.location,
    period: r.period,
  }));

export const getLanguages = () =>
  fetchCollection<LanguageRow, Language>("languages", languages, (r) => ({
    name: r.name,
    level: r.level,
  }));

/**
 * Media. The `publish` flag is enforced here as well as in the bundled data,
 * so an asset with unresolved conflicts can never reach the UI even if it is
 * later inserted into Supabase.
 */
export const getMedia = () =>
  fetchCollection<CreativeAssetRow, MediaAsset>("creative_assets", mediaAssets, (r) => ({
    id: r.slug,
    src: r.src_path,
    title: r.title,
    category: r.category as MediaAsset["category"],
    company: r.company,
    approximatePeriod: r.approximate_period,
    sourceType: r.source_type as MediaAsset["sourceType"],
    purpose: r.purpose,
    verifiedClaims: r.verified_claims,
    conflictingEmbeddedText: r.conflicting_embedded_text,
    remediation: r.remediation,
    caption: r.caption,
    publish: r.publish,
  })).then((res) => ({ ...res, data: res.data.filter((m) => m.publish) }));

export const getContact = () =>
  fetchSingle<ContactRow, typeof contact>("contact", contact, (r) => ({
    name: r.name,
    location: r.location,
    phone: r.phone,
    phoneHref: r.phone_href,
    email: r.email,
    linkedin: r.linkedin,
    linkedinUrl: r.linkedin_url,
    relocation: r.relocation,
    resumeUrl: r.resume_path,
  }));

export const getHomepageRows = () =>
  fetchCollection<HomepageRowRow, RowDefinition>("homepage_rows", rows, (r) => ({
    id: r.slug,
    title: r.title,
    kind: r.kind as RowDefinition["kind"],
    items: r.item_ids ?? undefined,
    href: r.href ?? undefined,
  }));
