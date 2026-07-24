import { Link, useParams } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import { useContent } from "@/hooks/useContent";
import { getCaseStudies } from "@/services/contentService";
import { caseStudies as fallback } from "@/data/caseStudies";
import { asset } from "@/lib/asset";
import NotFound from "./NotFound";
import "./Pages.css";

export default function CaseStudyDetail() {
  const { caseStudyId } = useParams<{ caseStudyId: string }>();
  const { data } = useContent(getCaseStudies, fallback);

  const study = data.find((c) => c.id === caseStudyId);
  if (!study) return <NotFound />;

  const related = data
    .filter((c) => c.id !== study.id && c.company === study.company)
    .concat(data.filter((c) => c.id !== study.id && c.company !== study.company))
    .slice(0, 3);

  return (
    <article className="page">
      <Link to="/projects" className="back-link">
        <FiArrowLeft aria-hidden="true" /> All case studies
      </Link>

      <header className="detail__head">
        <p className="page__eyebrow">{study.category}</p>
        <h1 className="page__title">{study.title}</h1>
        <p className="detail__meta">
          {study.company} · {study.period}
        </p>
        <p className="detail__source">Source: {study.source}</p>
      </header>

      {study.visual && (
        <figure className="detail__figure">
          <img src={asset(study.visual)} alt={`${study.title} — supporting visual`} />
          <figcaption>
            Campaign creative for {study.company}, {study.period}. Verified outcome
            metrics are listed below and are sourced from the CV, not from this image.
          </figcaption>
        </figure>
      )}

      <Section title="Business context">
        <p className="prose">{study.context}</p>
      </Section>

      <Section title="Challenge">
        <p className="prose">{study.challenge}</p>
      </Section>

      <Section title="Responsibilities">
        <ul className="bullets">
          {study.responsibilities.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </Section>

      <Section title="Strategy">
        <ul className="bullets">
          {study.strategy.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </Section>

      <Section title="Channels & tools">
        <ul className="chip-list chip-list--lg">
          {study.channels.map((c) => (
            <li key={c} className="tag">
              {c}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Verified results">
        <ul className="bullets bullets--accent">
          {study.results.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </Section>

      <Section title="Metrics">
        <ul className="kpi-grid">
          {study.metrics.map((m) => (
            <li key={m.label} className="kpi card-surface">
              <p className="kpi__label">{m.label}</p>
              {m.from && m.to ? (
                <p className="kpi__delta">
                  <span className="kpi__from">{m.from}</span>
                  <span className="kpi__arrow" aria-hidden="true">
                    →
                  </span>
                  <span className="kpi__to">{m.to}</span>
                </p>
              ) : (
                <p className="kpi__value">{m.value}</p>
              )}
            </li>
          ))}
        </ul>
      </Section>

      {related.length > 0 && (
        <Section title="More like this">
          <ul className="grid">
            {related.map((c) => (
              <li key={c.id} className="grid__item card-surface">
                <Link to={`/projects/${c.id}`} className="grid__link">
                  <div
                    className="grid__art grid__art--sm"
                    style={{
                      backgroundImage: c.visual
                        ? `linear-gradient(180deg, rgba(0,0,0,.2), rgba(0,0,0,.85)), url(${asset(c.visual)})`
                        : `linear-gradient(145deg, ${c.poster[0]}, ${c.poster[1]})`,
                    }}
                  />
                  <div className="grid__body">
                    <h3 className="grid__title">{c.title}</h3>
                    <p className="grid__meta">{c.category}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="section detail__section">
      <h2 className="detail__label">{title}</h2>
      <div>{children}</div>
    </section>
  );
}
