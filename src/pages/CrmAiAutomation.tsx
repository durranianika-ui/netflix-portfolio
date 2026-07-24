import CaseStudyList from "./CaseStudyList";
import { toolGroups } from "@/data/tools";
import { coreCompetencies } from "@/data/skills";

export default function CrmAiAutomation() {
  const ai = toolGroups.find((g) => g.id === "ai-automation");
  const crm = toolGroups.find((g) => g.id === "crm");
  const lifecycle = coreCompetencies.find((s) => s.id === "crm-lifecycle");

  return (
    <CaseStudyList
      eyebrow="CRM & AI"
      title="CRM & AI Automation"
      lede="Lifecycle automation and AI-assisted marketing operations — including reporting automation that cut weekly campaign reporting by 90%."
      filter={["ai-reporting-automation", "paid-lead-generation-efficiency"]}
      intro={
        <section className="section">
          <h2 className="section__title">Systems &amp; Capabilities</h2>
          <h3 className="subhead">AI &amp; automation</h3>
          <ul className="chip-list chip-list--lg">
            {ai?.tools.map((t) => (
              <li key={t.name} className="tag">
                {t.name}
              </li>
            ))}
          </ul>
          <h3 className="subhead">CRM</h3>
          <ul className="chip-list chip-list--lg">
            {crm?.tools.map((t) => (
              <li key={t.name} className="tag">
                {t.name}
              </li>
            ))}
          </ul>
          <h3 className="subhead">Lifecycle marketing</h3>
          <ul className="chip-list chip-list--lg">
            {lifecycle?.items.map((i) => (
              <li key={i} className="tag">
                {i}
              </li>
            ))}
          </ul>
        </section>
      }
    />
  );
}
