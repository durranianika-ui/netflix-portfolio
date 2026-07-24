import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="vignette flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <p className="text-[11px] tracking-[0.32em] text-accent uppercase">Error 404</p>
      <h1 className="display mt-4 text-5xl text-gradient sm:text-7xl">
        Lost your connection
      </h1>
      <p className="mt-5 max-w-md text-sm text-white/45">
        This title isn&apos;t in the catalogue. Let&apos;s get you back to browsing.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Button asChild variant="primary" size="lg">
          <Link href="/browse">Back to Browse</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/projects">View Projects</Link>
        </Button>
      </div>
    </main>
  );
}
