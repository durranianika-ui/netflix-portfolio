"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Metric } from "@/types";
import { Counter } from "./Counter";

export function MetricCard({ metric, index = 0 }: { metric: Metric; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="glass group relative flex min-w-[15rem] flex-col justify-between overflow-hidden rounded-lg p-6 transition-colors duration-500 hover:bg-white/[0.09]"
    >
      <div
        className="pointer-events-none absolute -top-16 -right-16 size-40 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
        style={{ background: "radial-gradient(circle,rgba(229,9,20,0.5),transparent 70%)" }}
      />

      <Counter
        value={metric.value}
        prefix={metric.prefix}
        suffix={metric.suffix}
        decimals={metric.decimals}
        className="display block text-5xl text-gradient sm:text-6xl"
      />

      <p className="mt-4 text-sm leading-snug text-white/70">{metric.label}</p>

      {metric.from && metric.to && (
        <p className="mt-3 inline-flex items-center gap-2 text-xs text-white/40">
          <span className="line-through decoration-white/25">{metric.from}</span>
          <ArrowRight className="size-3.5 text-accent" />
          <span className="text-white/80">{metric.to}</span>
        </p>
      )}

      {metric.note && (
        <p className="mt-2 text-[11px] tracking-wide text-white/25">{metric.note}</p>
      )}
    </motion.div>
  );
}
