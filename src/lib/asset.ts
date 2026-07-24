/**
 * Resolves a public asset path against Vite's BASE_URL so the same code works
 * at the domain root and under a GitHub Pages sub-path.
 *
 * Pass paths WITHOUT a leading slash, e.g. asset("media/portrait.png").
 */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL;
  return `${base}${path.replace(/^\//, "")}`;
}
