"use client";

import { motion } from "framer-motion";
import { Calendar, CloudFog, Clock, MapPin, Search, Skull } from "lucide-react";
import { story } from "@/data/story";
import { dispatch, useGame } from "@/lib/store";

export function BriefingScreen() {
  const s = useGame();
  const c = story.caseFile;
  const fade = (i: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: 0.2 + i * 0.12, duration: 0.7 },
  });

  return (
    <div className="relative min-h-dvh overflow-hidden bg-ink">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(107,29,46,0.35), transparent 70%), linear-gradient(180deg, #0f0c10, #09080a)",
        }}
      />
      <div className="relative mx-auto max-w-5xl px-5 py-10 sm:py-16">
        <motion.div {...fade(0)} className="flex items-center justify-between">
          <button
            onClick={() => dispatch({ type: "NAVIGATE", screen: "intro" })}
            className="text-xs uppercase tracking-[0.35em] text-paper-dim hover:text-gold-pale"
          >
            ← Title
          </button>
          <span className="rounded border border-burgundy/80 px-3 py-1 text-[10px] uppercase tracking-[0.4em] text-burgundy-deep [color:#c26a7c]">
            Confidential
          </span>
        </motion.div>

        <motion.p {...fade(1)} className="mt-10 text-[11px] uppercase tracking-[0.5em] text-gold-dim">
          Case file no. 47-1114
        </motion.p>
        <motion.h1 {...fade(2)} className="gold-text font-display mt-3 text-4xl sm:text-6xl">
          {c.title}
        </motion.h1>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <motion.section {...fade(3)} className="panel rounded-xl p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <div className="flex size-14 items-center justify-center rounded-full border border-gold/30 bg-burgundy-deep/70">
                <Skull className="size-6 text-gold" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.3em] text-gold-dim">The victim</p>
                <h2 className="font-display text-2xl text-gold-pale">
                  {c.victim.name}, {c.victim.age}
                </h2>
                <p className="text-sm text-paper-dim">{c.victim.occupation}</p>
              </div>
            </div>
            <p className="mt-5 font-display italic leading-relaxed text-paper">{c.victim.profile}</p>
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-paper/90">
              {c.summary.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </motion.section>

          <div className="flex flex-col gap-6">
            <motion.section {...fade(4)} className="panel rounded-xl p-6">
              <h3 className="text-[11px] uppercase tracking-[0.3em] text-gold-dim">Particulars</h3>
              <dl className="mt-4 space-y-4 text-sm">
                {[
                  [MapPin, "Location", c.location],
                  [Calendar, "Date", c.date],
                  [Clock, "Discovered", c.discovered],
                  [CloudFog, "Conditions", c.weather],
                ].map(([Icon, label, value]) => {
                  const I = Icon as typeof MapPin;
                  return (
                    <div key={label as string} className="flex gap-3">
                      <I className="mt-0.5 size-4 shrink-0 text-gold" />
                      <div>
                        <dt className="text-[11px] uppercase tracking-widest text-paper-dim">{label as string}</dt>
                        <dd className="text-paper">{value as string}</dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </motion.section>

            <motion.section {...fade(5)} className="panel rounded-xl p-6">
              <h3 className="text-[11px] uppercase tracking-[0.3em] text-gold-dim">Known facts</h3>
              <ul className="mt-4 space-y-3 text-sm text-paper/90">
                {c.knownFacts.map((f) => (
                  <li key={f} className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.section>
          </div>
        </div>

        <motion.div {...fade(6)} className="mt-10 flex justify-center">
          <button
            onClick={() => dispatch(s.started ? { type: "NAVIGATE", screen: "scene" } : { type: "BEGIN" })}
            className="btn-gold flex items-center gap-3 rounded-full px-10 py-4 text-sm font-semibold uppercase tracking-[0.25em]"
          >
            <Search className="size-4" /> Start investigation
          </button>
        </motion.div>
      </div>
    </div>
  );
}
