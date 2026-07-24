"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import type { Certification, Season, SkillGroup, Tool } from "@/types";
import { Badge } from "@/components/ui/badge";

const ease = [0.16, 1, 0.3, 1] as const;
const rise = (i: number) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-8%" },
  transition: { duration: 0.6, delay: (i % 5) * 0.06, ease },
});

export function SeasonCard({ season, index = 0 }: { season: Season; index?: number }) {
  return (
    <motion.div {...rise(index)} className="w-[17rem] shrink-0 sm:w-[20rem]">
      <Link
        href={`/experience#${season.slug}`}
        className="group glass relative flex h-full flex-col justify-between overflow-hidden rounded-lg p-6 transition-colors duration-500 hover:bg-white/[0.09]"
      >
        <div className="flex items-center justify-between">
          <span className="display text-5xl text-white/12 transition-colors duration-500 group-hover:text-accent/35">
            S{season.season}
          </span>
          {season.current && <Badge variant="accent">Now Playing</Badge>}
        </div>

        <div className="mt-6">
          <h3 className="text-lg leading-tight font-medium text-white">{season.company}</h3>
          <p className="mt-1 text-sm text-white/55">{season.role}</p>
          <p className="mt-3 text-[11px] tracking-[0.16em] text-white/30 uppercase">
            {season.period} · {season.location}
          </p>
        </div>

        <p className="mt-4 line-clamp-3 text-xs leading-relaxed text-white/45">
          {season.logline}
        </p>

        <span className="mt-5 inline-flex items-center gap-1 text-[11px] tracking-[0.18em] text-accent uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          View season <ArrowUpRight className="size-3" />
        </span>
      </Link>
    </motion.div>
  );
}

export function SkillCard({ group, index = 0 }: { group: SkillGroup; index?: number }) {
  return (
    <motion.div {...rise(index)} className="w-[16rem] shrink-0 sm:w-[18rem]">
      <div className="glass group h-full rounded-lg p-6 transition-colors duration-500 hover:bg-white/[0.09]">
        <h3 className="text-base font-medium text-white">{group.title}</h3>
        <p className="mt-2 text-xs leading-relaxed text-white/40">{group.blurb}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {group.items.slice(0, 5).map((item) => (
            <Badge key={item}>{item}</Badge>
          ))}
          {group.items.length > 5 && (
            <Badge variant="outline">+{group.items.length - 5}</Badge>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function CertCard({ cert, index = 0 }: { cert: Certification; index?: number }) {
  const done = cert.status === "Completed";
  return (
    <motion.div {...rise(index)} className="w-[14rem] shrink-0 sm:w-[16rem]">
      <div className="glass group relative h-full overflow-hidden rounded-lg p-5 transition-colors duration-500 hover:bg-white/[0.09]">
        <div className="flex items-start justify-between gap-3">
          <span className="text-[10px] tracking-[0.24em] text-white/35 uppercase">
            {cert.issuer}
          </span>
          {done ? (
            <CheckCircle2 className="size-4 shrink-0 text-emerald-400/70" />
          ) : (
            <Clock className="size-4 shrink-0 text-gold" />
          )}
        </div>

        <h3 className="mt-4 text-sm leading-snug font-medium text-white/90">{cert.name}</h3>

        <p className="mt-3 text-[11px] text-white/35">
          {done ? "Completed" : (cert.note ?? "In Progress")}
        </p>
      </div>
    </motion.div>
  );
}

export function ToolTile({ tool, index = 0 }: { tool: Tool; index?: number }) {
  return (
    <motion.div {...rise(index)} className="w-[9rem] shrink-0 sm:w-[10rem]">
      <div className="glass group flex h-full flex-col items-center gap-3 rounded-lg p-5 text-center transition-all duration-500 hover:-translate-y-1 hover:bg-white/[0.09]">
        <span className="display flex size-12 items-center justify-center rounded-md bg-gradient-to-br from-white/15 to-white/5 text-lg text-white/80 transition-colors duration-500 group-hover:from-accent/40 group-hover:to-accent/10 group-hover:text-white">
          {tool.mark}
        </span>
        <span className="text-[11px] leading-tight text-white/60">{tool.name}</span>
      </div>
    </motion.div>
  );
}
