import { useContent } from "@/hooks/useContent";
import { getExperience } from "@/services/contentService";
import { experience as fallback } from "@/data/experience";
import { PageHeader, FallbackNote } from "@/components/PageHeader";
import "./Pages.css";

export default function Experience() {
  const { data, usingFallback, error } = useContent(getExperience, fallback);

  return (
    <div className="page">
      <PageHeader
        eyebrow="Professional Experience"
        title="Career Timeline"
        lede="Six years across India and the UAE, from co-founding a marketing start-up to commercial ownership of four companies."
      />
      <FallbackNote usingFallback={usingFallback} error={error} />

      <ol className="timeline">
        {data.map((role) => (
          <li key={role.id} id={role.id} className="timeline__item">
            <div className="timeline__marker" aria-hidden="true" />

            <div className="timeline__body card-surface">
              <div className="timeline__head">
                <div>
                  <h2 className="timeline__company">{role.company}</h2>
                  <p className="timeline__role">{role.role}</p>
                </div>
                {role.current && <span className="tag tag--accent">Current</span>}
              </div>

              <p className="timeline__meta">
                {role.period} · {role.location}
              </p>
              <p className="timeline__summary">{role.summary}</p>

              {role.entities && (
                <div className="timeline__block">
                  <h3 className="timeline__label">{role.entityLabel}</h3>
                  <ul className="chip-list">
                    {role.entities.map((e) => (
                      <li key={e} className="tag">
                        {e}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="timeline__grid">
                <Block title="Responsibilities" items={role.responsibilities} />
                <Block title="Achievements" items={role.achievements} accent />
              </div>

              <div className="timeline__block">
                <h3 className="timeline__label">Technologies</h3>
                <ul className="chip-list">
                  {role.technologies.map((t) => (
                    <li key={t} className="tag">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="timeline__block">
                <h3 className="timeline__label">Business impact</h3>
                <ul className="bullets">
                  {role.impact.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Block({
  title,
  items,
  accent,
}: {
  title: string;
  items: string[];
  accent?: boolean;
}) {
  if (!items.length) return null;
  return (
    <div className="timeline__block">
      <h3 className="timeline__label">{title}</h3>
      <ul className={`bullets ${accent ? "bullets--accent" : ""}`}>
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}
