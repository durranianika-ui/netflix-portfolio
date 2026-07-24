"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { featuredMetrics } from "@/data/metrics";
import { profile } from "@/data/profile";
import { asset } from "@/lib/asset";

const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

/** Drop a real showreel here and the player takes over automatically. */
const SHOWREEL_SRC = asset("/media/showreel.mp4");

/**
 * "Play Portfolio".
 *
 * If a showreel file exists at SHOWREEL_SRC, React Player plays it.
 * Otherwise it falls back to a typographic trailer built from the CV's
 * own numbers — no stock footage, no invented content.
 */
export function TrailerModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-white/10 bg-black p-0">
        <DialogTitle className="sr-only">Portfolio trailer</DialogTitle>

        {!videoFailed ? (
          <div className="aspect-video w-full bg-black">
            <ReactPlayer
              url={SHOWREEL_SRC}
              width="100%"
              height="100%"
              controls
              playing={open}
              onError={() => setVideoFailed(true)}
              config={{ file: { attributes: { preload: "metadata" } } }}
            />
          </div>
        ) : (
          <TypographicTrailer />
        )}
      </DialogContent>
    </Dialog>
  );
}

/** Motion-driven card sequence built entirely from CV metrics. */
function TypographicTrailer() {
  const [index, setIndex] = useState(0);

  const slides = [
    {
      kicker: "Now Playing",
      big: profile.firstName.toUpperCase(),
      sub: profile.headline.join("  ·  "),
    },
    ...featuredMetrics.slice(0, 5).map((m) => ({
      kicker: m.from && m.to ? `${m.from} → ${m.to}` : (m.note ?? ""),
      big: `${m.prefix ?? ""}${m.value}${m.suffix ?? ""}`,
      sub: m.label,
    })),
    {
      kicker: "Available Now",
      big: "LET'S TALK",
      sub: `${profile.location}  ·  Open to ${profile.relocation}`,
    },
  ];

  const slide = slides[index];
  const last = index === slides.length - 1;

  return (
    <div
      className="vignette relative flex aspect-video w-full cursor-pointer flex-col items-center justify-center overflow-hidden bg-ink px-8 text-center"
      onClick={() => setIndex((i) => (i + 1) % slides.length)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) =>
        (e.key === "Enter" || e.key === " ") && setIndex((i) => (i + 1) % slides.length)
      }
      aria-label="Next slide"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 45%, rgba(229,9,20,0.22) 0%, transparent 70%)",
        }}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -24, filter: "blur(10px)" }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10"
        >
          <p className="text-[11px] tracking-[0.36em] text-accent uppercase">
            {slide.kicker}
          </p>
          <p className="display mt-4 text-5xl text-gradient sm:text-7xl md:text-8xl">
            {slide.big}
          </p>
          <p className="mx-auto mt-5 max-w-xl text-sm text-white/55 sm:text-base">
            {slide.sub}
          </p>
        </motion.div>
      </AnimatePresence>

      <p className="absolute bottom-6 z-10 text-[10px] tracking-[0.3em] text-white/25 uppercase">
        {last ? "Click to replay" : "Click to continue"} · {index + 1}/{slides.length}
      </p>
    </div>
  );
}
