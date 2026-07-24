import type { Metadata } from "next";
import { PageShell, PageHeader } from "@/components/layout/PageShell";
import { SeasonSection } from "@/components/experience/SeasonSection";
import { Badge } from "@/components/ui/badge";
import { seasons } from "@/data/experience";
import { education, languages, additional } from "@/data/profile";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Five seasons: Marketing Monkey, Hystay Living, Vb Groups, Sharjah National Hotels, and Durrani Group.",
};

export default function ExperiencePage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Professional Experience"
        title="Five Seasons"
        description="Marketing Monkey to Durrani Group — six years across India and the UAE, ending in commercial ownership of four companies."
      />

      <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
        {seasons.map((season, i) => (
          <SeasonSection key={season.slug} season={season} index={i} />
        ))}
      </div>

      {/* Education & languages */}
      <section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <h2 className="text-[11px] tracking-[0.28em] text-accent uppercase">Education</h2>
            <p className="mt-5 text-lg text-white/90">{education.degree}</p>
            <p className="mt-2 text-sm text-white/50">{education.institution}</p>
            <p className="text-sm text-white/35">{education.location}</p>
            <p className="mt-3 text-[11px] tracking-[0.18em] text-white/30 uppercase">
              {education.period}
            </p>
          </div>

          <div>
            <h2 className="text-[11px] tracking-[0.28em] text-accent uppercase">Languages</h2>
            <ul className="mt-5 space-y-3">
              {languages.map((l) => (
                <li key={l.name} className="flex items-baseline justify-between gap-4">
                  <span className="text-sm text-white/80">{l.name}</span>
                  <span className="text-[11px] tracking-wide text-white/35">{l.level}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] tracking-[0.28em] text-accent uppercase">
              Additional
            </h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {additional.map((a) => (
                <Badge key={a} variant="outline" className="px-4 py-2">
                  {a}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
