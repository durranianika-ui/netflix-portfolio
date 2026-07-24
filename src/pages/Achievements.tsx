import { useContent } from "@/hooks/useContent";
import { getAchievements } from "@/services/contentService";
import { achievements as fallback } from "@/data/achievements";
import { careerHighlights } from "@/data/profile";
import { PageHeader, FallbackNote } from "@/components/PageHeader";
import "./Pages.css";

const GROUPS: { key: string; title: string }[] = [
  { key: "revenue", title: "Revenue" },
  { key: "distribution", title: "Distribution & Occupancy" },
  { key: "acquisition", title: "Acquisition" },
  { key: "campaign", title: "Campaigns" },
  { key: "operations", title: "Operations" },
  { key: "leadership", title: "Leadership" },
];

export default function Achievements() {
  const { data, usingFallback, error } = useContent(getAchievements, fallback);

  return (
    <div className="page">
      <PageHeader
        eyebrow="Commercial KPIs"
        title="Career Achievements"
        lede="Every figure below is quoted directly from the CV. Nothing is rounded, recalculated or restated."
      />
      <FallbackNote usingFallback={usingFallback} error={error} />

      <section className="section">
        <h2 className="section__title">The Record</h2>
        <ul className="bullets bullets--accent bullets--lg">
          {careerHighlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </section>

      {GROUPS.map((g) => {
        const items = data.filter((a) => a.category === g.key);
        if (!items.length) return null;
        return (
          <section key={g.key} className="section">
            <h2 className="section__title">{g.title}</h2>
            <ul className="kpi-grid">
              {items.map((a) => (
                <li key={a.id} className="kpi card-surface">
                  <p className="kpi__label">{a.label}</p>
                  {a.from && a.to ? (
                    <p className="kpi__delta">
                      <span className="kpi__from">{a.from}</span>
                      <span className="kpi__arrow" aria-hidden="true">
                        →
                      </span>
                      <span className="kpi__to">{a.to}</span>
                    </p>
                  ) : (
                    <p className="kpi__value">{a.value}</p>
                  )}
                  <p className="kpi__unit">{a.unit}</p>
                  <p className="kpi__detail">{a.detail}</p>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
