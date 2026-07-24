"use client";

import { motion } from "framer-motion";
import { tools, toolCategories } from "@/data/tools";

const ease = [0.16, 1, 0.3, 1] as const;

export function LogoWall() {
  return (
    <>
      {/* Marquee strip */}
      <div className="relative overflow-hidden border-y border-white/8 py-8">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent"
          aria-hidden
        />
        <div className="flex w-max animate-marquee gap-4">
          {[...tools, ...tools].map((t, i) => (
            <span
              key={`${t.name}-${i}`}
              className="glass flex items-center gap-3 rounded-full px-5 py-2.5 whitespace-nowrap"
            >
              <span className="display text-sm text-accent">{t.mark}</span>
              <span className="text-xs text-white/60">{t.name}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Category grid */}
      <section className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8">
        {toolCategories.map((cat, ci) => {
          const items = tools.filter((t) => t.category === cat);
          return (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8%" }}
              transition={{ duration: 0.7, ease }}
              className="border-b border-white/8 py-10 last:border-b-0"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-sm tracking-[0.2em] text-accent uppercase">{cat}</h2>
                <span className="text-[11px] text-white/25">{items.length}</span>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {items.map((t, i) => (
                  <motion.div
                    key={t.name}
                    initial={{ opacity: 0, scale: 0.94 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.035, ease }}
                    whileHover={{ y: -4 }}
                    className="glass group flex flex-col items-center gap-3 rounded-lg p-5 text-center transition-colors duration-400 hover:bg-white/[0.09]"
                  >
                    <span
                      className="display flex size-14 items-center justify-center rounded-md text-xl text-white/80 transition-all duration-500 group-hover:text-white"
                      style={{
                        background:
                          "linear-gradient(145deg, rgba(255,255,255,0.14), rgba(255,255,255,0.03))",
                      }}
                    >
                      {t.mark}
                    </span>
                    <span className="text-[11px] leading-tight text-white/60 transition-colors group-hover:text-white/90">
                      {t.name}
                    </span>
                  </motion.div>
                ))}
              </div>

              <span className="sr-only">{ci}</span>
            </motion.div>
          );
        })}
      </section>
    </>
  );
}
