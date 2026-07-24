"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Play } from "lucide-react";
import type { Season, EpisodeKind } from "@/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const kindTone: Record<EpisodeKind, string> = {
  Responsibilities: "text-sky-300/80",
  Achievements: "text-accent-soft",
  Technologies: "text-violet-300/80",
  "Business Impact": "text-gold",
};

export function SeasonSection({ season, index }: { season: Season; index: number }) {
  const [open, setOpen] = useState<number | null>(season.current ? 1 : null);

  return (
    <motion.section
      id={season.slug}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="scroll-mt-28 border-b border-white/8 py-14"
    >
      <div className="grid gap-8 lg:grid-cols-[20rem_1fr]">
        {/* Season identity */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="flex items-center gap-4">
            <span className="display text-6xl text-white/10 sm:text-7xl">
              S{season.season}
            </span>
            {season.current && <Badge variant="accent">Now Playing</Badge>}
          </div>

          <h2 className="display mt-4 text-3xl text-white sm:text-4xl">{season.company}</h2>
          <p className="mt-2 text-sm text-white/65">{season.role}</p>
          <p className="mt-3 text-[11px] tracking-[0.18em] text-white/30 uppercase">
            {season.period}
          </p>
          <p className="text-[11px] tracking-[0.18em] text-white/30 uppercase">
            {season.location}
          </p>

          <p className="mt-5 text-sm leading-relaxed text-white/50">{season.logline}</p>

          {season.brands && (
            <div className="mt-6">
              <p className="text-[10px] tracking-[0.24em] text-white/30 uppercase">
                Brands
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {season.brands.map((b) => (
                  <Badge key={b} variant="outline">
                    {b}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <p className="mt-6 text-[11px] text-white/25">
            {season.episodes.length} episodes
          </p>
        </div>

        {/* Episodes */}
        <div className="divide-y divide-white/8">
          {season.episodes.map((ep) => {
            const isOpen = open === ep.number;
            return (
              <div key={ep.number}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : ep.number)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center gap-5 py-5 text-left outline-none"
                >
                  <span className="display w-8 shrink-0 text-2xl text-white/25 transition-colors group-hover:text-white/60">
                    {ep.number}
                  </span>

                  <span className="relative hidden size-14 shrink-0 items-center justify-center overflow-hidden rounded bg-white/[0.06] sm:flex">
                    <Play className="size-4 fill-current text-white/50 transition-colors group-hover:text-white" />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="text-sm font-medium text-white/90 transition-colors group-hover:text-white sm:text-base">
                        {ep.title}
                      </span>
                      <span
                        className={cn(
                          "text-[10px] tracking-[0.2em] uppercase",
                          kindTone[ep.kind],
                        )}
                      >
                        {ep.kind}
                      </span>
                    </span>
                    <span className="mt-1 block text-[11px] text-white/30">
                      {ep.runtime}
                    </span>
                  </span>

                  <ChevronDown
                    className={cn(
                      "size-5 shrink-0 text-white/35 transition-transform duration-300",
                      isOpen && "rotate-180",
                    )}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <ul className="space-y-3 pb-7 sm:pl-[7.25rem]">
                        {ep.points.map((p) => (
                          <li key={p} className="flex gap-3">
                            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent/70" />
                            <span className="text-sm leading-relaxed text-white/60">{p}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
