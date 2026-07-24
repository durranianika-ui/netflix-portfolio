"use client";

import { motion } from "framer-motion";
import { Play, Info } from "lucide-react";
import type { Project } from "@/types";
import { Badge } from "@/components/ui/badge";

export function PosterCard({
  project,
  index = 0,
  onOpen,
}: {
  project: Project;
  index?: number;
  onOpen: (slug: string) => void;
}) {
  const [from, to] = project.palette;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.6, delay: (index % 5) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="group relative w-[15rem] shrink-0 sm:w-[17.5rem]"
    >
      <button
        type="button"
        onClick={() => onOpen(project.slug)}
        className="block w-full text-left outline-none focus-visible:ring-2 focus-visible:ring-white/70"
        aria-label={`Open ${project.title}`}
      >
        <div
          className="relative aspect-[16/10] overflow-hidden rounded-md transition-all duration-500 group-hover:scale-[1.045] group-hover:shadow-[0_28px_70px_-18px_rgba(0,0,0,0.95)]"
          style={{ background: `linear-gradient(145deg, ${from}, ${to})` }}
        >
          {/* subtle motion sheen */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_35%,rgba(255,255,255,0.14)_50%,transparent_65%)] bg-[length:250%_100%] opacity-0 transition-opacity duration-500 group-hover:animate-shimmer group-hover:opacity-100" />

          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

          <div className="absolute top-3 left-3">
            <Badge variant="outline" className="bg-black/40 backdrop-blur">
              {project.maturityRating}
            </Badge>
          </div>

          <div className="absolute inset-x-0 bottom-0 p-4">
            <h3 className="display text-xl leading-tight text-white sm:text-2xl">
              {project.title}
            </h3>
            <p className="mt-1 line-clamp-1 text-[11px] tracking-wide text-white/55">
              {project.category}
            </p>
          </div>

          {/* hover actions */}
          <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="inline-flex size-11 items-center justify-center rounded-full bg-white text-black shadow-lg">
              <Play className="size-5 fill-current" />
            </span>
            <span className="inline-flex size-11 items-center justify-center rounded-full border border-white/60 bg-black/45 text-white backdrop-blur">
              <Info className="size-5" />
            </span>
          </div>
        </div>
      </button>

      <div className="mt-3 flex items-center gap-2 text-[11px] text-white/35">
        <span className="text-white/55">{project.year}</span>
        <span aria-hidden>·</span>
        <span className="line-clamp-1">{project.company}</span>
      </div>
    </motion.article>
  );
}
