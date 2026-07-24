import type { Metadata } from "next";
import { PageShell, PageHeader } from "@/components/layout/PageShell";
import { MetricCard } from "@/components/metrics/MetricCard";
import { DeltaBar } from "@/components/highlights/DeltaBar";
import { Badge } from "@/components/ui/badge";
import { featuredMetrics, highlightDeltas } from "@/data/metrics";
import { careerHighlights, corporateDistribution } from "@/data/profile";

export const metadata: Metadata = {
  title: "Career Highlights",
  description:
    "Direct booking revenue, occupancy, cost per lead, qualified leads and reporting time — before and after.",
};

export default function HighlightsPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Featured Achievements"
        title="Career Highlights"
        description="Every number below is drawn directly from documented performance across the Durrani Group portfolio and Sharjah National Hotels."
      />

      {/* Counters */}
      <section className="mx-auto max-w-[1600px] px-5 pb-16 sm:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredMetrics.map((m, i) => (
            <MetricCard key={m.id} metric={m} index={i} />
          ))}
        </div>
      </section>

      {/* Before / after dashboard */}
      <section className="mx-auto max-w-[1600px] px-5 pb-20 sm:px-8">
        <h2 className="display text-3xl text-white/90 sm:text-4xl">Before &amp; After</h2>
        <p className="mt-3 max-w-2xl text-sm text-white/45">
          The five movements that defined the portfolio&apos;s commercial turnaround.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {highlightDeltas.map((d, i) => (
            <DeltaBar key={d.id} {...d} index={i} />
          ))}
        </div>
      </section>

      {/* Highlights list */}
      <section className="mx-auto max-w-[1600px] px-5 pb-20 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="display text-3xl text-white/90 sm:text-4xl">The Record</h2>
            <ul className="mt-8 space-y-5">
              {careerHighlights.map((h) => (
                <li key={h} className="flex gap-4 border-b border-white/8 pb-5">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                  <p className="text-sm leading-relaxed text-white/70 sm:text-base">{h}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="display text-3xl text-white/90 sm:text-4xl">
              Corporate Distribution
            </h2>
            <p className="mt-3 text-sm text-white/45">
              Networks onboarded and managed, including access to global corporate travel
              networks serving Fortune 500 organisations.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {corporateDistribution.map((c) => (
                <Badge key={c} variant="outline" className="px-4 py-2 text-xs">
                  {c}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
