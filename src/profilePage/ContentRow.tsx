import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

/**
 * Horizontal recommendation row.
 *
 * Uses native scroll-snap so touch swipe and momentum come for free; arrows
 * are progressive enhancement for pointer users and are hidden from AT.
 * Arrow keys move focus-adjacent cards, and the track itself is focusable so
 * keyboard users can scroll it.
 */
export default function ContentRow({
  title,
  href,
  children,
}: {
  title: string;
  href?: string;
  children: React.ReactNode;
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const sync = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < max - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", sync);
      ro.disconnect();
    };
  }, [sync]);

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: dir * Math.round(el.clientWidth * 0.82),
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollBy(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollBy(-1);
    }
  };

  const headingId = `row-${title.replace(/\W+/g, "-").toLowerCase()}`;

  return (
    <section className="row" aria-labelledby={headingId}>
      <div className="row__head">
        <h2 id={headingId} className="row__title">
          {title}
        </h2>
        {href && (
          <Link to={href} className="row__more">
            Explore all
          </Link>
        )}
      </div>

      <div className="row__viewport">
        <button
          type="button"
          className={`row__arrow row__arrow--prev ${canPrev ? "" : "is-hidden"}`}
          onClick={() => scrollBy(-1)}
          tabIndex={-1}
          aria-hidden="true"
        >
          <FiChevronLeft />
        </button>

        <ul
          ref={trackRef}
          className="row__track"
          tabIndex={0}
          onKeyDown={onKeyDown}
          aria-label={`${title} — use arrow keys to scroll`}
        >
          {children}
        </ul>

        <button
          type="button"
          className={`row__arrow row__arrow--next ${canNext ? "" : "is-hidden"}`}
          onClick={() => scrollBy(1)}
          tabIndex={-1}
          aria-hidden="true"
        >
          <FiChevronRight />
        </button>
      </div>
    </section>
  );
}
