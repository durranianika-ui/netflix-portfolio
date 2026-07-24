"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";

/**
 * The title-card moment: an "A" ident that draws, flares, then hands off.
 * Mirrors the reference repo's NetflixTitle step.
 */
export function NetflixIntro({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const done = useRef(false);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    onDone();
  };

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      finish();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: finish });

      tl.set(".ident-bar", { scaleY: 0, transformOrigin: "50% 100%" })
        .set(".ident-word", { opacity: 0, y: 28, letterSpacing: "0.6em" })
        .set(".ident-sub", { opacity: 0, y: 12 })
        .to(".ident-bar", {
          scaleY: 1,
          duration: 0.85,
          ease: "expo.out",
          stagger: { each: 0.055, from: "center" },
        })
        .to(
          ".ident-glow",
          { opacity: 1, duration: 0.5, ease: "power2.out" },
          "-=0.45",
        )
        .to(
          ".ident-word",
          {
            opacity: 1,
            y: 0,
            letterSpacing: "0.14em",
            duration: 1.0,
            ease: "expo.out",
          },
          "-=0.3",
        )
        .to(".ident-sub", { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.55")
        .to(".ident-bar", {
          scaleY: 0,
          transformOrigin: "50% 0%",
          duration: 0.6,
          ease: "expo.inOut",
          stagger: { each: 0.03, from: "edges" },
        })
        .to(
          [".ident-word", ".ident-sub", ".ident-glow"],
          { opacity: 0, duration: 0.45, ease: "power2.in" },
          "-=0.4",
        );
    }, root);

    return () => ctx.revert();
  }, []);

  const bars = Array.from({ length: 9 });

  return (
    <motion.div
      ref={root}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
      onClick={finish}
      role="button"
      tabIndex={0}
      aria-label="Skip intro"
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && finish()}
    >
      <div
        className="ident-glow pointer-events-none absolute inset-0 opacity-0"
        style={{
          background:
            "radial-gradient(45% 40% at 50% 50%, rgba(229,9,20,0.28) 0%, transparent 70%)",
        }}
      />

      <div className="relative flex h-40 items-end gap-[6px] sm:h-56 sm:gap-2">
        {bars.map((_, i) => (
          <span
            key={i}
            className="ident-bar block w-[7px] rounded-[2px] sm:w-[10px]"
            style={{
              height: `${100 - Math.abs(i - 4) * 13}%`,
              background:
                i === 4
                  ? "linear-gradient(180deg,#ff2a35,#8f0006)"
                  : "linear-gradient(180deg,#e50914,#5c0004)",
              boxShadow: "0 0 32px rgba(229,9,20,0.45)",
            }}
          />
        ))}
      </div>

      <h1 className="ident-word display mt-10 text-center text-4xl text-bone sm:text-6xl md:text-7xl">
        Anika Mehendiratta
      </h1>
      <p className="ident-sub mt-4 text-[11px] tracking-[0.42em] text-white/45 uppercase sm:text-xs">
        A Growth &amp; Commercial Marketing Portfolio
      </p>

      <span className="absolute bottom-8 text-[10px] tracking-[0.3em] text-white/25 uppercase">
        Click to skip
      </span>
    </motion.div>
  );
}
