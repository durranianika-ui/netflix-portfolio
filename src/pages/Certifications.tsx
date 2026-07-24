import { useContent } from "@/hooks/useContent";
import { getCertifications } from "@/services/contentService";
import { certifications as fallback } from "@/data/certifications";
import { PageHeader, FallbackNote } from "@/components/PageHeader";
import "./Pages.css";

export default function Certifications() {
  const { data, usingFallback, error } = useContent(getCertifications, fallback);

  const completed = data.filter((c) => c.status === "Completed");
  const inProgress = data.filter((c) => c.status === "In Progress");

  const byIssuer = completed.reduce<Record<string, typeof completed>>((acc, c) => {
    (acc[c.issuer] ||= []).push(c);
    return acc;
  }, {});

  return (
    <div className="page">
      <PageHeader
        eyebrow="Recently Released"
        title="Certifications"
        lede={`${completed.length} completed certifications across ${Object.keys(byIssuer).length} issuers, plus ${inProgress.length} in progress.`}
      />
      <FallbackNote usingFallback={usingFallback} error={error} />

      {Object.entries(byIssuer).map(([issuer, items]) => (
        <section key={issuer} className="section">
          <div className="issuer-head">
            <h2 className="section__title">{issuer}</h2>
            <span className="issuer-count">{items.length}</span>
          </div>
          <ul className="grid grid--tight">
            {items.map((c) => (
              <li key={c.name} className="grid__item card-surface pad cert">
                <span className="cert__name">{c.name}</span>
                <span className="cert__status">Completed</span>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {inProgress.length > 0 && (
        <section className="section">
          <h2 className="section__title">In Progress</h2>
          <ul className="grid grid--tight">
            {inProgress.map((c) => (
              <li key={c.name} className="grid__item card-surface pad cert">
                <span className="cert__name">{c.name}</span>
                <span className="cert__issuer-line">{c.issuer}</span>
                <span className="tag tag--gold">{c.note ?? "In progress"}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
