/**
 * GitHub Pages serves this site from a sub-path (/netflix-portfolio), so any
 * URL that Next.js does not rewrite for us needs the base path prepended.
 *
 * Next.js already applies `basePath` to <Link> and to next/image `src`,
 * so DO NOT wrap those. Use this only for raw `<a href>` targets and for
 * media URLs handed to third-party players.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  return `${basePath}${path}`;
}
