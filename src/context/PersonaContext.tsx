import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Persona, PersonaId } from "@/types";
import { DEFAULT_PERSONA, getPersona, personasById } from "@/data/personas";

const STORAGE_KEY = "anika:persona";

interface PersonaContextValue {
  persona: Persona;
  personaId: PersonaId;
  setPersona: (id: PersonaId) => void;
  /** True once the visitor has actively chosen on the Who's Watching screen. */
  hasChosen: boolean;
}

const PersonaContext = createContext<PersonaContextValue | null>(null);

/** Selection persists for the session, per the reference behaviour. */
export function PersonaProvider({ children }: { children: React.ReactNode }) {
  const [personaId, setPersonaId] = useState<PersonaId>(DEFAULT_PERSONA);
  const [hasChosen, setHasChosen] = useState(false);

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(STORAGE_KEY);
      if (stored && personasById[stored]) {
        setPersonaId(stored as PersonaId);
        setHasChosen(true);
      }
    } catch {
      /* sessionStorage unavailable — fall back to the default persona. */
    }
  }, []);

  const setPersona = useCallback((id: PersonaId) => {
    setPersonaId(id);
    setHasChosen(true);
    try {
      sessionStorage.setItem(STORAGE_KEY, id);
    } catch {
      /* non-fatal */
    }
  }, []);

  const value = useMemo<PersonaContextValue>(
    () => ({ persona: getPersona(personaId), personaId, setPersona, hasChosen }),
    [personaId, setPersona, hasChosen],
  );

  return <PersonaContext.Provider value={value}>{children}</PersonaContext.Provider>;
}

export function usePersona(): PersonaContextValue {
  const ctx = useContext(PersonaContext);
  if (!ctx) throw new Error("usePersona must be used inside <PersonaProvider>");
  return ctx;
}
