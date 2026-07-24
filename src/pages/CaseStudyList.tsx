import { Link } from "react-router-dom";
import { useContent } from "@/hooks/useContent";
import { getCaseStudies } from "@/services/contentService";
import { caseStudies as fallback } from "@/data/caseStudies";
import { PageHeader, FallbackNote } from "@/components/PageHeader";
import { asset } from "@/lib/asset";
import "./Pages.css";

/**
 * Shared grid used by /projects and the three themed routes.
 * `filter` narrows by case-study id; omitting it shows everything.
 */
export default function CaseStudyList({
  eyebrow,
  title,
  lede,
  filter,
  intro,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  filter?: string[];
  intro?: React.ReactNode;
}) {
  const { data, usingFallback, error } = useContent(getCaseStudies, fallback);
  const items = filter
    ? filter.map((id) => data.find((c) => c.id === id)).filter((c) => Boolean(c))
    : data;

  return (
    <div className="page">
      <PageHeader eyebrow={eyebrow} title={title} lede={lede} />
      <FallbackNote usingFallback={usingFallback} error={error} />

      {intro}

      <ul className="grid">
        {items.map((c) =>
          c ? (
            <li key={c.id} className="grid__item card-surface">
              <Link to={`/projects/${c.id}`} className="grid__link">
                <div
                  className="grid__art"
                  style={{
                    backgroundImage: c.visual
                      ? `linear-gradient(180deg, rgba(0,0,0,.2), rgba(0,0,0,.85)), url(${asset(c.visual)})`
                      : `linear-gradient(145deg, ${c.poster[0]}, ${c.poster[1]})`,
                  }}
                >
                  <span className="grid__badge">{c.company}</span>
                </div>
                <div className="grid__body">
                  <h2 className="grid__title">{c.title}</h2>
                  <p className="grid__meta">
                    {c.category} · {c.period}
                  </p>
                  <p className="grid__detail">{c.results[0]}</p>
                </div>
              </Link>
            </li>
          ) : null,
        )}
      </ul>
    </div>
  );
}
