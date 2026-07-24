import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-ink">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

/** Section heading used across the interior pages. */
export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto max-w-[1600px] px-5 pt-32 pb-10 sm:px-8 sm:pt-40">
      {eyebrow && (
        <p className="text-[11px] tracking-[0.32em] text-accent uppercase">{eyebrow}</p>
      )}
      <h1 className="display mt-3 text-5xl text-gradient sm:text-7xl md:text-8xl">{title}</h1>
      {description && (
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/50 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
