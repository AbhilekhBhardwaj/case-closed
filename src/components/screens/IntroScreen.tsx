"use client";

import { motion } from "framer-motion";
import { Play, RotateCcw, Search } from "lucide-react";
import { useState } from "react";
import { story } from "@/data/story";
import { dispatch, useGame } from "@/lib/store";

const DUST = Array.from({ length: 26 }).map((_, i) => ({
  left: (i * 37) % 100,
  top: (i * 53) % 100,
  size: 1 + (i % 3),
  delay: (i % 7) * 0.7,
  dur: 9 + (i % 6) * 2,
}));

export function IntroScreen() {
  const s = useGame();
  const [confirm, setConfirm] = useState(false);
  const hasSave = s.started;

  return (
    <div className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-ink px-6">
      {/* light shaft & atmosphere */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 70% 10%, rgba(143,166,196,0.16), transparent 60%), radial-gradient(ellipse 80% 60% at 20% 100%, rgba(107,29,46,0.45), transparent 60%), linear-gradient(180deg, #0d0b0e, #09080a)",
        }}
      />
      <div
        className="absolute inset-y-0 right-[18%] w-40 -skew-x-12 opacity-30 blur-2xl"
        style={{ background: "linear-gradient(180deg, rgba(180,200,230,0.5), transparent 80%)" }}
      />
      {DUST.map((d, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-gold-pale/60"
          style={{ left: `${d.left}%`, top: `${d.top}%`, width: d.size, height: d.size }}
          animate={{ y: [0, -40, 0], opacity: [0, 0.7, 0] }}
          transition={{ duration: d.dur, delay: d.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <div className="vignette pointer-events-none absolute inset-0" />

      <div className="relative z-10 flex max-w-2xl flex-col items-center text-center">
        <motion.p
          className="text-[11px] uppercase tracking-[0.6em] text-gold-dim"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          A Detective Mystery · Ashcombe, 1947
        </motion.p>
        <motion.h1
          className="gold-text font-display mt-6 text-6xl font-semibold leading-none sm:text-8xl"
          initial={{ opacity: 0, letterSpacing: "0.4em", filter: "blur(10px)" }}
          animate={{ opacity: 1, letterSpacing: "0.12em", filter: "blur(0px)" }}
          transition={{ delay: 0.5, duration: 1.8, ease: "easeOut" }}
        >
          CASE
          <br />
          CLOSED
        </motion.h1>
        <motion.div
          className="my-8 h-px w-40 bg-gradient-to-r from-transparent via-gold to-transparent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
        />
        <motion.p
          className="max-w-md font-display text-lg italic text-paper-dim"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.9, duration: 1 }}
        >
          “{story.caseFile.victim.name} locked the door himself. Someone still got in.”
        </motion.p>

        <motion.div
          className="mt-10 flex w-full max-w-sm flex-col gap-3"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.3, duration: 0.8 }}
        >
          {hasSave ? (
            <>
              <button
                onClick={() =>
                  dispatch({ type: "NAVIGATE", screen: s.result ? "ending" : s.resume })
                }
                className="btn-gold flex items-center justify-center gap-3 rounded-full px-8 py-4 text-sm font-semibold uppercase tracking-[0.25em]"
              >
                <Play className="size-4" /> Continue investigation
              </button>
              {confirm ? (
                <div className="panel rounded-xl p-4 text-sm">
                  <p className="text-paper-dim">Start over? Your current progress will be erased.</p>
                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() => {
                        dispatch({ type: "RESET" });
                        setConfirm(false);
                      }}
                      className="btn-gold flex-1 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-widest"
                    >
                      Erase &amp; restart
                    </button>
                    <button
                      onClick={() => setConfirm(false)}
                      className="btn-ghost flex-1 rounded-full px-4 py-2 text-xs uppercase tracking-widest"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setConfirm(true)}
                  className="btn-ghost flex items-center justify-center gap-3 rounded-full px-8 py-3.5 text-xs uppercase tracking-[0.25em]"
                >
                  <RotateCcw className="size-4" /> New investigation
                </button>
              )}
            </>
          ) : (
            <button
              onClick={() => dispatch({ type: "NAVIGATE", screen: "briefing" })}
              className="btn-gold flex items-center justify-center gap-3 rounded-full px-8 py-4 text-sm font-semibold uppercase tracking-[0.25em]"
            >
              <Search className="size-4" /> Start investigation
            </button>
          )}
        </motion.div>
      </div>
    </div>
  );
}
