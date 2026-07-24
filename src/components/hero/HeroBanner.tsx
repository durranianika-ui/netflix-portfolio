"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Play, Info, Download, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrailerModal } from "./TrailerModal";
import { profile } from "@/data/profile";
import { asset } from "@/lib/asset";

export function HeroBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const [trailerOpen, setTrailerOpen] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <>
      <section
        ref={ref}
        className="vignette relative flex min-h-[92dvh] items-center overflow-hidden"
      >
        {/* Cinematic backdrop */}
        <motion.div style={{ y, scale }} className="absolute inset-0">
          <div className="absolute inset-0 bg-ink" />
          <div
            className="absolute inset-0 opacity-70"
            style={{
              background:
                "radial-gradient(70% 60% at 22% 32%, rgba(229,9,20,0.30) 0%, transparent 62%), radial-gradient(60% 55% at 82% 24%, rgba(14,165,233,0.20) 0%, transparent 66%), radial-gradient(80% 70% at 55% 90%, rgba(168,85,247,0.14) 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.055]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
            }}
          />
        </motion.div>

        <motion.div
          style={{ opacity }}
          className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pt-28 pb-20 sm:px-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="flex flex-wrap items-center gap-2"
          >
            <Badge variant="accent">Featured Profile</Badge>
            <Badge variant="outline">{profile.location}</Badge>
            <Badge variant="gold">Open to {profile.relocation}</Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.9, ease }}
            className="display mt-6 max-w-5xl text-[clamp(2.75rem,9vw,8rem)] text-gradient"
          >
            {profile.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.8, ease }}
            className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2"
          >
            {profile.headline.map((h, i) => (
              <span key={h} className="flex items-center gap-4">
                {i > 0 && <span className="size-1 rounded-full bg-accent" aria-hidden />}
                <span className="text-sm tracking-[0.06em] text-white/75 sm:text-base">
                  {h}
                </span>
              </span>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32, duration: 0.8, ease }}
            className="mt-7 max-w-2xl text-sm leading-relaxed text-white/55 sm:text-base"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.44, duration: 0.8, ease }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Button size="lg" variant="primary" onClick={() => setTrailerOpen(true)}>
              <Play className="size-5 fill-current" /> Play Portfolio
            </Button>
            <Button asChild size="lg" variant="glass">
              <Link href="/highlights">
                <Info className="size-5" /> More Info
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={asset(profile.resumePath)} download>
                <Download className="size-4" /> Download Resume
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
                <Linkedin className="size-4" /> LinkedIn
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a href={`mailto:${profile.email}`}>
                <Mail className="size-4" /> Email Me
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      <TrailerModal open={trailerOpen} onOpenChange={setTrailerOpen} />
    </>
  );
}
