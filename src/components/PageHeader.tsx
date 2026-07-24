import { FiDatabase } from "react-icons/fi";

export function PageHeader({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
}) {
  return (
    <header>
      <p className="page__eyebrow">{eyebrow}</p>
      <h1 className="page__title">{title}</h1>
      {lede && <p className="page__lede">{lede}</p>}
    </header>
  );
}

/**
 * Shown only when Supabase is configured but unreachable — the visitor-facing
 * signal that bundled content is being served. Silent in pure fallback mode,
 * because that is the intended default, not a failure.
 */
export function FallbackNote({
  usingFallback,
  error,
}: {
  usingFallback: boolean;
  error: string | null;
}) {
  if (!usingFallback || !error) return null;
  return (
    <p className="fallback-note" role="status">
      <FiDatabase aria-hidden="true" />
      Showing bundled content — the live content service is unavailable.
    </p>
  );
}
