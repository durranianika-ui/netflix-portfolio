"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";

/**
 * "Who's watching?" gate. Each profile is a lens on the same CV —
 * choosing one simply routes to the section most relevant to that viewer.
 */
const viewers = [
  {
    id: "recruiter",
    name: "Recruiter",
    href: "/browse",
    gradient: "linear-gradient(145deg,#e50914,#4a0206)",
    hint: "Start with the headline numbers",
  },
  {
    id: "commercial",
    name: "Commercial Lead",
    href: "/highlights",
    gradient: "linear-gradient(145deg,#0ea5e9,#082f49)",
    hint: "Revenue, occupancy, channel mix",
  },
  {
    id: "marketing",
    name: "Marketing Team",
    href: "/projects",
    gradient: "linear-gradient(145deg,#a855f7,#2e1065)",
    hint: "Campaigns, channels, automation",
  },
  {
    id: "hiring",
    name: "Hiring Manager",
    href: "/experience",
    gradient: "linear-gradient(145deg,#f59e0b,#451a03)",
    hint: "Five seasons of experience",
  },
];

export function ProfileGate() {
  const router = useRouter();
  const [leaving, setLeaving] = useState<string | null>(null);

  const enter = (href: string, id: string) => {
    setLeaving(id);
    setTimeout(() => router.push(href), 620);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="flex min-h-dvh flex-col items-center justify-center px-6 py-20"
    >
      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="display text-center text-4xl text-bone sm:text-6xl md:text-7xl"
      >
        Who&apos;s watching?
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        className="mt-5 max-w-lg text-center text-sm text-white/45"
      >
        Same portfolio, different entry point. Pick the view that fits you.
      </motion.p>

      <div className="mt-14 grid grid-cols-2 gap-6 sm:gap-10 md:grid-cols-4">
        {viewers.map((v, i) => (
          <motion.button
            key={v.id}
            type="button"
            onClick={() => enter(v.href, v.id)}
            initial={{ opacity: 0, y: 30, scale: 0.94 }}
            animate={
              leaving === v.id
                ? { opacity: 1, scale: 1.7, y: -10 }
                : leaving
                  ? { opacity: 0, scale: 0.9 }
                  : { opacity: 1, y: 0, scale: 1 }
            }
            transition={
              leaving
                ? { duration: 0.6, ease: [0.7, 0, 0.3, 1] }
                : { delay: 0.35 + i * 0.09, duration: 0.7, ease: [0.16, 1, 0.3, 1] }
            }
            whileHover={{ scale: 1.06 }}
            className="group flex flex-col items-center gap-3 outline-none"
          >
            <span
              className="relative block size-24 rounded-lg ring-2 ring-transparent transition-all duration-300 group-hover:ring-white/80 group-focus-visible:ring-white sm:size-28 md:size-32"
              style={{ background: v.gradient }}
            >
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="display text-3xl text-white/90 sm:text-4xl">
                  {v.name.charAt(0)}
                </span>
              </span>
            </span>
            <span className="text-xs text-white/50 transition-colors group-hover:text-white sm:text-sm">
              {v.name}
            </span>
            <span className="max-w-[10rem] text-[10px] leading-tight text-white/25">
              {v.hint}
            </span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
