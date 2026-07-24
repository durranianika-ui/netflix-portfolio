"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";

/**
 * Professional portrait.
 *
 * Renders the image at `profile.portraitPath` when present. Until a real
 * photo is added, it falls back to an animated monogram — deliberately not
 * a stock photo of someone else.
 */
export function Portrait() {
  const [failed, setFailed] = useState(false);
  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("");

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative aspect-[4/5] w-full overflow-hidden rounded-lg"
    >
      {!failed ? (
        <Image
          src={profile.portraitPath}
          alt={profile.name}
          fill
          sizes="(max-width: 1024px) 100vw, 22rem"
          className="object-cover"
          onError={() => setFailed(true)}
          priority
        />
      ) : (
        <div
          className="vignette flex h-full w-full items-center justify-center"
          style={{
            background:
              "linear-gradient(150deg, #2a0206 0%, #0a0a0b 55%), radial-gradient(60% 50% at 30% 25%, rgba(229,9,20,0.35), transparent 70%)",
          }}
        >
          <span className="display relative z-10 text-7xl text-white/85">{initials}</span>
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 ring-1 ring-white/12 ring-inset" />
    </motion.div>
  );
}
