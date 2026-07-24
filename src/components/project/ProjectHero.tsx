"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/types";
import { Badge } from "@/components/ui/badge";

export function ProjectHero({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "26%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <section
      ref={ref}
      className="vignette relative flex min-h-[78dvh] items-end overflow-hidden"
    >
      <motion.div
        style={{ y }}
        className="absolute inset-0"
        aria-hidden
      >
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(145deg, ${project.palette[0]}, ${project.palette[1]})`,
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pt-32 pb-16 sm:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.24em] text-white/55 uppercase transition-colors hover:text-white"
          >
            <ArrowLeft className="size-3.5" /> All projects
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7, ease }}
          className="mt-6 flex flex-wrap items-center gap-2"
        >
          <Badge variant="accent">{project.category}</Badge>
          <Badge variant="outline">{project.maturityRating}</Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.9, ease }}
          className="display mt-5 max-w-4xl text-[clamp(2.5rem,7.5vw,6.5rem)] text-white"
        >
          {project.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.8, ease }}
          className="mt-4 max-w-2xl text-base text-white/70 sm:text-lg"
        >
          {project.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38, duration: 0.8, ease }}
          className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-white/50"
        >
          <span className="text-white/80">{project.year}</span>
          <span aria-hidden>·</span>
          <span>{project.company}</span>
          <span aria-hidden>·</span>
          <span>{project.runtime}</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
