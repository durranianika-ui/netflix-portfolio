import CaseStudyList from "./CaseStudyList";
import { achievements } from "@/data/achievements";

const HEADLINE = ["cost-per-lead", "qualified-leads", "ramadan-inquiries", "reach"];

export default function PerformanceMarketing() {
  const items = HEADLINE.map((id) => achievements.find((a) => a.id === id)).filter(
    (a) => Boolean(a),
  );

  return (
    <CaseStudyList
      eyebrow="Performance"
      title="Performance Marketing"
      lede="Paid acquisition across Google Ads (Search, Demand Gen) and Meta for four business units, plus seasonal campaign and influencer programmes in hospitality."
      filter={[
        "paid-lead-generation-efficiency",
        "ramadan-campaign",
        "influencer-ugc-programme",
      ]}
      intro={
        <section className="section">
          <h2 className="section__title">Headline Results</h2>
          <ul className="kpi-grid">
            {items.map((a) =>
              a ? (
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
                </li>
              ) : null,
            )}
          </ul>
        </section>
      }
    />
  );
}
