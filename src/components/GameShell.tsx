"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Gavel, Fingerprint, MessageSquareQuote, NotebookPen, Package, Search } from "lucide-react";
import { useEffect, type ReactNode } from "react";
import { story } from "@/data/story";
import type { ScreenId } from "@/lib/game";
import { dispatch, useGame, useHydrated } from "@/lib/store";
import { AccusationScreen } from "./screens/AccusationScreen";
import { BriefingScreen } from "./screens/BriefingScreen";
import { CrimeSceneScreen } from "./screens/CrimeSceneScreen";
import { EndingScreen } from "./screens/EndingScreen";
import { EvidenceRoomScreen } from "./screens/EvidenceRoomScreen";
import { IntroScreen } from "./screens/IntroScreen";
import { InterrogationScreen } from "./screens/InterrogationScreen";
import { NotebookScreen } from "./screens/NotebookScreen";

const CHAPTER: Partial<Record<ScreenId, [string, string]>> = {
  briefing: ["Chapter One", "The Briefing"],
  scene: ["Chapter Two", "The Study"],
  evidence: ["Chapter Three", "The Evidence Room"],
  suspects: ["Chapter Four", "Interrogation"],
  notebook: ["Chapter Five", "The Notebook"],
  accusation: ["Final Chapter", "The Accusation"],
};

const NAV: { id: ScreenId; label: string; icon: typeof Search }[] = [
  { id: "scene", label: "Scene", icon: Search },
  { id: "evidence", label: "Evidence", icon: Package },
  { id: "suspects", label: "Suspects", icon: MessageSquareQuote },
  { id: "notebook", label: "Notebook", icon: NotebookPen },
  { id: "accusation", label: "Accuse", icon: Gavel },
];

function LoadingScreen() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-5 bg-ink">
      <Fingerprint className="size-10 animate-pulse text-gold-dim" />
      <p className="font-display text-sm uppercase tracking-[0.5em] text-gold-dim">Opening case file</p>
    </div>
  );
}

function TitleCard({ screen }: { screen: ScreenId }) {
  const c = CHAPTER[screen];
  if (!c) return null;
  return (
    <motion.div
      key={screen}
      className="pointer-events-none fixed inset-0 z-[55] flex flex-col items-center justify-center bg-ink"
      initial={{ opacity: 1 }}
      animate={{ opacity: [1, 1, 0] }}
      transition={{ duration: 1.5, times: [0, 0.55, 1], ease: "easeInOut" }}
      style={{ pointerEvents: "none" }}
      aria-hidden
    >
      <motion.p
        className="text-[11px] uppercase tracking-[0.6em] text-gold-dim"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: [0, 1, 1, 0], y: 0 }}
        transition={{ duration: 1.4, times: [0, 0.3, 0.7, 1] }}
      >
        {c[0]}
      </motion.p>
      <motion.h2
        className="gold-text font-display mt-3 text-3xl tracking-wide sm:text-5xl"
        initial={{ opacity: 0, letterSpacing: "0.3em" }}
        animate={{ opacity: [0, 1, 1, 0], letterSpacing: "0.05em" }}
        transition={{ duration: 1.4, times: [0, 0.3, 0.7, 1] }}
      >
        {c[1]}
      </motion.h2>
    </motion.div>
  );
}

function Frame({ children, screen }: { children: ReactNode; screen: ScreenId }) {
  const s = useGame();
  const counts: Partial<Record<ScreenId, number>> = {
    evidence: s.collected.length,
    notebook: s.clues.length,
  };
  const unreviewed = s.collected.filter((id) => !s.reviewed.includes(id)).length;

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-40 border-b border-gold/10 bg-ink/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <button
            onClick={() => dispatch({ type: "NAVIGATE", screen: "intro" })}
            className="group flex items-baseline gap-3 text-left"
            aria-label="Return to title screen"
          >
            <span className="gold-text font-display text-lg tracking-[0.25em] sm:text-xl">CASE CLOSED</span>
            <span className="hidden text-[10px] uppercase tracking-[0.35em] text-paper-dim sm:inline">
              {story.caseFile.title}
            </span>
          </button>
          <nav className="hidden items-center gap-1 md:flex" aria-label="Game navigation">
            {NAV.map((n) => {
              const active = screen === n.id;
              const count = counts[n.id];
              return (
                <button
                  key={n.id}
                  onClick={() => dispatch({ type: "NAVIGATE", screen: n.id })}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex items-center gap-2 rounded-full px-4 py-2 text-sm transition ${
                    active ? "bg-burgundy/60 text-gold-pale" : "text-paper-dim hover:text-gold-pale"
                  }`}
                >
                  <n.icon className="size-4" />
                  {n.label}
                  {count !== undefined && count > 0 && (
                    <span className="rounded-full bg-gold/15 px-1.5 text-[11px] text-gold">{count}</span>
                  )}
                  {n.id === "evidence" && unreviewed > 0 && (
                    <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-burgundy ring-2 ring-gold/70" />
                  )}
                </button>
              );
            })}
          </nav>
          <div className="text-right text-[11px] uppercase tracking-widest text-gold-dim md:hidden">
            {s.collected.length}/{story.evidence.length} evidence
          </div>
        </div>
      </header>

      <main className="relative mx-auto w-full max-w-7xl flex-1 px-4 pb-28 pt-6 sm:px-6 md:pb-10">{children}</main>

      <nav
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-gold/15 bg-ink/95 backdrop-blur-md md:hidden"
        aria-label="Game navigation"
      >
        {NAV.map((n) => {
          const active = screen === n.id;
          return (
            <button
              key={n.id}
              onClick={() => dispatch({ type: "NAVIGATE", screen: n.id })}
              aria-current={active ? "page" : undefined}
              className={`relative flex flex-col items-center gap-1 py-2.5 text-[10px] uppercase tracking-wider ${
                active ? "text-gold" : "text-paper-dim"
              }`}
            >
              <n.icon className="size-5" />
              {n.label}
              {n.id === "evidence" && unreviewed > 0 && (
                <span className="absolute right-[28%] top-2 size-2 rounded-full bg-burgundy ring-1 ring-gold" />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

export function GameShell() {
  const s = useGame();
  const hydrated = useHydrated();

  const screen: ScreenId =
    !s.started && s.screen !== "intro" && s.screen !== "briefing" ? "intro" : s.screen;

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [screen]);

  if (!hydrated) return <LoadingScreen />;

  let body: ReactNode;
  switch (screen) {
    case "intro":
      body = <IntroScreen />;
      break;
    case "briefing":
      body = <BriefingScreen />;
      break;
    case "ending":
      body = <EndingScreen />;
      break;
    default:
      body = (
        <Frame screen={screen}>
          {screen === "scene" && <CrimeSceneScreen />}
          {screen === "evidence" && <EvidenceRoomScreen />}
          {screen === "suspects" && <InterrogationScreen />}
          {screen === "notebook" && <NotebookScreen />}
          {screen === "accusation" && <AccusationScreen />}
        </Frame>
      );
  }

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0, filter: "blur(8px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          {body}
        </motion.div>
      </AnimatePresence>
      <TitleCard screen={screen} />
    </>
  );
}
