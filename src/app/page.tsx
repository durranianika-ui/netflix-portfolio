"use client";

import { AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { NetflixIntro } from "@/components/intro/NetflixIntro";
import { ProfileGate } from "@/components/intro/ProfileGate";

const SEEN_KEY = "anika-intro-seen";

export default function LandingPage() {
  const [phase, setPhase] = useState<"loading" | "intro" | "gate">("loading");

  useEffect(() => {
    const seen = sessionStorage.getItem(SEEN_KEY);
    setPhase(seen ? "gate" : "intro");
  }, []);

  const handleIntroDone = () => {
    sessionStorage.setItem(SEEN_KEY, "1");
    setPhase("gate");
  };

  return (
    <main className="relative min-h-dvh overflow-hidden bg-ink">
      <AnimatePresence mode="wait">
        {phase === "intro" && <NetflixIntro key="intro" onDone={handleIntroDone} />}
      </AnimatePresence>
      {phase === "gate" && <ProfileGate />}
    </main>
  );
}
