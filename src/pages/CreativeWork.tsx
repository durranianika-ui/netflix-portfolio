import { useContent } from "@/hooks/useContent";
import { getMedia } from "@/services/contentService";
import { publishedMedia, withheldMedia } from "@/data/media";
import { PageHeader, FallbackNote } from "@/components/PageHeader";
import { asset } from "@/lib/asset";
import "./Pages.css";

export default function CreativeWork() {
  const { data, usingFallback, error } = useContent(getMedia, publishedMedia);
  const gallery = data.filter((m) => m.category !== "Portrait");

  const categories = Array.from(new Set(gallery.map((m) => m.category)));

  return (
    <div className="page">
      <PageHeader
        eyebrow="Creative"
        title="Creative & Social Work"
        lede="Campaign and social creative produced for Durrani Holiday Homes, alongside the paid media programme."
      />
      <FallbackNote usingFallback={usingFallback} error={error} />

      {categories.map((cat) => (
        <section key={cat} className="section">
          <h2 className="section__title">{cat}</h2>
          <ul className="gallery">
            {gallery
              .filter((m) => m.category === cat)
              .map((m) => (
                <li key={m.id} className="gallery__item card-surface">
                  <figure>
                    <img src={asset(m.src)} alt={m.title} loading="lazy" />
                    <figcaption className="gallery__caption">
                      <span className="gallery__title">{m.title}</span>
                      <span className="gallery__meta">
                        {m.company}
                        {m.approximatePeriod ? ` · ${m.approximatePeriod}` : ""}
                      </span>
                      <span className="gallery__purpose">{m.purpose}</span>
                    </figcaption>
                  </figure>
                </li>
              ))}
          </ul>
        </section>
      ))}

      {withheldMedia.length > 0 && (
        <section className="section">
          <h2 className="section__title">Media Under Review</h2>
          <p className="page__lede">
            {withheldMedia.length} assets from the portfolio deck are held back because
            their embedded figures, brand ownership or origin could not be reconciled
            with the CV. Verified metrics appear as text throughout this site rather than
            baked into imagery.
          </p>
          <ul className="bullets">
            {withheldMedia.map((m) => (
              <li key={m.id}>
                <strong>{m.title}</strong> — {m.remediation}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
