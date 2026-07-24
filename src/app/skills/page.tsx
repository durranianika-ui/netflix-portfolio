import type { Metadata } from "next";
import { PageShell, PageHeader } from "@/components/layout/PageShell";
import { CarouselRow } from "@/components/rows/CarouselRow";
import { Badge } from "@/components/ui/badge";
import { skillGroups, coreCompetencies } from "@/data/skills";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Performance marketing, commercial strategy, revenue optimisation, OTA distribution, CRM, analytics, leadership and AI automation.",
};

export default function SkillsPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Technical Skills"
        title="Capabilities"
        description="Twelve capability areas, drawn from the core competencies and technical stack listed on the CV."
      />

      {/* Streaming rows */}
      <div className="pb-10">
        {chunk(skillGroups, 4).map((row, i) => (
          <CarouselRow key={i} title={rowTitles[i]}>
            {row.map((group, j) => (
              <div key={group.id} className="w-[18rem] shrink-0 sm:w-[20rem]">
                <div className="glass group h-full rounded-lg p-7 transition-colors duration-500 hover:bg-white/[0.09]">
                  <h3 className="text-lg font-medium text-white">{group.title}</h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-white/40">
                    {group.blurb}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <Badge key={item}>{item}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </CarouselRow>
        ))}
      </div>

      {/* Core competencies, verbatim */}
      <section className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8">
        <h2 className="display text-3xl text-white/90 sm:text-4xl">Core Competencies</h2>
        <div className="mt-10 grid gap-px overflow-hidden rounded-lg bg-white/8 md:grid-cols-2">
          {coreCompetencies.map((c) => (
            <div key={c.title} className="bg-ink-2 p-7">
              <h3 className="text-sm tracking-[0.14em] text-accent uppercase">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/55">{c.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

const rowTitles = [
  "Growth & Commercial",
  "Distribution & Lifecycle",
  "Analytics & Leadership",
];

function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}
