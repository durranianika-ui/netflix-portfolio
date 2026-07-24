import { Link } from "react-router-dom";
import { FiDownload, FiLinkedin, FiPlay, FiMessageCircle } from "react-icons/fi";
import type { Persona, ProfileBanner } from "@/types";
import { asset } from "@/lib/asset";

/**
 * Cinematic hero. Persona only changes the kicker and supporting line —
 * the name, positioning, location and summary are constant CV facts.
 */
export default function HeroBanner({
  banner,
  persona,
}: {
  banner: ProfileBanner;
  persona: Persona;
}) {
  return (
    <section className="hero" aria-labelledby="hero-name">
      <div className="hero__media" aria-hidden="true">
        <img src={asset(banner.portrait)} alt="" className="hero__portrait" />
        <div className="hero__wash" />
      </div>

      <div className="hero__body">
        <p className="hero__kicker">{persona.heroKicker}</p>

        <h1 id="hero-name" className="hero__name display">
          {banner.name}
        </h1>

        <p className="hero__primary">{banner.primaryPositioning}</p>
        <p className="hero__secondary">{banner.secondaryPositioning}</p>
        <p className="hero__location">{banner.location}</p>

        <p className="hero__persona-line">{persona.heroLine}</p>
        <p className="hero__summary">{banner.summary}</p>

        <div className="hero__actions">
          <a className="btn btn--primary" href={asset(banner.resumeUrl)} download>
            <FiDownload aria-hidden="true" /> View Resume
          </a>
          <a
            className="btn btn--ghost"
            href={banner.linkedinUrl}
            target="_blank"
            rel="noreferrer"
          >
            <FiLinkedin aria-hidden="true" /> LinkedIn
          </a>
          <Link className="btn btn--ghost" to="/experience">
            <FiPlay aria-hidden="true" /> Explore Experience
          </Link>
          <Link className="btn btn--accent" to="/ask-anika">
            <FiMessageCircle aria-hidden="true" /> Ask Anika
          </Link>
        </div>
      </div>
    </section>
  );
}
