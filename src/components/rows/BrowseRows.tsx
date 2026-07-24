"use client";

import { useState } from "react";
import { CarouselRow } from "./CarouselRow";
import { PosterCard } from "./PosterCard";
import { TitleModal } from "./TitleModal";
import { SeasonCard, SkillCard, CertCard, ToolTile } from "./RowCards";
import { MetricCard } from "@/components/metrics/MetricCard";
import { browseRows } from "@/data/rows";
import { projectsBySlug } from "@/data/projects";
import { seasonsDesc } from "@/data/experience";
import { skillGroups } from "@/data/skills";
import { certifications } from "@/data/certifications";
import { tools } from "@/data/tools";
import { featuredMetrics } from "@/data/metrics";

export function BrowseRows() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  return (
    <>
      <div className="relative z-10 -mt-24 pb-20">
        {browseRows.map((row) => (
          <CarouselRow key={row.id} title={row.title} href={row.href}>
            {row.kind === "metrics" &&
              featuredMetrics.map((m, i) => (
                <div key={m.id} className="shrink-0">
                  <MetricCard metric={m} index={i} />
                </div>
              ))}

            {row.kind === "projects" &&
              (row.items ?? [])
                .map((slug) => projectsBySlug[slug])
                .filter(Boolean)
                .map((p, i) => (
                  <PosterCard key={p.slug} project={p} index={i} onOpen={setOpenSlug} />
                ))}

            {row.kind === "seasons" &&
              seasonsDesc.map((s, i) => <SeasonCard key={s.slug} season={s} index={i} />)}

            {row.kind === "skills" &&
              skillGroups.map((g, i) => <SkillCard key={g.id} group={g} index={i} />)}

            {row.kind === "certifications" &&
              certifications.map((c, i) => (
                <CertCard key={`${c.issuer}-${c.name}`} cert={c} index={i} />
              ))}

            {row.kind === "tools" &&
              tools.map((t, i) => <ToolTile key={t.name} tool={t} index={i} />)}
          </CarouselRow>
        ))}
      </div>

      <TitleModal slug={openSlug} onOpenChange={(o) => !o && setOpenSlug(null)} />
    </>
  );
}
