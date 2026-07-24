"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Netflix-style horizontal shelf. Embla handles the track;
 * arrows fade in on hover, exactly like the reference UX.
 */
export function CarouselRow({
  title,
  href,
  children,
  className,
}: {
  title: string;
  href?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const [emblaRef, embla] = useEmblaCarousel({
    align: "start",
    dragFree: true,
    containScroll: "trimSnaps",
  });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const onSelect = useCallback(() => {
    if (!embla) return;
    setCanPrev(embla.canScrollPrev());
    setCanNext(embla.canScrollNext());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    onSelect();
    embla.on("select", onSelect).on("reInit", onSelect);
    return () => {
      embla.off("select", onSelect).off("reInit", onSelect);
    };
  }, [embla, onSelect]);

  return (
    <section className={cn("group/row relative py-6", className)}>
      <div className="mb-4 flex items-baseline gap-3 px-5 sm:px-8">
        <h2 className="text-lg font-medium tracking-tight text-white/90 sm:text-xl">
          {title}
        </h2>
        {href && (
          <Link
            href={href}
            className="inline-flex items-center gap-1 text-[11px] tracking-[0.18em] text-white/0 uppercase transition-all duration-300 group-hover/row:text-accent hover:!text-accent-soft"
          >
            Explore all <ArrowRight className="size-3" />
          </Link>
        )}
      </div>

      <div className="relative">
        <div ref={emblaRef} className="overflow-hidden px-5 sm:px-8">
          <div className="flex gap-4 sm:gap-5">{children}</div>
        </div>

        <NavButton
          side="left"
          disabled={!canPrev}
          onClick={() => embla?.scrollPrev()}
        />
        <NavButton
          side="right"
          disabled={!canNext}
          onClick={() => embla?.scrollNext()}
        />
      </div>
    </section>
  );
}

function NavButton({
  side,
  disabled,
  onClick,
}: {
  side: "left" | "right";
  disabled: boolean;
  onClick: () => void;
}) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={side === "left" ? "Scroll left" : "Scroll right"}
      className={cn(
        "absolute top-0 bottom-0 z-20 hidden w-12 items-center justify-center bg-gradient-to-r text-white/85 opacity-0 transition-opacity duration-300 md:flex",
        side === "left"
          ? "left-0 from-ink via-ink/85 to-transparent"
          : "right-0 from-transparent via-ink/85 to-ink",
        disabled ? "pointer-events-none" : "group-hover/row:opacity-100 hover:!opacity-100",
      )}
    >
      <Icon className="size-8" />
    </button>
  );
}
