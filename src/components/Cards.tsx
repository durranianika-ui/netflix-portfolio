import { Link } from "react-router-dom";
import type {
  Achievement,
  CaseStudy,
  Certification,
  EducationItem,
  ExperienceItem,
  Language,
  SkillGroup,
  ToolGroup,
} from "@/types";
import type { MediaAsset } from "@/data/media";
import { asset } from "@/lib/asset";

/** Poster card for a case study. Links through to the detail route. */
export function CaseStudyCard({ item }: { item: CaseStudy }) {
  return (
    <li className="card card--poster">
      <Link to={`/projects/${item.id}`} className="card__link">
        <div
          className="card__art"
          style={{
            backgroundImage: item.visual
              ? `linear-gradient(180deg, rgba(0,0,0,.15), rgba(0,0,0,.85)), url(${asset(item.visual)})`
              : `linear-gradient(145deg, ${item.poster[0]}, ${item.poster[1]})`,
          }}
        >
          <span className="card__badge">{item.company}</span>
          <div className="card__art-body">
            <h3 className="card__title">{item.title}</h3>
            <p className="card__meta">{item.category}</p>
          </div>
        </div>
        <p className="card__foot">{item.period}</p>
      </Link>
    </li>
  );
}

/** Before/after KPI card. Figures are rendered verbatim from the CV. */
export function AchievementCard({ item }: { item: Achievement }) {
  return (
    <li className="card card--stat">
      <p className="card__label">{item.label}</p>
      {item.from && item.to ? (
        <p className="card__delta">
          <span className="card__delta-from">{item.from}</span>
          <span className="card__delta-arrow" aria-hidden="true">
            →
          </span>
          <span className="card__delta-to">{item.to}</span>
          <span className="visually-hidden">
            improved from {item.from} to {item.to}
          </span>
        </p>
      ) : (
        <p className="card__value">{item.value}</p>
      )}
      <p className="card__unit">{item.unit}</p>
      <p className="card__detail">{item.detail}</p>
    </li>
  );
}

export function ExperienceCard({ item }: { item: ExperienceItem }) {
  return (
    <li className="card card--landscape">
      <Link to={`/experience#${item.id}`} className="card__link">
        <div className="card__head">
          {item.current && <span className="tag tag--accent">Current</span>}
          <span className="card__period">{item.period}</span>
        </div>
        <h3 className="card__title">{item.company}</h3>
        <p className="card__meta">{item.role}</p>
        <p className="card__detail card__detail--clamp">{item.summary}</p>
        <p className="card__foot">{item.location}</p>
      </Link>
    </li>
  );
}

export function SkillCard({ item }: { item: SkillGroup }) {
  return (
    <li className="card card--landscape">
      <h3 className="card__title card__title--sm">{item.title}</h3>
      <p className="card__detail">{item.blurb}</p>
      <ul className="card__chips">
        {item.items.slice(0, 6).map((s) => (
          <li key={s} className="tag">
            {s}
          </li>
        ))}
        {item.items.length > 6 && (
          <li className="tag">+{item.items.length - 6}</li>
        )}
      </ul>
    </li>
  );
}

export function ToolCard({ item }: { item: ToolGroup }) {
  return (
    <li className="card card--landscape">
      <h3 className="card__title card__title--sm">{item.title}</h3>
      <ul className="card__tools">
        {item.tools.map((t) => (
          <li key={t.name} className="tool">
            <span className="tool__mark" aria-hidden="true">
              {t.mark}
            </span>
            <span className="tool__name">{t.name}</span>
          </li>
        ))}
      </ul>
    </li>
  );
}

export function CertificationCard({ item }: { item: Certification }) {
  const done = item.status === "Completed";
  return (
    <li className="card card--cert">
      <span className="card__issuer">{item.issuer}</span>
      <h3 className="card__title card__title--sm">{item.name}</h3>
      <span className={`tag ${done ? "" : "tag--gold"}`}>
        {done ? "Completed" : (item.note ?? "In progress")}
      </span>
    </li>
  );
}

export function EducationCard({
  item,
  languages,
}: {
  item: EducationItem;
  languages: Language[];
}) {
  return (
    <li className="card card--landscape">
      <h3 className="card__title card__title--sm">{item.degree}</h3>
      <p className="card__meta">{item.institution}</p>
      <p className="card__foot">
        {item.location} · {item.period}
      </p>
      <ul className="card__chips">
        {languages.map((l) => (
          <li key={l.name} className="tag">
            {l.name} — {l.level}
          </li>
        ))}
      </ul>
    </li>
  );
}

/**
 * Media card. Caption carries company and period; nothing is asserted beyond
 * what the asset legitimately evidences.
 */
export function MediaCard({ item }: { item: MediaAsset }) {
  return (
    <li className="card card--media">
      <figure className="card__figure">
        <img src={asset(item.src)} alt={item.title} loading="lazy" />
        <figcaption className="card__caption">{item.caption}</figcaption>
      </figure>
    </li>
  );
}

export function LinkCard({
  to,
  title,
  description,
  external,
}: {
  to: string;
  title: string;
  description: string;
  external?: boolean;
}) {
  const inner = (
    <>
      <h3 className="card__title card__title--sm">{title}</h3>
      <p className="card__detail">{description}</p>
    </>
  );
  return (
    <li className="card card--link">
      {external ? (
        <a href={to} className="card__link" target="_blank" rel="noreferrer">
          {inner}
        </a>
      ) : (
        <Link to={to} className="card__link">
          {inner}
        </Link>
      )}
    </li>
  );
}
