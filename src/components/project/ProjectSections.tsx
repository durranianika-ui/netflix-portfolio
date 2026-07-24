"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { Badge } from "@/components/ui/badge";

const ease = [0.16, 1, 0.3, 1] as const;

export function Section({
  eyebrow,
  title,
  children,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.75, ease }}
      className={`border-t border-white/8 py-14 ${className}`}
    >
      <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          {eyebrow && (
            <p className="text-[10px] tracking-[0.28em] text-accent uppercase">{eyebrow}</p>
          )}
          <h2 className="display mt-2 text-3xl text-white/90 sm:text-4xl">{title}</h2>
        </div>
        <div>{children}</div>
      </div>
    </motion.section>
  );
}

export function BulletList({ items, tone = "accent" }: { items: string[]; tone?: "accent" | "muted" }) {
  return (
    <ul className="space-y-4">
      {items.map((item, i) => (
        <motion.li
          key={item}
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: i * 0.06, ease }}
          className="flex gap-4"
        >
          <span
            className={`mt-2 size-1.5 shrink-0 rounded-full ${
              tone === "accent" ? "bg-accent" : "bg-white/30"
            }`}
          />
          <span className="text-sm leading-relaxed text-white/65 sm:text-base">{item}</span>
        </motion.li>
      ))}
    </ul>
  );
}

export function MetricsGrid({ project }: { project: Project }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {project.metrics.map((m, i) => (
        <motion.div
          key={m.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: i * 0.07, ease }}
          className="glass rounded-lg p-6"
        >
          <p className="text-[11px] tracking-[0.2em] text-white/35 uppercase">{m.label}</p>
          {m.value ? (
            <p className="display mt-3 text-4xl text-gradient">{m.value}</p>
          ) : (
            <p className="mt-3 flex flex-wrap items-center gap-2">
              <span className="display text-2xl text-white/30 line-through">{m.from}</span>
              <ArrowRight className="size-5 text-accent" />
              <span className="display text-4xl text-gradient">{m.to}</span>
            </p>
          )}
        </motion.div>
      ))}
    </div>
  );
}

export function Timeline({ project }: { project: Project }) {
  return (
    <ol className="relative border-l border-white/12 pl-8">
      {project.timeline.map((t, i) => (
        <motion.li
          key={`${t.phase}-${i}`}
          initial={{ opacity: 0, x: -14 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: i * 0.08, ease }}
          className="relative pb-9 last:pb-0"
        >
          <span className="absolute -left-[2.30rem] mt-1.5 size-3 rounded-full border-2 border-ink bg-accent" />
          <p className="text-[11px] tracking-[0.22em] text-accent uppercase">{t.phase}</p>
          <p className="mt-2 text-sm leading-relaxed text-white/65">{t.detail}</p>
        </motion.li>
      ))}
    </ol>
  );
}

export function TechStack({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((t, i) => (
        <motion.span
          key={t}
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: i * 0.03, ease }}
        >
          <Badge variant="outline" className="px-4 py-2 text-xs">
            {t}
          </Badge>
        </motion.span>
      ))}
    </div>
  );
}

export function RelatedProjects({ items }: { items: Project[] }) {
  if (!items.length) return null;
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((p, i) => (
        <motion.div
          key={p.slug}
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: i * 0.08, ease }}
        >
          <Link
            href={`/projects/${p.slug}`}
            className="group block overflow-hidden rounded-lg"
          >
            <div
              className="relative flex aspect-[16/10] items-end p-5 transition-transform duration-500 group-hover:scale-[1.03]"
              style={{
                background: `linear-gradient(145deg, ${p.palette[0]}, ${p.palette[1]})`,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent" />
              <div className="relative">
                <h3 className="display text-xl text-white">{p.title}</h3>
                <p className="mt-1 text-[11px] text-white/55">{p.category}</p>
              </div>
              <ArrowUpRight className="absolute top-4 right-4 size-5 text-white/0 transition-colors duration-300 group-hover:text-white" />
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
