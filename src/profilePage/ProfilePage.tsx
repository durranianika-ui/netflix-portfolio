import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { usePersona } from "@/context/PersonaContext";
import { useContent } from "@/hooks/useContent";
import {
  getProfileBanner,
  getCaseStudies,
  getAchievements,
  getExperience,
  getSkills,
  getTools,
  getCertifications,
  getEducation,
  getLanguages,
  getMedia,
  getHomepageRows,
} from "@/services/contentService";
import { profileBanner } from "@/data/profile";
import { caseStudies } from "@/data/caseStudies";
import { achievements } from "@/data/achievements";
import { experience } from "@/data/experience";
import { coreCompetencies } from "@/data/skills";
import { toolGroups } from "@/data/tools";
import { certifications } from "@/data/certifications";
import { education, languages as fallbackLanguages } from "@/data/education";
import { publishedMedia } from "@/data/media";
import { rows as fallbackRows } from "@/data/rows";
import type { PersonaId } from "@/types";
import HeroBanner from "./HeroBanner";
import ContentRow from "./ContentRow";
import {
  CaseStudyCard,
  AchievementCard,
  ExperienceCard,
  SkillCard,
  ToolCard,
  CertificationCard,
  EducationCard,
  MediaCard,
  LinkCard,
} from "@/components/Cards";
import "./ProfilePage.css";

export default function ProfilePage() {
  const { personaId: routePersona } = useParams<{ personaId: string }>();
  const { persona, setPersona } = usePersona();

  // Deep-linking to /profile/:personaId adopts that persona.
  useEffect(() => {
    if (routePersona && routePersona !== persona.id) {
      setPersona(routePersona as PersonaId);
    }
  }, [routePersona, persona.id, setPersona]);

  const banner = useContent(getProfileBanner, profileBanner);
  const rows = useContent(getHomepageRows, fallbackRows);
  const studies = useContent(getCaseStudies, caseStudies);
  const kpis = useContent(getAchievements, achievements);
  const roles = useContent(getExperience, experience);
  const skills = useContent(getSkills, coreCompetencies);
  const tools = useContent(getTools, toolGroups);
  const certs = useContent(getCertifications, certifications);
  const edu = useContent(getEducation, education);
  const langs = useContent(getLanguages, fallbackLanguages);
  const media = useContent(getMedia, publishedMedia);

  const rowById = Object.fromEntries(rows.data.map((r) => [r.id, r]));
  const ordered = persona.rowOrder
    .map((id) => rowById[id])
    .filter((r): r is (typeof rows.data)[number] => Boolean(r));

  const pick = <T extends { id: string }>(all: T[], ids?: string[]) =>
    ids ? ids.map((id) => all.find((x) => x.id === id)).filter((x): x is T => !!x) : all;

  return (
    <>
      <HeroBanner banner={banner.data} persona={persona} />

      <div className="profile__rows">
        {ordered.map((row) => {
          switch (row.kind) {
            case "caseStudies":
              return (
                <ContentRow key={row.id} title={row.title} href={row.href}>
                  {pick(studies.data, row.items).map((c) => (
                    <CaseStudyCard key={c.id} item={c} />
                  ))}
                </ContentRow>
              );
            case "achievements":
              return (
                <ContentRow key={row.id} title={row.title} href={row.href}>
                  {pick(kpis.data, row.items).map((a) => (
                    <AchievementCard key={a.id} item={a} />
                  ))}
                </ContentRow>
              );
            case "experience":
              return (
                <ContentRow key={row.id} title={row.title} href={row.href}>
                  {roles.data.map((e) => (
                    <ExperienceCard key={e.id} item={e} />
                  ))}
                </ContentRow>
              );
            case "skills":
              return (
                <ContentRow key={row.id} title={row.title} href={row.href}>
                  {skills.data.map((s) => (
                    <SkillCard key={s.id} item={s} />
                  ))}
                </ContentRow>
              );
            case "tools":
              return (
                <ContentRow key={row.id} title={row.title} href={row.href}>
                  {tools.data.map((t) => (
                    <ToolCard key={t.id} item={t} />
                  ))}
                </ContentRow>
              );
            case "certifications":
              return (
                <ContentRow key={row.id} title={row.title} href={row.href}>
                  {certs.data.map((c) => (
                    <CertificationCard key={`${c.issuer}-${c.name}`} item={c} />
                  ))}
                </ContentRow>
              );
            case "education":
              return (
                <ContentRow key={row.id} title={row.title} href={row.href}>
                  {edu.data.map((e) => (
                    <EducationCard key={e.degree} item={e} languages={langs.data} />
                  ))}
                </ContentRow>
              );
            case "creative":
              return media.data.length ? (
                <ContentRow key={row.id} title={row.title} href={row.href}>
                  {media.data.map((m) => (
                    <MediaCard key={m.id} item={m} />
                  ))}
                </ContentRow>
              ) : null;
            case "links":
              return (
                <ContentRow key={row.id} title={row.title}>
                  {row.id === "contact" ? (
                    <>
                      <LinkCard
                        to="/contact"
                        title="Contact & availability"
                        description="Email, phone, LinkedIn and résumé download. Open to opportunities in the UAE and Europe."
                      />
                      <LinkCard
                        to="/ask-anika"
                        title="Ask Anika"
                        description="Ask about commercial growth, OTA distribution, paid media or leadership — answered from this portfolio only."
                      />
                    </>
                  ) : (
                    <>
                      <LinkCard
                        to="/achievements"
                        title="All commercial KPIs"
                        description="Every verified before/after figure from the CV in one dashboard."
                      />
                      <LinkCard
                        to="/projects"
                        title="All case studies"
                        description="Nine commercial case studies across revenue, distribution, acquisition and operations."
                      />
                      <LinkCard
                        to="/creative-work"
                        title="Creative work"
                        description="Campaign and social creative produced for Durrani Holiday Homes."
                      />
                      <LinkCard
                        to="/browse"
                        title="Switch profile"
                        description="See the same career reordered for a different audience."
                      />
                    </>
                  )}
                </ContentRow>
              );
            default:
              return null;
          }
        })}
      </div>
    </>
  );
}
