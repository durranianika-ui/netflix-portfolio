"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

/**
 * Before/after KPI bar. Bars are scaled against the larger of the two
 * values so the visual proportion matches the real change.
 */
export function DeltaBar({
  label,
  from,
  to,
  unit,
  fromValue,
  toValue,
  detail,
  index = 0,
}: {
  label: string;
  from: string;
  to: string;
  unit: string;
  fromValue: number;
  toValue: number;
  detail: string;
  index?: number;
}) {
  const max = Math.max(fromValue, toValue);
  const fromPct = (fromValue / max) * 100;
  const toPct = (toValue / max) * 100;
  const improved = toValue > fromValue;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12%" }}
      transition={{ duration: 0.75, delay: index * 0.09, ease: [0.16, 1, 0.3, 1] }}
      className="glass rounded-lg p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="text-base font-medium text-white sm:text-lg">{label}</h3>
        <p className="text-[11px] tracking-[0.2em] text-white/35 uppercase">{unit}</p>
      </div>

      <div className="mt-6 space-y-4">
        <Bar
          caption="Before"
          value={from}
          pct={fromPct}
          delay={index * 0.09 + 0.2}
          tone="muted"
        />
        <Bar
          caption="After"
          value={to}
          pct={toPct}
          delay={index * 0.09 + 0.38}
          tone={improved ? "accent" : "gold"}
        />
      </div>

      <div className="mt-6 flex items-center gap-2 text-sm">
        <span className="text-white/35 line-through">{from}</span>
        <ArrowRight className="size-4 text-accent" />
        <span className="font-medium text-white">{to}</span>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-white/45">{detail}</p>
    </motion.div>
  );
}

function Bar({
  caption,
  value,
  pct,
  delay,
  tone,
}: {
  caption: string;
  value: string;
  pct: number;
  delay: number;
  tone: "muted" | "accent" | "gold";
}) {
  const fill = {
    muted: "linear-gradient(90deg,#3a3a40,#26262b)",
    accent: "linear-gradient(90deg,#ff2a35,#8f0006)",
    gold: "linear-gradient(90deg,#e3bb45,#8a6c12)",
  }[tone];

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-[11px] text-white/35">
        <span className="tracking-[0.2em] uppercase">{caption}</span>
        <span className="text-white/60">{value}</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-white/[0.06]">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.15, delay, ease: [0.16, 1, 0.3, 1] }}
          className="h-full rounded-full"
          style={{ background: fill }}
        />
      </div>
    </div>
  );
}
