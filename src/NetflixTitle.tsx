import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./NetflixTitle.css";

const SKIP_KEY = "anika:intro-played";

/**
 * Streaming-style opening. Plays once per session, is skippable by click,
 * Enter/Space or Escape, and resolves instantly under reduced-motion.
 *
 * No autoplay audio: browsers block it without a gesture and it is hostile
 * on a portfolio a recruiter may open in an open-plan office.
 */
export default function NetflixTitle() {
  const navigate = useNavigate();
  const [leaving, setLeaving] = useState(false);
  const done = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alreadyPlayed = false;
    try {
      alreadyPlayed = sessionStorage.getItem(SKIP_KEY) === "1";
    } catch {
      /* ignore */
    }

    const finish = () => {
      if (done.current) return;
      done.current = true;
      try {
        sessionStorage.setItem(SKIP_KEY, "1");
      } catch {
        /* ignore */
      }
      setLeaving(true);
      window.setTimeout(() => navigate("/browse", { replace: true }), reduced ? 0 : 620);
    };

    if (reduced || alreadyPlayed) {
      finish();
      return;
    }

    const timer = window.setTimeout(finish, 4200);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
        e.preventDefault();
        finish();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [navigate]);

  const skip = () => {
    try {
      sessionStorage.setItem(SKIP_KEY, "1");
    } catch {
      /* ignore */
    }
    navigate("/browse", { replace: true });
  };

  return (
    <div className={`intro ${leaving ? "intro--leaving" : ""}`}>
      <div className="intro__glow" aria-hidden="true" />

      <div className="intro__mark" aria-hidden="true">
        {Array.from({ length: 9 }).map((_, i) => (
          <span
            key={i}
            className="intro__bar"
            style={{
              height: `${100 - Math.abs(i - 4) * 13}%`,
              animationDelay: `${i * 55}ms`,
            }}
          />
        ))}
      </div>

      <h1 className="intro__name">Anika Mehendiratta</h1>
      <p className="intro__tagline">Growth, Revenue &amp; Commercial Marketing</p>

      <button type="button" className="intro__skip" onClick={skip}>
        Skip intro
      </button>
    </div>
  );
}
