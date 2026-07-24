import { useContent } from "@/hooks/useContent";
import { getSkills, getTools } from "@/services/contentService";
import { coreCompetencies } from "@/data/skills";
import { toolGroups } from "@/data/tools";
import { PageHeader, FallbackNote } from "@/components/PageHeader";
import "./Pages.css";

export default function Skills() {
  const skills = useContent(getSkills, coreCompetencies);
  const tools = useContent(getTools, toolGroups);
  const toolCount = tools.data.reduce((n, g) => n + g.tools.length, 0);

  return (
    <div className="page">
      <PageHeader
        eyebrow="Capabilities"
        title="Skills & Platforms"
        lede={`Six core competency areas and ${toolCount} platforms, taken directly from the CV.`}
      />
      <FallbackNote usingFallback={skills.usingFallback} error={skills.error} />

      <section className="section">
        <h2 className="section__title">Core Competencies</h2>
        <ul className="grid grid--tight">
          {skills.data.map((g) => (
            <li key={g.id} className="grid__item card-surface pad">
              <h3 className="grid__title grid__title--sm">{g.title}</h3>
              <p className="grid__detail">{g.blurb}</p>
              <ul className="chip-list">
                {g.items.map((i) => (
                  <li key={i} className="tag">
                    {i}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2 className="section__title">Tools I Work With</h2>
        {tools.data.map((g) => (
          <div key={g.id} className="tool-group">
            <h3 className="subhead">{g.title}</h3>
            <ul className="tool-wall">
              {g.tools.map((t) => (
                <li key={t.name} className="tool-tile card-surface">
                  <span className="tool-tile__mark" aria-hidden="true">
                    {t.mark}
                  </span>
                  <span className="tool-tile__name">{t.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}
