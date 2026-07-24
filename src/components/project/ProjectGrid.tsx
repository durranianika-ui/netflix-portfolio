"use client";

import { useState } from "react";
import { PosterCard } from "@/components/rows/PosterCard";
import { TitleModal } from "@/components/rows/TitleModal";
import { projects } from "@/data/projects";

export function ProjectGrid() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  return (
    <>
      <div className="flex flex-wrap gap-6">
        {projects.map((p, i) => (
          <PosterCard key={p.slug} project={p} index={i} onOpen={setOpenSlug} />
        ))}
      </div>
      <TitleModal slug={openSlug} onOpenChange={(o) => !o && setOpenSlug(null)} />
    </>
  );
}
