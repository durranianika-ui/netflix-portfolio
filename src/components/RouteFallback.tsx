/** Skeleton shown while a lazily-loaded route chunk resolves. */
export default function RouteFallback() {
  return (
    <div className="page" role="status" aria-live="polite">
      <span className="visually-hidden">Loading</span>
      <div className="skeleton skeleton--eyebrow" />
      <div className="skeleton skeleton--title" />
      <div className="skeleton skeleton--lede" />
      <div className="skeleton-grid">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="skeleton skeleton--card" />
        ))}
      </div>
    </div>
  );
}
