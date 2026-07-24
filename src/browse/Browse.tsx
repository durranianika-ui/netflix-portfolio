import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePersona } from "@/context/PersonaContext";
import { personas } from "@/data/personas";
import type { PersonaId } from "@/types";
import "./Browse.css";

/**
 * "Who's Watching?" — the persona gate.
 *
 * Choosing a persona only reorders verified CV content on the profile screen;
 * it never changes the facts themselves.
 */
export default function Browse() {
  const navigate = useNavigate();
  const { setPersona } = usePersona();
  const [leaving, setLeaving] = useState<PersonaId | null>(null);

  const choose = (id: PersonaId) => {
    if (leaving) return;
    setPersona(id);
    setLeaving(id);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => navigate(`/profile/${id}`), reduced ? 0 : 560);
  };

  return (
    <main className="browse">
      <h1 className="browse__heading">Who&apos;s Watching?</h1>
      <p className="browse__sub">
        Same career, different running order. Pick the view that fits you.
      </p>

      <ul className="browse__grid">
        {personas.map((p) => {
          const state = leaving === p.id ? "is-chosen" : leaving ? "is-dimmed" : "";
          return (
            <li key={p.id} className={`browse__item ${state}`}>
              <button
                type="button"
                className="browse__profile"
                onClick={() => choose(p.id)}
                aria-label={`Continue as ${p.name}`}
              >
                <span
                  className="browse__avatar"
                  style={{
                    backgroundImage: `linear-gradient(145deg, ${p.avatar[0]}, ${p.avatar[1]})`,
                  }}
                  aria-hidden="true"
                >
                  <span className="browse__initial">{p.name.charAt(0)}</span>
                </span>
                <span className="browse__name">{p.name}</span>
                <span className="browse__blurb">{p.blurb}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
